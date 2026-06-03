const express = require('express');
const router = express.Router();
const dados = require('../data/mockData');

router.get('/', (req, res) => {
  const { status } = req.query;
  let lista = [...dados.terceirizados];
  if (status) lista = lista.filter(t => t.status === status);
  res.json(lista);
});

router.get('/resumo', (req, res) => {
  const ativos = dados.terceirizados.filter(t => t.status === 'ativo');
  const emAndamento = dados.servicosTerceirizados.filter(s => s.status === 'em_andamento');
  const contratado = dados.servicosTerceirizados.filter(s => s.status === 'contratado');

  const totalContratado = [...emAndamento, ...contratado]
    .reduce((acc, s) => acc + s.valor, 0);
  const totalConcluido = dados.servicosTerceirizados
    .filter(s => s.status === 'concluido')
    .reduce((acc, s) => acc + s.valor, 0);

  res.json({
    totalAtivos: ativos.length,
    servicosAndamento: emAndamento.length,
    servicosContratados: contratado.length,
    valorTotalContratado: totalContratado,
    valorTotalConcluido: totalConcluido,
  });
});

router.get('/servicos/todos', (req, res) => {
  const { status } = req.query;
  let lista = [...dados.servicosTerceirizados];
  if (status) lista = lista.filter(s => s.status === status);

  const comTerceirizado = lista.map(s => {
    const t = dados.terceirizados.find(ter => ter.id === s.terceirizadoId);
    return { ...s, terceirizado: t || null };
  });
  res.json(comTerceirizado);
});

router.post('/servicos', (req, res) => {
  const novo = {
    id: dados.servicosTerceirizados.length + 1,
    ...req.body,
  };
  dados.servicosTerceirizados.push(novo);
  res.status(201).json(novo);
});

router.put('/servicos/:id', (req, res) => {
  const idx = dados.servicosTerceirizados.findIndex(s => s.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ erro: 'Serviço não encontrado' });
  dados.servicosTerceirizados[idx] = { ...dados.servicosTerceirizados[idx], ...req.body };
  res.json(dados.servicosTerceirizados[idx]);
});

router.get('/:id', (req, res) => {
  const item = dados.terceirizados.find(t => t.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ erro: 'Terceirizado não encontrado' });
  res.json(item);
});

router.post('/', (req, res) => {
  const novo = {
    id: dados.terceirizados.length + 1,
    ...req.body,
    status: 'ativo',
  };
  dados.terceirizados.push(novo);
  res.status(201).json(novo);
});

router.put('/:id', (req, res) => {
  const idx = dados.terceirizados.findIndex(t => t.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ erro: 'Terceirizado não encontrado' });
  dados.terceirizados[idx] = { ...dados.terceirizados[idx], ...req.body };
  res.json(dados.terceirizados[idx]);
});

router.get('/:id/servicos', (req, res) => {
  const servicos = dados.servicosTerceirizados.filter(
    s => s.terceirizadoId === parseInt(req.params.id)
  );
  res.json(servicos);
});

router.delete('/:id', (req, res) => {
  const idx = dados.terceirizados.findIndex(t => t.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ erro: 'Empresa não encontrada' });
  dados.terceirizados.splice(idx, 1);
  res.json({ mensagem: 'Empresa removida' });
});

router.delete('/servicos/:id', (req, res) => {
  const idx = dados.servicosTerceirizados.findIndex(s => s.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ erro: 'Serviço não encontrado' });
  dados.servicosTerceirizados.splice(idx, 1);
  res.json({ mensagem: 'Serviço removido' });
});

module.exports = router;
