const express = require('express');
const router = express.Router();
const dados = require('../data/mockData');

// POST /api/caixa/simular - Simular financiamento
router.post('/simular', (req, res) => {
  const { valorImovel, entrada, prazo, taxa = 8.5 } = req.body;
  
  // Cálculos simulados
  const saldoFinanciado = valorImovel - entrada;
  const taxaMensal = taxa / 100 / 12;
  const parcela = saldoFinanciado * (Math.pow(1 + taxaMensal, prazo) * taxaMensal) / 
                  (Math.pow(1 + taxaMensal, prazo) - 1);
  const totalJuros = (parcela * prazo) - saldoFinanciado;
  const seguroMoradia = saldoFinanciado * 0.005;
  const seguroDesemprego = saldoFinanciado * 0.0025;
  const valorTotal = saldoFinanciado + totalJuros + seguroMoradia + seguroDesemprego;
  const cet = ((valorTotal / saldoFinanciado - 1) * 100 / (prazo / 12)).toFixed(2);
  
  const simulacao = {
    simulacaoId: `SIM-${Date.now()}`,
    status: 'SUCESSO',
    valorImovel,
    entrada,
    saldoFinanciado,
    prazoMeses: prazo,
    taxaJurosAnual: taxa,
    taxaJurosMensal: (taxa / 12).toFixed(4),
    valorParcela: parcela.toFixed(2),
    valorTotalJuros: totalJuros.toFixed(2),
    valorSeguroMoradia: seguroMoradia.toFixed(2),
    valorSeguroDesemprego: seguroDesemprego.toFixed(2),
    valorTotalFinanciamento: valorTotal.toFixed(2),
    cet: parseFloat(cet),
    dataSimulacao: new Date().toISOString(),
    validadeSimulacao: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    modalidade: 'SBPE',
    banco: 'CAIXA_ECONOMICA_FEDERAL',
  };
  
  // Armazenar simulação
  dados.simulacoesCaixa.push({
    id: simulacao.simulacaoId,
    ...simulacao,
    dataSimulacao: new Date().toISOString().split('T')[0],
    status: 'valida',
  });
  
  res.json(simulacao);
});

// GET /api/caixa/simulacoes - Listar simulações
router.get('/simulacoes', (req, res) => {
  res.json(dados.simulacoesCaixa);
});

// GET /api/caixa/status - Status da integração Caixa
router.get('/status', (req, res) => {
  res.json({
    conectado: true,
    ambiente: 'producao',
    endpoint: 'https://www8.caixa.gov.br/siopiinternet-web',
    totalSimulacoes: dados.simulacoesCaixa.length,
    taxaSucesso: 99.8,
    ultimoTeste: new Date().toISOString(),
  });
});

module.exports = router;
