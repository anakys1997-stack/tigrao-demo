const express = require('express');
const router = express.Router();
const dados = require('../data/mockData');

function trendAtual(series) {
  if (series.length < 2) return { direcao: 'estavel', percentual: 0 };
  const atual = series[series.length - 1].valor;
  const anterior = series[series.length - 2].valor;
  const pct = anterior > 0 ? ((atual - anterior) / anterior * 100).toFixed(1) : 0;
  return {
    direcao: pct > 0 ? 'crescimento' : pct < 0 ? 'queda' : 'estavel',
    percentual: Math.abs(pct),
  };
}

router.get('/', (req, res) => {
  const dash = JSON.parse(JSON.stringify(dados.dashboard));
  dash.trends = {
    vendas: trendAtual(dash.vendasMes),
    leads: { direcao: 'crescimento', percentual: 12.5 },
  };
  res.json(dash);
});

router.get('/kpis', (req, res) => {
  res.json(dados.dashboard.kpis);
});

router.get('/vendas', (req, res) => {
  res.json(dados.dashboard.vendasMes);
});

router.get('/pipeline', (req, res) => {
  res.json(dados.dashboard.statusPipeline);
});

router.get('/fontes', (req, res) => {
  res.json(dados.dashboard.fontesLeads);
});

router.get('/comparativo', (req, res) => {
  const lancamentos = dados.lancamentos;

  function totalsMes(m, a) {
    const prefix = `${a}-${String(m).padStart(2, '0')}`;
    const rec = lancamentos.filter(l => l.tipo === 'receita' && l.status === 'confirmado' && l.data && l.data.startsWith(prefix)).reduce((s, l) => s + l.valor, 0);
    const desp = lancamentos.filter(l => l.tipo === 'despesa' && l.status === 'confirmado' && l.data && l.data.startsWith(prefix)).reduce((s, l) => s + l.valor, 0);
    return { receitas: rec, despesas: desp, lucro: rec - desp };
  }

  res.json({
    meses: [
      { mes: 'mar/2026', ...totalsMes(3, 2026) },
      { mes: 'abr/2026', ...totalsMes(4, 2026) },
      { mes: 'mai/2026', ...totalsMes(5, 2026) },
    ],
  });
});

module.exports = router;
