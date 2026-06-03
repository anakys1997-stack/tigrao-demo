const express = require('express');
const router = express.Router();
const dados = require('../data/mockData');

function filtrarPorMes(lista, mes, ano) {
  if (!mes && !ano) return lista;
  return lista.filter(item => {
    const d = item.data || item.vencimento;
    if (!d) return true;
    const [a, m] = d.split('-');
    if (mes && m !== mes) return false;
    if (ano && a !== ano) return false;
    return true;
  });
}

function resumoMes(mes, ano) {
  const lancamentos = filtrarPorMes(dados.lancamentos, mes, ano);
  const receitas = lancamentos
    .filter(l => l.tipo === 'receita' && l.status === 'confirmado')
    .reduce((acc, l) => acc + l.valor, 0);
  const despesas = lancamentos
    .filter(l => l.tipo === 'despesa' && l.status === 'confirmado')
    .reduce((acc, l) => acc + l.valor, 0);
  return {
    receitas, despesas,
    lucro: receitas - despesas,
    margem: receitas > 0 ? ((receitas - despesas) / receitas * 100).toFixed(2) : '0.00',
    contasReceber: dados.contasReceber.filter(c => {
      if (!mes && !ano) return true;
      const [a, m] = c.vencimento.split('-');
      if (mes && m !== mes) return false;
      if (ano && a !== ano) return false;
      return true;
    }).reduce((acc, c) => acc + c.valor, 0),
    contasPagar: dados.contasPagar.filter(c => {
      if (!mes && !ano) return true;
      const [a, m] = c.vencimento.split('-');
      if (mes && m !== mes) return false;
      if (ano && a !== ano) return false;
      return true;
    }).reduce((acc, c) => acc + c.valor, 0),
  };
}

router.get('/resumo', (req, res) => {
  const { mes, ano } = req.query;
  res.json(resumoMes(mes, ano));
});

router.get('/fluxo-caixa', (req, res) => {
  const { mes, ano } = req.query;
  let fluxo = [...dados.fluxoCaixa];
  if (mes || ano) {
    fluxo = fluxo.filter(item => {
      const [a, m] = item.data.split('-');
      if (mes && m !== mes) return false;
      if (ano && a !== ano) return false;
      return true;
    });
  }
  res.json(fluxo);
});

router.get('/contas-receber', (req, res) => {
  let contas = [...dados.contasReceber];
  res.json(filtrarPorMes(contas, req.query.mes, req.query.ano));
});

router.get('/contas-pagar', (req, res) => {
  let contas = [...dados.contasPagar];
  res.json(filtrarPorMes(contas, req.query.mes, req.query.ano));
});

module.exports = router;
