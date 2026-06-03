const express = require('express');
const router = express.Router();
const dados = require('../data/mockData');

// GET /api/crm/leads - Listar leads
router.get('/leads', (req, res) => {
  const { status, corretorId } = req.query;
  let leads = [...dados.leads];
  
  if (status) leads = leads.filter(l => l.status === status);
  if (corretorId) leads = leads.filter(l => l.corretorId === parseInt(corretorId));
  
  res.json(leads);
});

// GET /api/crm/leads/:id - Buscar lead por ID
router.get('/leads/:id', (req, res) => {
  const lead = dados.leads.find(l => l.id === parseInt(req.params.id));
  if (!lead) return res.status(404).json({ erro: 'Lead não encontrado' });
  res.json(lead);
});

// POST /api/crm/leads - Criar lead
router.post('/leads', (req, res) => {
  const novoLead = {
    id: dados.leads.length + 1,
    ...req.body,
    status: 'lead',
    criadoEm: new Date().toISOString().split('T')[0],
    atualizadoEm: new Date().toISOString().split('T')[0],
  };
  dados.leads.push(novoLead);
  res.status(201).json(novoLead);
});

// PUT /api/crm/leads/:id - Atualizar lead
router.put('/leads/:id', (req, res) => {
  const index = dados.leads.findIndex(l => l.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ erro: 'Lead não encontrado' });
  
  dados.leads[index] = {
    ...dados.leads[index],
    ...req.body,
    atualizadoEm: new Date().toISOString().split('T')[0],
  };
  res.json(dados.leads[index]);
});

// PUT /api/crm/leads/:id/status - Mover lead no pipeline
router.put('/leads/:id/status', (req, res) => {
  const lead = dados.leads.find(l => l.id === parseInt(req.params.id));
  if (!lead) return res.status(404).json({ erro: 'Lead não encontrado' });
  
  lead.status = req.body.status;
  lead.atualizadoEm = new Date().toISOString().split('T')[0];
  res.json(lead);
});

// GET /api/crm/imoveis - Listar imóveis
router.get('/imoveis', (req, res) => {
  res.json(dados.imoveis);
});

// GET /api/crm/imoveis/:id - Buscar imóvel
router.get('/imoveis/:id', (req, res) => {
  const imovel = dados.imoveis.find(i => i.id === parseInt(req.params.id));
  if (!imovel) return res.status(404).json({ erro: 'Imóvel não encontrado' });
  res.json(imovel);
});

// GET /api/crm/propostas - Listar propostas
router.get('/propostas', (req, res) => {
  res.json(dados.propostas);
});

// POST /api/crm/propostas - Criar proposta
router.post('/propostas', (req, res) => {
  const novaProposta = {
    id: dados.propostas.length + 1,
    ...req.body,
    status: 'pendente',
    criadoEm: new Date().toISOString().split('T')[0],
    validade: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  };
  dados.propostas.push(novaProposta);
  res.status(201).json(novaProposta);
});

// DELETE /api/crm/leads/:id - Remover lead
router.delete('/leads/:id', (req, res) => {
  const idx = dados.leads.findIndex(l => l.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ erro: 'Lead não encontrado' });
  dados.leads.splice(idx, 1);
  res.json({ mensagem: 'Lead removido' });
});

module.exports = router;
