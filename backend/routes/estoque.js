const express = require('express');
const router = express.Router();
const dados = require('../data/mockData');

router.get('/categorias', (req, res) => {
  res.json(dados.categoriasEstoque);
});

router.get('/', (req, res) => {
  const { categoriaId, empreendimentoId, alerta } = req.query;
  let lista = [...dados.itensEstoque];

  if (categoriaId) lista = lista.filter(i => i.categoriaId === parseInt(categoriaId));
  if (empreendimentoId) lista = lista.filter(i => i.empreendimentoId === parseInt(empreendimentoId));

  const comCategoria = lista.map(item => {
    const cat = dados.categoriasEstoque.find(c => c.id === item.categoriaId);
    const alerta = item.quantidadeAtual <= item.estoqueMinimo;
    return { ...item, categoria: cat || null, alerta };
  });

  if (alerta === 'true') {
    return res.json(comCategoria.filter(i => i.alerta));
  }

  res.json(comCategoria);
});

router.get('/:id', (req, res) => {
  const item = dados.itensEstoque.find(i => i.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ erro: 'Item não encontrado' });
  const cat = dados.categoriasEstoque.find(c => c.id === item.categoriaId);
  res.json({ ...item, categoria: cat || null, alerta: item.quantidadeAtual <= item.estoqueMinimo });
});

router.post('/', (req, res) => {
  const novo = {
    id: dados.itensEstoque.length + 1,
    ...req.body,
    quantidadeAtual: 0,
  };
  dados.itensEstoque.push(novo);
  res.status(201).json(novo);
});

router.put('/:id', (req, res) => {
  const idx = dados.itensEstoque.findIndex(i => i.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ erro: 'Item não encontrado' });
  dados.itensEstoque[idx] = { ...dados.itensEstoque[idx], ...req.body };
  res.json(dados.itensEstoque[idx]);
});

router.get('/:id/movimentos', (req, res) => {
  const movimentos = dados.movimentosEstoque.filter(
    m => m.itemId === parseInt(req.params.id)
  );
  res.json(movimentos);
});

router.post('/movimento', (req, res) => {
  const { itemId, tipo, quantidade, valorUnitario, fornecedorId, empreendimentoId, observacao } = req.body;

  const valorTotal = quantidade * valorUnitario;
  const movimento = {
    id: dados.movimentosEstoque.length + 1,
    itemId, tipo, quantidade, valorUnitario, valorTotal,
    data: new Date().toISOString().split('T')[0],
    fornecedorId: fornecedorId || null,
    empreendimentoId: empreendimentoId || null,
    observacao: observacao || '',
  };

  dados.movimentosEstoque.push(movimento);

  const itemIdx = dados.itensEstoque.findIndex(i => i.id === itemId);
  if (itemIdx !== -1) {
    if (tipo === 'entrada') {
      dados.itensEstoque[itemIdx].quantidadeAtual += quantidade;
    } else if (tipo === 'saida') {
      dados.itensEstoque[itemIdx].quantidadeAtual = Math.max(0, dados.itensEstoque[itemIdx].quantidadeAtual - quantidade);
    }
  }

  res.status(201).json(movimento);
});

router.get('/movimentos/todos', (req, res) => {
  const { tipo, itemId } = req.query;
  let lista = [...dados.movimentosEstoque];
  if (tipo) lista = lista.filter(m => m.tipo === tipo);
  if (itemId) lista = lista.filter(m => m.itemId === parseInt(itemId));

  const comItem = lista.map(m => {
    const item = dados.itensEstoque.find(i => i.id === m.itemId);
    return { ...m, item: item || null };
  });

  res.json(comItem);
});

router.get('/resumo/geral', (req, res) => {
  const totalItens = dados.itensEstoque.length;
  const totalEntradas = dados.movimentosEstoque
    .filter(m => m.tipo === 'entrada')
    .reduce((acc, m) => acc + m.valorTotal, 0);
  const totalSaidas = dados.movimentosEstoque
    .filter(m => m.tipo === 'saida')
    .reduce((acc, m) => acc + m.valorTotal, 0);
  const alertas = dados.itensEstoque.filter(i => i.quantidadeAtual <= i.estoqueMinimo);
  const valorEstoque = dados.itensEstoque
    .reduce((acc, i) => acc + (i.quantidadeAtual * i.precoMedio), 0);

  const categorias = dados.categoriasEstoque.map(cat => {
    const itens = dados.itensEstoque.filter(i => i.categoriaId === cat.id);
    return {
      categoria: cat.nome,
      totalItens: itens.length,
      valorTotal: itens.reduce((acc, i) => acc + (i.quantidadeAtual * i.precoMedio), 0),
    };
  });

  res.json({
    totalItens,
    totalEntradas,
    totalSaidas,
    alertasEstoque: alertas.length,
    valorTotalEstoque: valorEstoque,
    categorias,
  });
});

router.delete('/:id', (req, res) => {
  const idx = dados.itensEstoque.findIndex(i => i.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ erro: 'Item não encontrado' });
  dados.itensEstoque.splice(idx, 1);
  res.json({ mensagem: 'Item removido' });
});

router.delete('/movimentos/:id', (req, res) => {
  const idx = dados.movimentosEstoque.findIndex(m => m.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ erro: 'Movimento não encontrado' });
  dados.movimentosEstoque.splice(idx, 1);
  res.json({ mensagem: 'Movimento removido' });
});

module.exports = router;
