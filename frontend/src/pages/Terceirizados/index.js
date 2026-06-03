import React, { useState, useEffect, useCallback } from 'react';
import { KpiCard, SkeletonTable, toast, formatCurrency, ModalForm, ConfirmDialog, Avatar } from '../../components/UI';
import api from '../../services/api';

const STATUS_SERVICO = [
  { value: 'contratado', label: 'Contratado' },
  { value: 'em_andamento', label: 'Em Andamento' },
  { value: 'concluido', label: 'Concluído' },
  { value: 'faturado', label: 'Faturado' },
];

const emptyTerceirizado = {
  nome: '', servico: '', contato: '', telefone: '', email: '',
  cnpj: '', endereco: '', status: 'ativo',
};

const emptyServico = {
  idTerceirizado: '', descricao: '', dataInicio: '', dataFim: '',
  valor: 0, status: 'contratado',
};

function Terceirizados() {
  const [terceirizados, setTerceirizados] = useState([]);
  const [servicos, setServicos] = useState([]);
  const [resumo, setResumo] = useState(null);
  const [search, setSearch] = useState('');
  const [servicosFilter, setServicosFilter] = useState(null);

  const [tercModalOpen, setTercModalOpen] = useState(false);
  const [editingTerc, setEditingTerc] = useState(null);
  const [tercForm, setTercForm] = useState(emptyTerceirizado);
  const [savingTerc, setSavingTerc] = useState(false);

  const [servModalOpen, setServModalOpen] = useState(false);
  const [editingServ, setEditingServ] = useState(null);
  const [servForm, setServForm] = useState(emptyServico);
  const [savingServ, setSavingServ] = useState(false);

  const [confirmDelete, setConfirmDelete] = useState(null);

  const loadData = useCallback(() => {
    Promise.all([
      api.get('/terceirizados'),
      api.get('/terceirizados/servicos/todos'),
      api.get('/terceirizados/resumo'),
    ]).then(([terc, serv, res]) => {
      setTerceirizados(terc);
      setServicos(serv);
      setResumo(res);
    }).catch(() => toast('Erro ao carregar dados', 'error'));
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const statusServico = (status) => {
    const map = {
      contratado: 'badge-pendente', em_andamento: 'badge-negociacao',
      concluido: 'badge-fechado', faturado: 'badge-proposta',
    };
    const label = { contratado: 'Contratado', em_andamento: 'Em Andamento',
      concluido: 'Concluído', faturado: 'Faturado' };
    return <span className={`badge ${map[status] || 'badge-pendente'}`}>{label[status] || status}</span>;
  };

  const tercFiltrados = terceirizados.filter(t => {
    if (!search) return true;
    const q = search.toLowerCase();
    return t.nome.toLowerCase().includes(q);
  });

  const servicosFiltrados = servicosFilter
    ? servicos.filter(s => s.idTerceirizado === servicosFilter || s.terceirizado?.id === servicosFilter)
    : servicos;

  const openNewTerc = () => {
    setEditingTerc(null);
    setTercForm(emptyTerceirizado);
    setTercModalOpen(true);
  };

  const openEditTerc = (t) => {
    setEditingTerc(t);
    setTercForm({ ...t });
    setTercModalOpen(true);
  };

  const handleSaveTerc = async (e) => {
    e.preventDefault();
    setSavingTerc(true);
    try {
      if (editingTerc) {
        await api.put(`/terceirizados/${editingTerc.id}`, tercForm);
        toast('Empresa atualizada!', 'success');
      } else {
        await api.post('/terceirizados', tercForm);
        toast('Empresa cadastrada!', 'success');
      }
      setTercModalOpen(false);
      loadData();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setSavingTerc(false);
    }
  };

  const openNewServ = () => {
    setEditingServ(null);
    setServForm(emptyServico);
    setServModalOpen(true);
  };

  const openEditServ = (s) => {
    setEditingServ(s);
    setServForm({ ...s, idTerceirizado: s.idTerceirizado || s.terceirizado?.id || '' });
    setServModalOpen(true);
  };

  const handleSaveServ = async (e) => {
    e.preventDefault();
    setSavingServ(true);
    try {
      if (editingServ) {
        await api.put(`/terceirizados/servicos/${editingServ.id}`, servForm);
        toast('Serviço atualizado!', 'success');
      } else {
        await api.post('/terceirizados/servicos', servForm);
        toast('Serviço cadastrado!', 'success');
      }
      setServModalOpen(false);
      loadData();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setSavingServ(false);
    }
  };

  const handleDeleteServ = async (s) => {
    try {
      await api.del(`/terceirizados/servicos/${s.id}`);
      toast('Serviço removido!', 'warning');
      setConfirmDelete(null);
      loadData();
    } catch (err) {
      toast(err.message, 'error');
    }
  };

  const updateTercForm = (field, value) => setTercForm(prev => ({ ...prev, [field]: value }));
  const updateServForm = (field, value) => setServForm(prev => ({ ...prev, [field]: value }));

  if (!resumo) return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Empresas Terceirizadas</h1>
        <p className="page-subtitle">Fornecedores e prestadores de serviço</p>
      </div>
      <SkeletonTable rows={5} />
    </div>
  );

  return (
    <div>
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1 className="page-title">Empresas Terceirizadas</h1>
            <p className="page-subtitle">Fornecedores e prestadores de serviço</p>
          </div>
          <div className="flex gap-3">
            <button className="btn btn-primary" onClick={openNewTerc}>+ Nova Empresa</button>
            <button className="btn btn-success" onClick={openNewServ}>+ Novo Serviço</button>
          </div>
        </div>
      </div>

      <div className="kpi-grid">
        <KpiCard icon="🏢" value={resumo.totalAtivos} label="Empresas Ativas" color="blue" />
        <KpiCard icon="⏳" value={resumo.servicosAndamento} label="Em Andamento" color="amber" />
        <KpiCard icon="📋" value={resumo.servicosContratados} label="Contratados" color="purple" />
        <KpiCard icon="💰" value={formatCurrency(resumo.valorTotalContratado)} label="Valor em Aberto" color="red" />
        <KpiCard icon="✅" value={formatCurrency(resumo.valorTotalConcluido)} label="Total Concluído" color="green" />
      </div>

      <div className="card mb-4">
        <div className="card-header">
          <h3 className="card-title">Empresas Parceiras</h3>
          <input className="input-search" placeholder="Buscar por nome..." value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ padding: '6px 12px', borderRadius: 6, border: '1px solid var(--border)',
              background: 'var(--bg-card)', color: 'var(--text-primary)', fontSize: 13, width: 220 }} />
        </div>
        {tercFiltrados.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-secondary)' }}>
            {search ? `Nenhuma empresa encontrada para "${search}"` : 'Nenhuma empresa cadastrada'}
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px', padding: '0 20px 20px' }}>
            {tercFiltrados.map(t => (
              <div key={t.id} className="company-card">
                <div className="flex-between" style={{ marginBottom: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Avatar name={t.nome} size={36} />
                    <h4 style={{ margin: 0, fontSize: '16px' }}>{t.nome}</h4>
                  </div>
                  <span className={`badge ${t.status === 'ativo' ? 'badge-fechado' : 'badge-pendente'}`}>
                    {t.status === 'ativo' ? 'Ativo' : 'Inativo'}
                  </span>
                </div>
                <div style={{ fontSize: '13px', color: '#64748b', lineHeight: 2 }}>
                  <div>📋 {t.servico}</div>
                  <div>👤 {t.contato}</div>
                  <div>📞 {t.telefone} • {t.email}</div>
                  <div>🔖 CNPJ: {t.cnpj}</div>
                  <div>📍 {t.endereco}</div>
                </div>
                <div className="flex gap-2" style={{ marginTop: '14px' }}>
                  <button className="btn btn-secondary btn-sm" style={{ flex: 1 }}
                    onClick={() => setServicosFilter(t.id)}>Ver Serviços</button>
                  <button className="btn btn-primary btn-sm" style={{ flex: 1 }}
                    onClick={() => openEditTerc(t)}>Editar</button>
                </div>
              </div>
            ))}
          </div>
        )}
        {servicosFilter && (
          <div style={{ padding: '0 20px 16px' }}>
            <button className="btn btn-outline btn-sm" onClick={() => setServicosFilter(null)}>
              ← Mostrar todos os serviços
            </button>
          </div>
        )}
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">
            {servicosFilter
              ? `Serviços de ${terceirizados.find(t => t.id === servicosFilter)?.nome || ''}`
              : 'Serviços Contratados'}
          </h3>
        </div>
        {servicosFiltrados.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-secondary)' }}>
            {servicosFilter ? 'Nenhum serviço registrado para esta empresa' : 'Nenhum serviço cadastrado'}
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Empresa</th>
                  <th>Descrição</th>
                  <th>Início</th>
                  <th>Término</th>
                  <th>Valor</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {servicosFiltrados.map(s => (
                  <tr key={s.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Avatar name={s.terceirizado?.nome || '---'} size={28} />
                        <strong>{s.terceirizado?.nome || '---'}</strong>
                      </div>
                    </td>
                    <td>{s.descricao}</td>
                    <td>{s.dataInicio}</td>
                    <td>{s.dataFim}</td>
                    <td><strong>{formatCurrency(s.valor)}</strong></td>
                    <td>{statusServico(s.status)}</td>
                    <td>
                      <div className="flex gap-2">
                        <button className="btn btn-primary btn-sm" onClick={() => openEditServ(s)}>Editar</button>
                        <button className="btn btn-danger btn-sm" onClick={() => setConfirmDelete(s)}>Remover</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ModalForm
        open={tercModalOpen}
        title={editingTerc ? `Editar: ${editingTerc.nome}` : 'Nova Empresa'}
        onClose={() => setTercModalOpen(false)}
        onSubmit={handleSaveTerc}
        loading={savingTerc}
      >
        <div className="grid-2" style={{ gap: 12, marginBottom: 16 }}>
          <div className="form-group">
            <label className="form-label">Nome *</label>
            <input className="form-input" value={tercForm.nome} onChange={e => updateTercForm('nome', e.target.value)} required placeholder="Razão social" />
          </div>
          <div className="form-group">
            <label className="form-label">CNPJ *</label>
            <input className="form-input" value={tercForm.cnpj} onChange={e => updateTercForm('cnpj', e.target.value)} required placeholder="00.000.000/0001-00" />
          </div>
          <div className="form-group">
            <label className="form-label">Serviço principal</label>
            <input className="form-input" value={tercForm.servico} onChange={e => updateTercForm('servico', e.target.value)} placeholder="Ex: Limpeza, Segurança" />
          </div>
          <div className="form-group">
            <label className="form-label">Contato</label>
            <input className="form-input" value={tercForm.contato} onChange={e => updateTercForm('contato', e.target.value)} placeholder="Nome do responsável" />
          </div>
          <div className="form-group">
            <label className="form-label">Telefone</label>
            <input className="form-input" value={tercForm.telefone} onChange={e => updateTercForm('telefone', e.target.value)} placeholder="(11) 99999-9999" />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-input" type="email" value={tercForm.email} onChange={e => updateTercForm('email', e.target.value)} placeholder="contato@empresa.com" />
          </div>
          <div className="form-group" style={{ gridColumn: '1 / -1' }}>
            <label className="form-label">Endereço</label>
            <input className="form-input" value={tercForm.endereco} onChange={e => updateTercForm('endereco', e.target.value)} placeholder="Rua, número, bairro, cidade/UF" />
          </div>
          <div className="form-group">
            <label className="form-label">Status</label>
            <select className="form-input" value={tercForm.status} onChange={e => updateTercForm('status', e.target.value)}>
              <option value="ativo">Ativo</option>
              <option value="inativo">Inativo</option>
            </select>
          </div>
        </div>
      </ModalForm>

      <ModalForm
        open={servModalOpen}
        title={editingServ ? 'Editar Serviço' : 'Novo Serviço'}
        onClose={() => setServModalOpen(false)}
        onSubmit={handleSaveServ}
        loading={savingServ}
      >
        <div className="grid-2" style={{ gap: 12, marginBottom: 16 }}>
          <div className="form-group" style={{ gridColumn: '1 / -1' }}>
            <label className="form-label">Empresa *</label>
            <select className="form-input" value={servForm.idTerceirizado} onChange={e => updateServForm('idTerceirizado', e.target.value)} required>
              <option value="">Selecione...</option>
              {terceirizados.filter(t => t.status === 'ativo').map(t => (
                <option key={t.id} value={t.id}>{t.nome}</option>
              ))}
            </select>
          </div>
          <div className="form-group" style={{ gridColumn: '1 / -1' }}>
            <label className="form-label">Descrição *</label>
            <input className="form-input" value={servForm.descricao} onChange={e => updateServForm('descricao', e.target.value)} required placeholder="Ex: Manutenção predial mensal" />
          </div>
          <div className="form-group">
            <label className="form-label">Data de início *</label>
            <input className="form-input" type="date" value={servForm.dataInicio} onChange={e => updateServForm('dataInicio', e.target.value)} required />
          </div>
          <div className="form-group">
            <label className="form-label">Data de término</label>
            <input className="form-input" type="date" value={servForm.dataFim} onChange={e => updateServForm('dataFim', e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Valor (R$) *</label>
            <input className="form-input" type="number" value={servForm.valor} onChange={e => updateServForm('valor', parseFloat(e.target.value) || 0)} required min={0} step={0.01} />
          </div>
          <div className="form-group">
            <label className="form-label">Status</label>
            <select className="form-input" value={servForm.status} onChange={e => updateServForm('status', e.target.value)}>
              {STATUS_SERVICO.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </div>
        </div>
      </ModalForm>

      <ConfirmDialog
        open={!!confirmDelete}
        title="Remover Serviço"
        message={`Tem certeza que deseja remover o serviço "${confirmDelete?.descricao}"?`}
        onConfirm={() => handleDeleteServ(confirmDelete)}
        onCancel={() => setConfirmDelete(null)}
      />
    </div>
  );
}

export default Terceirizados;
