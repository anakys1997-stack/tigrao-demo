import React, { useState, useEffect, useCallback } from 'react';
import api from '../../services/api';
import { toast, SkeletonTable, ModalForm, formatCurrency } from '../../components/UI';

function CRM() {
  const [leads, setLeads] = useState([]);
  const [filtro, setFiltro] = useState('todos');
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState(null);
  const [viewOnly, setViewOnly] = useState(false);
  const [formData, setFormData] = useState({ nome: '', telefone: '', email: '', interesse: '', orcamento: '', origem: '', status: 'lead' });
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.get('/crm/leads');
      setLeads(data);
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const colunas = [
    { status: 'lead', titulo: 'Leads', cor: '#3b82f6' },
    { status: 'contato', titulo: 'Contato', cor: '#8b5cf6' },
    { status: 'proposta', titulo: 'Proposta', cor: '#f59e0b' },
    { status: 'negociacao', titulo: 'Negociação', cor: '#22c55e' },
    { status: 'fechado', titulo: 'Fechado', cor: '#10b981' },
  ];

  const leadsFiltrados = leads
    .filter(l => filtro === 'todos' || l.status === filtro)
    .filter(l => !search || l.nome.toLowerCase().includes(search.toLowerCase()));

  const openNew = () => {
    setEditingLead(null);
    setViewOnly(false);
    setFormData({ nome: '', telefone: '', email: '', interesse: '', orcamento: '', origem: '', status: 'lead' });
    setModalOpen(true);
  };

  const openView = (lead) => {
    setEditingLead(lead);
    setViewOnly(true);
    setFormData(lead);
    setModalOpen(true);
  };

  const openEdit = (lead) => {
    setEditingLead(lead);
    setViewOnly(false);
    setFormData({ ...lead });
    setModalOpen(true);
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingLead && editingLead.id) {
        await api.put(`/crm/leads/${editingLead.id}`, formData);
        toast('Lead atualizado com sucesso!', 'success');
      } else {
        await api.post('/crm/leads', formData);
        toast('Lead criado com sucesso!', 'success');
      }
      setModalOpen(false);
      loadData();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const inputStyle = viewOnly
    ? { background: 'var(--bg-secondary)', cursor: 'not-allowed', opacity: 0.7 }
    : {};

  if (loading) return <SkeletonTable rows={6} />;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">CRM Imobiliário</h1>
        <p className="page-subtitle">Gerencie seus leads e pipeline de vendas</p>
      </div>

      {/* Filtros */}
      <div className="card mb-4">
        <div className="flex gap-4">
          <button
            className={`btn ${filtro === 'todos' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFiltro('todos')}
          >
            Todos ({leads.length})
          </button>
          {colunas.map(col => (
            <button
              key={col.status}
              className={`btn ${filtro === col.status ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setFiltro(col.status)}
            >
              {col.titulo} ({leads.filter(l => l.status === col.status).length})
            </button>
          ))}
        </div>
      </div>

      {/* Pipeline Kanban */}
      <div className="pipeline">
        {colunas.map(col => (
          <div key={col.status} className="pipeline-column">
            <div className="pipeline-header" style={{ backgroundColor: col.cor + '20', color: col.cor }}>
              {col.titulo}
              <span style={{ float: 'right' }}>
                {leads.filter(l => l.status === col.status).length}
              </span>
            </div>
            <div className="pipeline-body">
              {leads
                .filter(l => l.status === col.status)
                .map(lead => (
                  <div key={lead.id} className="pipeline-card">
                    <div className="pipeline-card-name">{lead.nome}</div>
                    <div className="pipeline-card-info">
                      <div>📞 {lead.telefone}</div>
                      <div>💰 {formatCurrency(lead.orcamento)}</div>
                      <div>🏠 {lead.interesse}</div>
                      <div style={{ marginTop: '4px' }}>
                        <span className={`badge badge-${lead.status}`}>
                          {lead.origem}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      {/* Tabela de Leads */}
      <div className="card mt-4">
        <div className="card-header">
          <h3 className="card-title">Lista de Leads</h3>
          <div className="flex gap-4" style={{ alignItems: 'center' }}>
            <input
              type="text"
              className="form-input"
              placeholder="Buscar por nome..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ width: 220, padding: '6px 12px', borderRadius: 6, border: '1px solid var(--border-color)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
            />
            <button className="btn btn-primary" onClick={openNew}>+ Novo Lead</button>
          </div>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Telefone</th>
                <th>Email</th>
                <th>Interesse</th>
                <th>Orçamento</th>
                <th>Origem</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {leadsFiltrados.length === 0 && (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: 40, color: 'var(--text-secondary)' }}>
                    {search ? 'Nenhum lead encontrado para esta busca.' : 'Nenhum lead cadastrado.'}
                  </td>
                </tr>
              )}
              {leadsFiltrados.map(lead => (
                <tr key={lead.id}>
                  <td><strong>{lead.nome}</strong></td>
                  <td>{lead.telefone}</td>
                  <td>{lead.email}</td>
                  <td>{lead.interesse}</td>
                  <td>{formatCurrency(lead.orcamento)}</td>
                  <td>{lead.origem}</td>
                  <td>
                    <span className={`badge badge-${lead.status}`}>
                      {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-secondary" style={{ marginRight: 4 }} onClick={() => openView(lead)}>Ver</button>
                    <button className="btn btn-primary" onClick={() => openEdit(lead)}>Editar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal de Lead */}
      <ModalForm
        open={modalOpen}
        title={viewOnly ? 'Detalhes do Lead' : editingLead?.id ? 'Editar Lead' : 'Novo Lead'}
        onClose={() => setModalOpen(false)}
        onSubmit={viewOnly ? () => setModalOpen(false) : handleSubmit}
        submitLabel={viewOnly ? 'Fechar' : editingLead?.id ? 'Atualizar' : 'Salvar'}
        loading={saving}
      >
        <div className="form-group">
          <label className="form-label">Nome</label>
          <input className="form-input" name="nome" value={formData.nome} onChange={handleChange} required={!viewOnly} disabled={viewOnly} style={inputStyle} />
        </div>
        <div className="form-group">
          <label className="form-label">Telefone</label>
          <input className="form-input" name="telefone" value={formData.telefone} onChange={handleChange} required={!viewOnly} disabled={viewOnly} style={inputStyle} />
        </div>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input className="form-input" type="email" name="email" value={formData.email} onChange={handleChange} required={!viewOnly} disabled={viewOnly} style={inputStyle} />
        </div>
        <div className="form-group">
          <label className="form-label">Interesse</label>
          <input className="form-input" name="interesse" value={formData.interesse} onChange={handleChange} disabled={viewOnly} style={inputStyle} />
        </div>
        <div className="form-group">
          <label className="form-label">Orçamento</label>
          <input className="form-input" type="number" name="orcamento" value={formData.orcamento} onChange={handleChange} disabled={viewOnly} style={inputStyle} />
        </div>
        <div className="form-group">
          <label className="form-label">Origem</label>
          <select className="form-input" name="origem" value={formData.origem} onChange={handleChange} disabled={viewOnly} style={inputStyle}>
            <option value="">Selecione</option>
            <option value="Site">Site</option>
            <option value="Indicação">Indicação</option>
            <option value="WhatsApp">WhatsApp</option>
            <option value="Instagram">Instagram</option>
            <option value="Facebook">Facebook</option>
            <option value="OLX">OLX</option>
            <option value="Outro">Outro</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Status</label>
          <select className="form-input" name="status" value={formData.status} onChange={handleChange} disabled={viewOnly} style={inputStyle}>
            <option value="lead">Lead</option>
            <option value="contato">Contato</option>
            <option value="proposta">Proposta</option>
            <option value="negociacao">Negociação</option>
            <option value="fechado">Fechado</option>
          </select>
        </div>
      </ModalForm>
    </div>
  );
}

export default CRM;
