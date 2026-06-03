const express = require('express');
const router = express.Router();
const dados = require('../data/mockData');

router.get('/', (req, res) => {
  const { tipo } = req.query;
  let markers = [];

  const imoveisComCoord = dados.imoveis
    .filter(i => i.lat && i.lng)
    .map(i => ({
      id: `imovel-${i.id}`, tipo: 'imovel', subtipo: i.tipo,
      nome: i.nome, lat: i.lat, lng: i.lng,
      status: i.status, valor: i.valor, area: i.area,
      endereco: i.endereco, empreendimento: i.empreendimento,
    }));

  const terrenosComCoord = dados.terrenos
    .filter(t => t.lat && t.lng)
    .map(t => ({
      id: `terreno-${t.id}`, tipo: 'terreno', subtipo: 'Lote',
      nome: `Lote ${t.lote} - Quadra ${t.quadra}`, lat: t.lat, lng: t.lng,
      status: t.status, valor: t.valor, area: t.area,
      empreendimentoId: t.empreendimentoId, comprador: t.comprador || null,
      obraInicio: t.obraInicio || null, dataVenda: t.dataVenda || null,
    }));

  const empreendimentosComCoord = dados.empreendimentos
    .filter(e => e.lat && e.lng)
    .map(e => ({
      id: `empreendimento-${e.id}`, tipo: 'empreendimento', subtipo: 'Empreendimento',
      nome: e.nome, lat: e.lat, lng: e.lng,
      totalLotes: e.totalLotes, vendidos: e.vendidos, valorMedio: e.valorMedio,
      endereco: e.endereco, localizacao: e.localizacao,
    }));

  const servicos = dados.servicosObra.filter(s => s.status === 'em_andamento' || s.status === 'contratado');

  markers = [...imoveisComCoord, ...terrenosComCoord, ...empreendimentosComCoord];

  if (tipo) markers = markers.filter(m => m.tipo === tipo);

  res.json({
    centro: { lat: -19.7273, lng: -50.1935 },
    zoom: 14,
    markers,
    servicosAtivos: servicos,
  });
});

router.get('/servicos/:empreendimentoId', (req, res) => {
  const eid = parseInt(req.params.empreendimentoId);
  const servicos = dados.servicosObra.filter(s => s.empreendimentoId === eid);
  const empreendimento = dados.empreendimentos.find(e => e.id === eid);
  res.json({ empreendimento: empreendimento || null, servicos });
});

router.get('/pontos/:funcionarioId', (req, res) => {
  const fid = parseInt(req.params.funcionarioId);
  const pontos = dados.pontosFuncionarios.filter(p => p.funcionarioId === fid);
  const funcionario = dados.funcionarios.find(f => f.id === fid);
  res.json({ funcionario: funcionario || null, pontos });
});

module.exports = router;
