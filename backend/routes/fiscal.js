const express = require('express');
const router = express.Router();
const dados = require('../data/mockData');

// ─── NFS-e (Nota Fiscal de Serviço Eletrônica) ──────

router.get('/nfs-e', (req, res) => {
  const { mes, ano, status } = req.query;
  let lista = [...dados.notasFiscais];
  if (mes) lista = lista.filter(n => n.dataEmissao?.startsWith(`${ano || '2026'}-${String(mes).padStart(2, '0')}`));
  if (ano) lista = lista.filter(n => n.dataEmissao?.startsWith(ano));
  if (status) lista = lista.filter(n => n.status === status);
  res.json(lista);
});

router.post('/nfs-e/emitir', (req, res) => {
  const { leadId, valor, descricao } = req.body;
  const lead = dados.leads.find(l => l.id === leadId);
  const nf = {
    id: dados.notasFiscais.length + 1,
    numero: `${String(dados.notasFiscais.length + 1).padStart(4, '0')}`,
    serie: '1',
    tipo: 'NFS-e',
    tomador: lead?.nome || 'Cliente',
    tomadorCpfCnpj: lead?.email || '000.000.000-00',
    valor: valor || 0,
    iss: (valor || 0) * 0.05,
    descricao: descricao || 'Serviços de corretagem imobiliária',
    dataEmissao: new Date().toISOString().split('T')[0],
    status: 'autorizada',
    codigoVerificacao: `NFS-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
    chaveAcesso: `${Date.now()}`,
  };
  dados.notasFiscais.push(nf);
  res.status(201).json(nf);
});

// ─── DIMOB (Declaração de Informações Imobiliárias) ──

router.get('/dimob', (req, res) => {
  const { ano = 2026 } = req.query;
  const lancamentos = dados.lancamentos.filter(l => l.data?.startsWith(String(ano)));

  const vendas = dados.propostas.filter(p => p.status === 'aceita');
  const receitaTotal = lancamentos.filter(l => l.tipo === 'receita' && l.status === 'confirmado').reduce((s, l) => s + l.valor, 0);
  const comissoesPagas = lancamentos.filter(l => l.tipo === 'despesa' && l.descricao?.toLowerCase().includes('comissão')).reduce((s, l) => s + l.valor, 0);

  res.json({
    ano,
    razaoSocial: 'Tigrão Construtora Ltda.',
    cnpj: '00.000.000/0001-00',
    responsavel: 'Admin Tigrão',
    vendasRealizadas: vendas.length,
    valorTotalVendas: vendas.reduce((s, v) => s + v.valor, 0),
    receitaBruta: receitaTotal,
    comissoesPagas,
    receitaLiquida: receitaTotal - comissoesPagas,
    imoveisComercializados: vendas.map(v => ({
      comprador: dados.leads.find(l => l.id === v.leadId)?.nome || '—',
      valor: v.valor,
      data: v.criadoEm,
    })),
    declaracaoGeradaEm: new Date().toISOString(),
  });
});

// ─── Guias de Imposto ─────────────────────────────────

router.get('/guias', (req, res) => {
  const { mes, ano } = req.query;
  let guias = [
    { id: 1, nome: 'ISS', valor: 12500, vencimento: '2026-06-10', mes: '05/2026', status: 'pendente', guia: 'RPA' },
    { id: 2, nome: 'IRPJ', valor: 18200, vencimento: '2026-06-20', mes: '05/2026', status: 'pendente', guia: 'DARF' },
    { id: 3, nome: 'CSLL', valor: 9800, vencimento: '2026-06-20', mes: '05/2026', status: 'pendente', guia: 'DARF' },
    { id: 4, nome: 'PIS', valor: 4200, vencimento: '2026-06-25', mes: '05/2026', status: 'pendente', guia: 'DARF' },
    { id: 5, nome: 'COFINS', valor: 18500, vencimento: '2026-06-25', mes: '05/2026', status: 'pendente', guia: 'DARF' },
    { id: 6, nome: 'ISS', valor: 11500, vencimento: '2026-05-10', mes: '04/2026', status: 'pago', guia: 'RPA' },
    { id: 7, nome: 'IRPJ', valor: 16000, vencimento: '2026-05-20', mes: '04/2026', status: 'pago', guia: 'DARF' },
    { id: 8, nome: 'CSLL', valor: 8500, vencimento: '2026-05-20', mes: '04/2026', status: 'pago', guia: 'DARF' },
    { id: 9, nome: 'ISS', valor: 9800, vencimento: '2026-04-10', mes: '03/2026', status: 'pago', guia: 'RPA' },
    { id: 10, nome: 'IRPJ', valor: 14500, vencimento: '2026-04-20', mes: '03/2026', status: 'pago', guia: 'DARF' },
  ];

  if (mes) guias = guias.filter(g => g.mes?.startsWith(mes));
  if (ano) guias = guias.filter(g => g.vencimento?.startsWith(ano));
  res.json(guias);
});

// ─── Resumo Fiscal ────────────────────────────────────

router.get('/resumo', (req, res) => {
  const lancamentos = dados.lancamentos;
  const receitas = lancamentos.filter(l => l.tipo === 'receita' && l.status === 'confirmado').reduce((s, l) => s + l.valor, 0);
  const despesas = lancamentos.filter(l => l.tipo === 'despesa' && l.status === 'confirmado').reduce((s, l) => s + l.valor, 0);

  res.json({
    regimeTributario: 'Lucro Presumido',
    receitaBrutaAcumulada: receitas,
    despesasAcumuladas: despesas,
    baseCalculoIR: receitas * 0.32,
    irpjDevido: receitas * 0.32 * 0.15,
    csllDevido: receitas * 0.32 * 0.09,
    pisDevido: receitas * 0.0065,
    cofinsDevido: receitas * 0.03,
    issDevido: receitas * 0.05,
    totalImpostos: (receitas * 0.32 * 0.15) + (receitas * 0.32 * 0.09) + (receitas * 0.0065) + (receitas * 0.03) + (receitas * 0.05),
    cargaTributaria: receitas > 0 ? ((receitas * 0.32 * 0.15 + receitas * 0.32 * 0.09 + receitas * 0.0065 + receitas * 0.03 + receitas * 0.05) / receitas * 100).toFixed(2) : '0.00',
    competencia: `${new Date().getMonth() + 1}/${new Date().getFullYear()}`,
  });
});

module.exports = router;
