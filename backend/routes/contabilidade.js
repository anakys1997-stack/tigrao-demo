const express = require('express');
const router = express.Router();
const dados = require('../data/mockData');

function filtrarMes(lista, mes, ano) {
  if (!mes && !ano) return lista;
  return lista.filter(item => {
    if (!item.data) return true;
    const [a, m] = item.data.split('-');
    if (mes && m !== mes) return false;
    if (ano && a !== ano) return false;
    return true;
  });
}

function calcularDRE(mes, ano) {
  const mesNum = parseInt(mes) || 5;
  const anoNum = parseInt(ano) || 2026;
  const prefix = `${anoNum}-${String(mesNum).padStart(2, '0')}`;

  const receitas = dados.lancamentos
    .filter(l => l.tipo === 'receita' && l.status === 'confirmado' && l.data && l.data.startsWith(prefix))
    .reduce((acc, l) => acc + l.valor, 0);
  const despesas = dados.lancamentos
    .filter(l => l.tipo === 'despesa' && l.status === 'confirmado' && l.data && l.data.startsWith(prefix))
    .reduce((acc, l) => acc + l.valor, 0);

  const iss = receitas * 0.05;
  const receitaLiquida = receitas - iss;
  const lucroBruto = receitaLiquida;
  const lucroOperacional = lucroBruto - despesas;
  const lucroAntesIr = lucroOperacional;
  const irpj = lucroAntesIr > 0 ? lucroAntesIr * 0.15 : 0;
  const csll = lucroAntesIr > 0 ? lucroAntesIr * 0.09 : 0;
  const lucroLiquido = lucroAntesIr - irpj - csll;

  return {
    mes: `${String(mesNum).padStart(2, '0')}/${anoNum}`,
    receitaBruta: receitas,
    deducoesReceita: iss,
    receitaLiquida,
    custosServicos: 0,
    lucroBruto,
    despesasOperacionais: despesas,
    lucroOperacional,
    receitasFinanceiras: 0,
    despesasFinanceiras: 0,
    lucroAntesIr,
    irpj,
    csll,
    lucroLiquido,
    margemLiquida: receitas > 0 ? (lucroLiquido / receitas * 100).toFixed(2) : '0.00',
  };
}

router.get('/lancamentos', (req, res) => {
  const { mes, ano } = req.query;
  res.json(filtrarMes(dados.lancamentos, mes, ano));
});

router.get('/dre', (req, res) => {
  const { mes, ano } = req.query;
  res.json(calcularDRE(mes, ano));
});

router.get('/dre/historico', (req, res) => {
  const historico = [
    calcularDRE(3, 2026),
    calcularDRE(4, 2026),
    calcularDRE(5, 2026),
  ];
  res.json(historico);
});

router.get('/balanco', (req, res) => {
  const totalReceitas = dados.lancamentos.filter(l => l.tipo === 'receita' && l.status === 'confirmado').reduce((s, l) => s + l.valor, 0);
  const totalDespesas = dados.lancamentos.filter(l => l.tipo === 'despesa' && l.status === 'confirmado').reduce((s, l) => s + l.valor, 0);
  const lucroExercicio = totalReceitas - totalDespesas;

  const balanco = {
    data: '31/05/2026',
    ativo: {
      circulante: {
        caixa: 690500,
        contasReceber: 125000,
        estoque: 600000,
        total: 1415500,
      },
      naoCirculante: {
        imobilizado: 200000,
        intangivel: 50000,
        total: 250000,
      },
      total: 1665500,
    },
    passivo: {
      circulante: {
        contasPagar: 45000,
        obrigacoesFiscais: 35000,
        emprestimos: 0,
        total: 80000,
      },
      naoCirculante: {
        emprestimos: 500000,
        total: 500000,
      },
      total: 580000,
    },
    patrimonioLiquido: {
      capitalSocial: 500000,
      reservas: 0,
      lucrosAcumulados: totalReceitas - totalDespesas - lucroExercicio,
      lucroExercicio,
      total: 500000 + (totalReceitas - totalDespesas),
    },
    totalPassivoPatrimonio: 580000 + 500000 + (totalReceitas - totalDespesas),
  };
  res.json(balanco);
});

router.get('/impostos', (req, res) => {
  const impostos = [
    { nome: 'IRPJ', valor: 15000, vencimento: '20/06/2026', guia: 'DARF', mes: 'mai/2026' },
    { nome: 'CSLL', valor: 8500, vencimento: '20/06/2026', guia: 'DARF', mes: 'mai/2026' },
    { nome: 'PIS', valor: 3500, vencimento: '25/06/2026', guia: 'DARF', mes: 'mai/2026' },
    { nome: 'COFINS', valor: 16000, vencimento: '25/06/2026', guia: 'DARF', mes: 'mai/2026' },
    { nome: 'ISS', valor: 5000, vencimento: '10/06/2026', guia: 'RPA', mes: 'mai/2026' },
    { nome: 'IRPJ', valor: 12000, vencimento: '20/05/2026', guia: 'DARF', mes: 'abr/2026' },
    { nome: 'CSLL', valor: 6800, vencimento: '20/05/2026', guia: 'DARF', mes: 'abr/2026' },
    { nome: 'ISS', valor: 3800, vencimento: '10/05/2026', guia: 'RPA', mes: 'abr/2026' },
  ];
  res.json(impostos);
});

module.exports = router;
