const express = require('express');
const router = express.Router();
const dados = require('../data/mockData');

const TIPOS_DOC = [
  { id: 'rg', nome: 'RG / Identidade', obrigatorio: true },
  { id: 'cpf', nome: 'CPF', obrigatorio: true },
  { id: 'cnh', nome: 'CNH', obrigatorio: false },
  { id: 'comprovante_residencia', nome: 'Comprovante de Residência', obrigatorio: true },
  { id: 'certidao_casamento', nome: 'Certidão de Casamento', obrigatorio: false },
  { id: 'certidao_onus', nome: 'Certidão de Ônus Reais', obrigatorio: true },
  { id: 'iptu', nome: 'IPTU / Certidão de Tributos', obrigatorio: true },
  { id: 'contrato_social', nome: 'Contrato Social (PJ)', obrigatorio: false },
  { id: 'comprovante_renda', nome: 'Comprovante de Renda', obrigatorio: false },
  { id: 'matricula_imovel', nome: 'Matrícula do Imóvel', obrigatorio: true },
];

router.get('/tipos', (req, res) => {
  res.json(TIPOS_DOC);
});

router.get('/', (req, res) => {
  const { leadId, status } = req.query;
  let docs = [...dados.documentos];
  if (leadId) docs = docs.filter(d => d.leadId === parseInt(leadId));
  if (status) docs = docs.filter(d => d.status === status);
  res.json(docs);
});

router.get('/por-lead/:leadId', (req, res) => {
  const leadId = parseInt(req.params.leadId);
  const lead = dados.leads.find(l => l.id === leadId);
  const docsCliente = dados.documentos.filter(d => d.leadId === leadId);
  res.json({
    lead: lead || null,
    documentos: docsCliente,
    pendentes: TIPOS_DOC.filter(t => t.obrigatorio && !docsCliente.some(d => d.tipo === t.id && d.status === 'aprovado')).map(t => t.nome),
  });
});

router.post('/', (req, res) => {
  const { leadId, tipo, nome, observacao } = req.body;
  if (!leadId || !tipo) return res.status(400).json({ erro: 'leadId e tipo são obrigatórios' });

  const doc = {
    id: dados.documentos.length + 1,
    leadId: parseInt(leadId),
    tipo,
    nome: nome || `${TIPOS_DOC.find(t => t.id === tipo)?.nome || tipo} - ${new Date().toLocaleDateString('pt-BR')}`,
    observacao: observacao || '',
    arquivo: null,
    status: 'pendente',
    criadoEm: new Date().toISOString().split('T')[0],
    dataEntrega: null,
  };
  dados.documentos.push(doc);
  res.status(201).json(doc);
});

router.put('/:id', (req, res) => {
  const idx = dados.documentos.findIndex(d => d.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ erro: 'Documento não encontrado' });
  dados.documentos[idx] = { ...dados.documentos[idx], ...req.body };
  if (req.body.status === 'aprovado' && !dados.documentos[idx].dataEntrega) {
    dados.documentos[idx].dataEntrega = new Date().toISOString().split('T')[0];
  }
  res.json(dados.documentos[idx]);
});

router.delete('/:id', (req, res) => {
  const idx = dados.documentos.findIndex(d => d.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ erro: 'Documento não encontrado' });
  dados.documentos.splice(idx, 1);
  res.json({ mensagem: 'Documento removido' });
});

router.get('/resumo', (req, res) => {
  const total = dados.documentos.length;
  const pendentes = dados.documentos.filter(d => d.status === 'pendente').length;
  const aprovados = dados.documentos.filter(d => d.status === 'aprovado').length;
  const leadsCompletos = dados.leads.filter(lead => {
    const docs = dados.documentos.filter(d => d.leadId === lead.id);
    return TIPOS_DOC.filter(t => t.obrigatorio).every(t => docs.some(d => d.tipo === t.id && d.status === 'aprovado'));
  }).length;
  res.json({ total, pendentes, aprovados, leadsCompletos, totalLeads: dados.leads.length });
});

module.exports = router;
