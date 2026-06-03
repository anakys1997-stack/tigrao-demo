const express = require('express');
const router = express.Router();
const dados = require('../data/mockData');

router.get('/', (req, res) => {
  const { empreendimentoId, status, categoria } = req.query;
  let lista = [...dados.servicosObra];

  if (empreendimentoId) lista = lista.filter(s => s.empreendimentoId === parseInt(empreendimentoId));
  if (status) lista = lista.filter(s => s.status === status);
  if (categoria) lista = lista.filter(s => s.categoria === categoria);

  const comInfo = lista.map(s => {
    const emp = dados.empreendimentos.find(e => e.id === s.empreendimentoId);
    const resp = dados.funcionarios.find(f => f.id === s.responsavelId);
    const trabalhadores = dados.pontosFuncionarios
      .filter(p => p.servicoObraId === s.id)
      .map(p => {
        const func = dados.funcionarios.find(f => f.id === p.funcionarioId);
        return { ...p, funcionario: func || null };
      });
    const funcionariosUnicos = [...new Set(trabalhadores.map(t => t.funcionarioId))].map(id => {
      const func = dados.funcionarios.find(f => f.id === id);
      const dias = trabalhadores.filter(t => t.funcionarioId === id);
      return { funcionario: func, dias };
    });
    return { ...s, empreendimento: emp || null, responsavel: resp || null, trabalhadores: funcionariosUnicos };
  });

  res.json(comInfo);
});

router.get('/resumo', (req, res) => {
  const total = dados.servicosObra.length;
  const emAndamento = dados.servicosObra.filter(s => s.status === 'em_andamento').length;
  const concluidos = dados.servicosObra.filter(s => s.status === 'concluido').length;
  const contratados = dados.servicosObra.filter(s => s.status === 'contratado').length;

  const categorias = {};
  dados.servicosObra.forEach(s => {
    categorias[s.categoria] = (categorias[s.categoria] || 0) + 1;
  });

  res.json({ total, emAndamento, concluidos, contratados, categorias });
});

router.get('/:id', (req, res) => {
  const servico = dados.servicosObra.find(s => s.id === parseInt(req.params.id));
  if (!servico) return res.status(404).json({ erro: 'Serviço não encontrado' });
  res.json(servico);
});

router.post('/', (req, res) => {
  const novo = {
    id: dados.servicosObra.length + 1,
    ...req.body,
    status: 'contratado',
    dataFim: null,
  };
  dados.servicosObra.push(novo);
  res.status(201).json(novo);
});

router.put('/:id', (req, res) => {
  const idx = dados.servicosObra.findIndex(s => s.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ erro: 'Serviço não encontrado' });
  dados.servicosObra[idx] = { ...dados.servicosObra[idx], ...req.body };
  res.json(dados.servicosObra[idx]);
});

router.delete('/:id', (req, res) => {
  const idx = dados.servicosObra.findIndex(s => s.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ erro: 'Serviço não encontrado' });
  dados.servicosObra.splice(idx, 1);
  res.json({ mensagem: 'Serviço removido' });
});

module.exports = router;
