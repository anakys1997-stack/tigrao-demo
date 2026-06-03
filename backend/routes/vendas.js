const express = require('express');
const router = express.Router();
const dados = require('../data/mockData');

// GET /api/vendas/propostas - Listar propostas
router.get('/propostas', (req, res) => {
  const propostas = dados.propostas.map(p => {
    const lead = dados.leads.find(l => l.id === p.leadId);
    const imovel = dados.imoveis.find(i => i.id === p.imovelId);
    return { ...p, lead, imovel };
  });
  res.json(propostas);
});

// GET /api/vendas/financiamentos - Listar financiamentos
router.get('/financiamentos', (req, res) => {
  const financiamentos = dados.financiamentos.map(f => {
    const lead = dados.leads.find(l => l.id === f.leadId);
    const imovel = dados.imoveis.find(i => i.id === f.imovelId);
    return { ...f, lead, imovel };
  });
  res.json(financiamentos);
});

// GET /api/vendas/parcelas - Listar parcelas
router.get('/parcelas', (req, res) => {
  res.json(dados.parcelas);
});

// GET /api/vendas/parcelas/:financiamentoId - Parcelas de um financiamento
router.get('/parcelas/:financiamentoId', (req, res) => {
  const parcelas = dados.parcelas.filter(
    p => p.financiamentoId === parseInt(req.params.financiamentoId)
  );
  res.json(parcelas);
});

// GET /api/vendas/empreendimentos - Listar empreendimentos
router.get('/empreendimentos', (req, res) => {
  res.json(dados.empreendimentos);
});

module.exports = router;
