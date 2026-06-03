const express = require('express');
const router = express.Router();
const dados = require('../data/mockData');

// ─── Templates de Contrato ──────────────────────────

const TEMPLATES = {
  PCV: {
    nome: 'Promessa de Compra e Venda',
    descricao: 'Instrumento Particular de Promessa de Compra e Venda de Imóvel',
    campos: ['comprador', 'vendedor', 'imovel', 'valor', 'entrada', 'parcelas', 'arras'],
  },
  VENDA_CASA: {
    nome: 'Contrato de Compra e Venda - Casa',
    descricao: 'Contrato definitivo de compra e venda de casa',
    campos: ['comprador', 'vendedor', 'imovel', 'valor', 'entrada', 'parcelas', 'financiamento', 'escritura'],
  },
  VENDA_TERRENO: {
    nome: 'Contrato de Compra e Venda - Terreno',
    descricao: 'Contrato de compra e venda de lote/terreno',
    campos: ['comprador', 'vendedor', 'imovel', 'area', 'valor', 'entrada', 'parcelas', 'loteamento'],
  },
};

function gerarConteudo(tipo, dadosContrato) {
  const c = dadosContrato;
  const comprador = c.compradorNome || 'COMPRADOR';
  const vendedor = c.vendedorNome || 'Tigrão Construtora Ltda.';
  const imovel = c.imovelNome || 'IMÓVEL';
  const endereco = c.imovelEndereco || 'Iturama/MG';
  const valor = (c.valor || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const entrada = (c.valorEntrada || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const parcelaValor = (c.valorParcela || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const area = c.imovelArea || '—';
  const parcelas = c.parcelas || 0;
  const arras = (c.valorArras || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const hoje = new Date().toLocaleDateString('pt-BR');
  const dataAssinatura = c.dataAssinatura || hoje;

  const base = `INSTRUMENTO PARTICULAR DE CONTRATO DE COMPRA E VENDA

Pelo presente instrumento particular, as partes:

**VENDEDOR(A):** ${vendedor}, pessoa jurídica de direito privado, inscrita no CNPJ sob o nº 00.000.000/0001-00, com sede em Iturama/MG, doravante denominado simplesmente VENDEDOR.

**COMPRADOR(A):** ${comprador}, inscrito(a) no CPF sob o nº 000.000.000-00, residente em Iturama/MG, doravante denominado simplesmente COMPRADOR.

CLÁUSULA PRIMEIRA – DO IMÓVEL
O objeto do presente contrato é o imóvel denominado ${imovel}, situado na ${endereco}, com área de ${area}, devidamente matriculado no Cartório de Registro de Imóveis da Comarca de Iturama/MG.

CLÁUSULA SEGUNDA – DO PREÇO
O preço total do imóvel é de ${valor}, a ser pago nas seguintes condições:
- Sinal/Arras: ${arras}
- Entrada: ${entrada}
- Saldo restante em ${parcelas} parcelas mensais de ${parcelaValor} cada.`;

  if (tipo === 'VENDA_CASA') {
    return base + `

CLÁUSULA TERCEIRA – DA ENTREGA DO IMÓVEL
O VENDEDOR se compromete a entregar o imóvel ao COMPRADOR no prazo de até 30 (trinta) dias corridos contados da assinatura deste contrato, na forma em que se encontra, livre e desembaraçado de quaisquer débitos ou ônus.

CLÁUSULA QUARTA – DO FINANCIAMENTO
Caso o COMPRADOR opte por financiamento imobiliário, o presente contrato fica resolvido de pleno direito se não houver aprovação do crédito, restituindo-se as partes ao status quo ante.

CLÁUSULA QUINTA – DAS DESPESAS
Correrão por conta do COMPRADOR as despesas com escritura definitiva, registro no CRI, ITBI e demais taxas cartorárias.

CLÁUSULA SEXTA – DA MORA E INADIMPLÊNCIA
O atraso no pagamento de qualquer parcela por mais de 30 (trinta) dias implicará em multa de 2% sobre o valor da parcela, juros de mora de 1% ao mês e correção monetária pelo IPCA/IGPM.

E, por estarem assim justas e contratadas, as partes assinam o presente instrumento em 2 (duas) vias de igual teor e forma, para que produza seus jurídicos e legais efeitos.

${dataAssinatura}, Iturama/MG

__________________________        __________________________
VENDEDOR                                COMPRADOR

__________________________
TESTEMUNHA (CPF: 000.000.000-00)`;
  }

  if (tipo === 'VENDA_TERRENO') {
    const loteamento = c.loteamento || 'LOTEAMENTO';
    return base + `

CLÁUSULA TERCEIRA – DO LOTEAMENTO
O imóvel objeto deste contrato encontra-se inserido no ${loteamento}, devidamente aprovado pela Prefeitura Municipal de Iturama/MG, com todas as obras de infraestrutura (rede de água, esgoto, energia elétrica e pavimentação) já executadas.

CLÁUSULA QUARTA – DA DESTINAÇÃO
O COMPRADOR declara que o imóvel se destina exclusivamente para fins de construção de residência unifamiliar, vedada a destinação comercial ou industrial sem prévia autorização do VENDEDOR.

CLÁUSULA QUINTA – DO PRAZO DE CONSTRUÇÃO
O COMPRADOR se obriga a iniciar a construção no prazo máximo de 24 (vinte e quatro) meses contados da assinatura do contrato, sob pena de rescisão.

CLÁUSULA SEXTA – DA MORA E INADIMPLÊNCIA
O atraso no pagamento de qualquer parcela por mais de 30 (trinta) dias implicará em multa de 2% sobre o valor da parcela, juros de mora de 1% ao mês e correção monetária pelo IPCA/IGPM, podendo o VENDEDOR rescindir o contrato e reter até 30% dos valores pagos a título de arras.

${dataAssinatura}, Iturama/MG

__________________________        __________________________
VENDEDOR                                COMPRADOR

__________________________
TESTEMUNHA (CPF: 000.000.000-00)`;
  }

  // PCV
  return base + `

CLÁUSULA TERCEIRA – DAS ARRAS
O COMPRADOR paga neste ato a título de sinal e princípio de pagamento (arras) o valor de ${arras}, que será deduzido do preço total por ocasião da escritura definitiva. Em caso de desistência do COMPRADOR, perderá o sinal em favor do VENDEDOR. Em caso de desistência do VENDEDOR, restituirá o sinal em dobro.

CLÁUSULA QUARTA – DA ESCRITURA DEFINITIVA
A escritura pública de compra e venda será lavrada no prazo de até 90 (noventa) dias contados do pagamento integral do preço.

CLÁUSULA QUINTA – DAS DESPESAS
Correrão por conta do COMPRADOR as despesas com escritura, registro no CRI, ITBI e demais taxas. O VENDEDOR arcará com a quitação de débitos existentes até a data da assinatura.

${dataAssinatura}, Iturama/MG

__________________________        __________________________
VENDEDOR                                COMPRADOR

__________________________
TESTEMUNHA (CPF: 000.000.000-00)`;
}

// ─── Endpoints ───────────────────────────────────────

router.get('/templates', (req, res) => {
  res.json(Object.entries(TEMPLATES).map(([id, t]) => ({ id, ...t })));
});

router.post('/gerar', (req, res) => {
  const { tipo, ...dadosContrato } = req.body;
  if (!tipo || !TEMPLATES[tipo]) {
    return res.status(400).json({ erro: 'Tipo de contrato inválido' });
  }
  const conteudo = gerarConteudo(tipo, dadosContrato);
  const contrato = {
    id: dados.contratos.length + 1,
    tipo,
    templateNome: TEMPLATES[tipo].nome,
    ...dadosContrato,
    conteudo,
    criadoEm: new Date().toISOString(),
    status: 'rascunho',
  };
  dados.contratos.push(contrato);
  res.status(201).json(contrato);
});

router.get('/', (req, res) => {
  const { status, tipo } = req.query;
  let lista = [...dados.contratos];
  if (status) lista = lista.filter(c => c.status === status);
  if (tipo) lista = lista.filter(c => c.tipo === tipo);
  res.json(lista);
});

router.get('/resumo', (req, res) => {
  const total = dados.contratos.length;
  const rascunhos = dados.contratos.filter(c => c.status === 'rascunho').length;
  const assinados = dados.contratos.filter(c => c.status === 'assinado').length;
  const concluidos = dados.contratos.filter(c => c.status === 'concluido').length;
  res.json({ total, rascunhos, assinados, concluidos });
});

router.get('/:id', (req, res) => {
  const c = dados.contratos.find(c => c.id === parseInt(req.params.id));
  if (!c) return res.status(404).json({ erro: 'Contrato não encontrado' });
  res.json(c);
});

router.put('/:id', (req, res) => {
  const idx = dados.contratos.findIndex(c => c.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ erro: 'Contrato não encontrado' });
  dados.contratos[idx] = { ...dados.contratos[idx], ...req.body };
  res.json(dados.contratos[idx]);
});

router.post('/:id/assinar', (req, res) => {
  const c = dados.contratos.find(c => c.id === parseInt(req.params.id));
  if (!c) return res.status(404).json({ erro: 'Contrato não encontrado' });
  c.status = 'assinado';
  c.dataAssinatura = new Date().toISOString().split('T')[0];
  res.json(c);
});

module.exports = router;
