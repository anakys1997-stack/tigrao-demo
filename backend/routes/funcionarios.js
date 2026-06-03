const express = require('express');
const router = express.Router();
const dados = require('../data/mockData');

router.get('/', (req, res) => {
  const { setor, categoria, status } = req.query;
  let lista = [...dados.funcionarios];
  if (setor) lista = lista.filter(f => f.setor === setor);
  if (categoria) lista = lista.filter(f => f.categoria === categoria);
  if (status) lista = lista.filter(f => f.status === status);
  res.json(lista);
});

router.get('/resumo', (req, res) => {
  const ativos = dados.funcionarios.filter(f => f.status === 'ativo');
  const obra = ativos.filter(f => f.setor === 'obra');
  const escritorio = ativos.filter(f => f.setor === 'escritorio');

  const totalPendente = dados.pagamentosFuncionarios
    .filter(p => p.status === 'pendente')
    .reduce((acc, p) => acc + p.valorLiquido, 0);

  const totalPago = dados.pagamentosFuncionarios
    .filter(p => p.status === 'pago')
    .reduce((acc, p) => acc + p.valorLiquido, 0);

  const categorias = {};
  ativos.forEach(f => {
    categorias[f.categoria] = (categorias[f.categoria] || 0) + 1;
  });

  res.json({
    totalFuncionarios: ativos.length,
    totalObra: obra.length,
    totalEscritorio: escritorio.length,
    totalPendente,
    totalPago,
    categorias,
  });
});

router.get('/pagamentos/todos', (req, res) => {
  const { status } = req.query;
  let lista = [...dados.pagamentosFuncionarios];
  if (status) lista = lista.filter(p => p.status === status);

  const comFuncionario = lista.map(p => {
    const func = dados.funcionarios.find(f => f.id === p.funcionarioId);
    return { ...p, funcionario: func || null };
  });
  res.json(comFuncionario);
});

router.post('/pagamentos', (req, res) => {
  const novo = {
    id: dados.pagamentosFuncionarios.length + 1,
    ...req.body,
    dataPagamento: null,
  };
  dados.pagamentosFuncionarios.push(novo);
  res.status(201).json(novo);
});

router.put('/pagamentos/:id/pagar', (req, res) => {
  const idx = dados.pagamentosFuncionarios.findIndex(p => p.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ erro: 'Pagamento não encontrado' });
  dados.pagamentosFuncionarios[idx].status = 'pago';
  dados.pagamentosFuncionarios[idx].dataPagamento = new Date().toISOString().split('T')[0];
  res.json(dados.pagamentosFuncionarios[idx]);
});

router.get('/:id', (req, res) => {
  const func = dados.funcionarios.find(f => f.id === parseInt(req.params.id));
  if (!func) return res.status(404).json({ erro: 'Funcionário não encontrado' });
  res.json(func);
});

router.post('/', (req, res) => {
  const novo = {
    id: dados.funcionarios.length + 1,
    ...req.body,
    status: 'ativo',
    dataAdmissao: new Date().toISOString().split('T')[0],
  };
  dados.funcionarios.push(novo);
  res.status(201).json(novo);
});

router.put('/:id', (req, res) => {
  const idx = dados.funcionarios.findIndex(f => f.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ erro: 'Funcionário não encontrado' });
  dados.funcionarios[idx] = { ...dados.funcionarios[idx], ...req.body };
  res.json(dados.funcionarios[idx]);
});

router.delete('/:id', (req, res) => {
  const idx = dados.funcionarios.findIndex(f => f.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ erro: 'Funcionário não encontrado' });
  dados.funcionarios.splice(idx, 1);
  res.json({ mensagem: 'Funcionário removido' });
});

router.get('/:id/pagamentos', (req, res) => {
  const pagamentos = dados.pagamentosFuncionarios.filter(
    p => p.funcionarioId === parseInt(req.params.id)
  );
  res.json(pagamentos);
});

module.exports = router;
