const express = require('express');
const router = express.Router();
const dados = require('../data/mockData');

// ─── Utilitários ────────────────────────────────────────

function now() {
  return new Date().toISOString().replace('T', ' ').substring(0, 16);
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const respostasAutomaticas = {
  'preço|quanto custa|valor|investimento': [
    'O valor do imóvel é R$ {valor}. Podemos simular um financiamento para você!',
    'Temos condições especiais. O valor é a partir de R$ {valor}. Quer agendar uma visita?',
  ],
  'visitar|conhecer|ver|agendar|visita': [
    'Podemos agendar uma visita para esta semana! Qual dia e horário são melhores para você?',
    'Claro! Temos disponibilidade na terça ou quinta às 10h ou 14h. Qual prefere?',
  ],
  'financiamento|simular|parcela|caixa': [
    'Posso simular o financiamento para você! Qual valor de entrada você pode dar?',
    'Trabalhamos com a Caixa Econômica. As parcelas cabem no seu bolso! Vou te enviar uma simulação.',
  ],
  'obrigado|obrigada|valeu|brigado': [
    'Por nada! Estou aqui para ajudar. 😊',
    'Disponha! Qualquer dúvida é só chamar.',
  ],
};

function encontrarResposta(mensagem, lead) {
  const texto = mensagem.toLowerCase();
  for (const [palavras, respostas] of Object.entries(respostasAutomaticas)) {
    const palavrasArr = palavras.split('|');
    if (palavrasArr.some(p => texto.includes(p))) {
      let resposta = respostas[Math.floor(Math.random() * respostas.length)];
      resposta = resposta.replace('{valor}', lead?.orcamento ? lead.orcamento.toLocaleString('pt-BR') : 'consulte');
      return resposta;
    }
  }
  return null;
}

// ─── Conversas (agrupadas por lead) ─────────────────────

router.get('/conversations', (req, res) => {
  const msgs = dados.mensagensWhatsApp;
  const leads = dados.leads;
  const conversas = {};

  msgs.forEach(m => {
    if (!conversas[m.leadId]) {
      const lead = leads.find(l => l.id === m.leadId);
      conversas[m.leadId] = {
        leadId: m.leadId,
        lead: lead || null,
        naoLidas: 0,
        ultimaMensagem: m,
        mensagens: [],
      };
    }
    conversas[m.leadId].mensagens.push(m);
    if (m.direcao === 'recebida' && m.status !== 'lida') {
      conversas[m.leadId].naoLidas++;
    }
    // Manter a mais recente
    if (m.data > conversas[m.leadId].ultimaMensagem.data) {
      conversas[m.leadId].ultimaMensagem = m;
    }
  });

  const lista = Object.values(conversas)
    .sort((a, b) => b.ultimaMensagem.data.localeCompare(a.ultimaMensagem.data));

  res.json(lista);
});

router.get('/conversations/:leadId', (req, res) => {
  const leadId = parseInt(req.params.leadId);
  const msgs = dados.mensagensWhatsApp
    .filter(m => m.leadId === leadId)
    .sort((a, b) => a.data.localeCompare(b.data));

  const lead = dados.leads.find(l => l.id === leadId);

  // Marcar como lidas
  dados.mensagensWhatsApp
    .filter(m => m.leadId === leadId && m.direcao === 'recebida')
    .forEach(m => { m.status = 'lida'; });

  res.json({ lead: lead || null, mensagens: msgs });
});

// ─── Enviar mensagem (com simulação de entrega) ─────────

router.post('/send', async (req, res) => {
  const { leadId, conteudo } = req.body;
  const lead = dados.leads.find(l => l.id === leadId);
  if (!lead) return res.status(404).json({ erro: 'Lead não encontrado' });

  const msg = {
    id: dados.mensagensWhatsApp.length + 1,
    leadId,
    direcao: 'enviada',
    conteudo,
    data: now(),
    status: 'enviada',
    statusAnterior: 'enviada',
  };

  dados.mensagensWhatsApp.push(msg);
  res.status(201).json(msg);

  // Simular entrega após 1-2s
  setTimeout(() => {
    msg.status = 'entregue';
    msg.data = now();
  }, 1000 + Math.random() * 2000);

  // Simular leitura após 2-4s
  setTimeout(() => {
    msg.status = 'lida';
    msg.data = now();
  }, 3000 + Math.random() * 3000);

  // Simular resposta automática se for pergunta
  setTimeout(async () => {
    const leadAtualizado = dados.leads.find(l => l.id === leadId);
    const resposta = encontrarResposta(conteudo, leadAtualizado);
    if (resposta) {
      await sleep(1000 + Math.random() * 3000);
      const autoMsg = {
        id: dados.mensagensWhatsApp.length + 1,
        leadId,
        direcao: 'recebida',
        conteudo: resposta,
        data: now(),
        status: 'recebida',
      };
      dados.mensagensWhatsApp.push(autoMsg);
    }
  }, 4000 + Math.random() * 3000);
});

// ─── Enviar template (Mensagem proativa) ────────────────

router.post('/send-template', (req, res) => {
  const { leadId, template, parametros } = req.body;
  const lead = dados.leads.find(l => l.id === leadId);
  if (!lead) return res.status(404).json({ erro: 'Lead não encontrado' });

  const templates = {
    BEM_VINDO: `Olá ${lead.nome}! 👋 Recebemos seu contato. Como posso ajudar?`,
    PROPOSTA: `📄 Segue proposta para o imóvel. Valor: R$ ${parametros?.valor || lead.orcamento?.toLocaleString('pt-BR') || '0'}`,
    PARCELA_VENCIDA: `⚠️ Lembrete: Sua parcela de R$ ${parametros?.valor || '0'} vence em ${parametros?.data || 'breve'}.`,
    VISITA_CONFIRMADA: `✅ Visita confirmada! Dia ${parametros?.data || 'a combinar'} às ${parametros?.horario || '10h'}. Endereço: ${parametros?.endereco || 'Rua Minas Gerais, 1000 - Centro, Iturama/MG'}`,
    NOVO_LANCAMENTO: `🏗️ Novo lançamento em Iturama! ${parametros?.nome || 'Residencial Iturama'} — a partir de R$ ${parametros?.valor || '160.000'}. Quer conhecer?`,
  };

  const conteudo = templates[template] || `Olá ${lead.nome}! Template: ${template}`;

  const msg = {
    id: dados.mensagensWhatsApp.length + 1,
    leadId,
    direcao: 'enviada',
    conteudo,
    data: now(),
    status: 'entregue',
    template,
  };

  dados.mensagensWhatsApp.push(msg);
  res.status(201).json(msg);
});

// ─── Simular recebimento de mensagem (webhook) ──────────

router.post('/webhook', (req, res) => {
  const { leadId, conteudo } = req.body;
  const lead = dados.leads.find(l => l.id === (leadId || 1));
  const lid = leadId || 1;

  // Simular lead não existente criando um novo
  let leadAtual = dados.leads.find(l => l.id === lid);
  if (!leadAtual) {
    leadAtual = {
      id: lid, nome: `Lead ${lid}`, email: `lead${lid}@email.com`,
      telefone: '(11) 90000-0000', status: 'lead', origem: 'WhatsApp',
      interesse: 'Imóvel', orcamento: 250000, corretorId: 2,
      criadoEm: now().split(' ')[0], atualizadoEm: now().split(' ')[0],
    };
    dados.leads.push(leadAtual);
  }

  const novaMsg = {
    id: dados.mensagensWhatsApp.length + 1,
    leadId: lid,
    direcao: 'recebida',
    conteudo: conteudo || 'Olá! Gostaria de mais informações sobre os imóveis.',
    data: now(),
    status: 'recebida',
  };
  dados.mensagensWhatsApp.push(novaMsg);

  // Resposta automática
  const resposta = encontrarResposta(conteudo || '', leadAtual);
  if (resposta) {
    setTimeout(() => {
      dados.mensagensWhatsApp.push({
        id: dados.mensagensWhatsApp.length + 1,
        leadId: lid,
        direcao: 'enviada',
        conteudo: resposta,
        data: now(),
        status: 'entregue',
      });
    }, 1500);
  }

  res.status(200).json({ mensagem: 'Webhook recebido', leadId: lid });
});

// ─── Simular recebimento de mensagem externa ────────────

router.post('/simulate-incoming', (req, res) => {
  const { leadId } = req.body;
  const lead = dados.leads.find(l => l.id === leadId);
  if (!lead) return res.status(404).json({ erro: 'Lead não encontrado' });

  const mensagens = [
    `Olá! Vi o site de vocês e me interessei.`,
    `Bom dia! Ainda tem aquele imóvel disponível?`,
    `Quero saber mais sobre as opções de financiamento.`,
    `Podemos agendar uma visita para este sábado?`,
    `Recebi a proposta. Dá para negociar o valor?`,
  ];

  const msg = {
    id: dados.mensagensWhatsApp.length + 1,
    leadId,
    direcao: 'recebida',
    conteudo: mensagens[Math.floor(Math.random() * mensagens.length)],
    data: now(),
    status: 'recebida',
  };
  dados.mensagensWhatsApp.push(msg);

  res.status(201).json(msg);
});

// ─── Link do WhatsApp ───────────────────────────────────

router.get('/link', (req, res) => {
  const { leadId, mensagem } = req.query;
  const lead = dados.leads.find(l => l.id === parseInt(leadId));
  if (!lead) return res.status(404).json({ erro: 'Lead não encontrado' });

  const telefone = lead.telefone.replace(/\D/g, '');
  const texto = encodeURIComponent(mensagem || `Olá ${lead.nome}! Tudo bem?`);
  const link = `https://wa.me/55${telefone}?text=${texto}`;

  res.json({ link, telefone: lead.telefone, nome: lead.nome });
});

// ─── Agendamentos ───────────────────────────────────────

router.get('/agendamentos', (req, res) => {
  const { leadId, status } = req.query;
  let lista = [...dados.agendamentosWhatsApp];
  if (leadId) lista = lista.filter(a => a.leadId === parseInt(leadId));
  if (status) lista = lista.filter(a => a.status === status);
  const comLead = lista.map(a => {
    const lead = dados.leads.find(l => l.id === a.leadId);
    return { ...a, lead: lead || null };
  });
  res.json(comLead);
});

router.post('/agendamentos', (req, res) => {
  const novo = {
    id: dados.agendamentosWhatsApp.length + 1,
    ...req.body,
    status: 'agendado',
    criadoEm: now().split(' ')[0],
  };
  dados.agendamentosWhatsApp.push(novo);
  res.status(201).json(novo);
});

router.put('/agendamentos/:id', (req, res) => {
  const idx = dados.agendamentosWhatsApp.findIndex(a => a.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ erro: 'Agendamento não encontrado' });
  dados.agendamentosWhatsApp[idx] = { ...dados.agendamentosWhatsApp[idx], ...req.body };
  res.json(dados.agendamentosWhatsApp[idx]);
});

// ─── Status da integração ───────────────────────────────

router.get('/status', (req, res) => {
  const totalMsg = dados.mensagensWhatsApp.length;
  const recebidas = dados.mensagensWhatsApp.filter(m => m.direcao === 'recebida').length;
  const enviadas = dados.mensagensWhatsApp.filter(m => m.direcao === 'enviada').length;

  res.json({
    conectado: true,
    numero: '+55 34 99999-0000',
    nomeNegocio: 'Tigrão Construtora - Iturama/MG',
    mensagensEnviadas: enviadas,
    mensagensRecebidas: recebidas,
    templatesDisponiveis: 5,
    webhookAtivo: true,
    leadsIntegrados: dados.leads.filter(l => dados.mensagensWhatsApp.some(m => m.leadId === l.id)).length,
    ultimaSincronizacao: now(),
  });
});

module.exports = router;
