import React, { useState, useEffect, useCallback } from 'react';
import api from '../../services/api';
import { toast, Loading, KpiCard, ModalForm, ConfirmDialog } from '../../components/UI';

function Documentos() {
  const [resumo, setResumo] = useState(null);
  const [leads, setLeads] = useState([]);
  const [selectedLead, setSelectedLead] = useState(null);
  const [documentos, setDocumentos] = useState([]);
  const [tipos, setTipos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingDocs, setLoadingDocs] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({ lead_id: '', tipo_documento: '', observacao: '' });

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [removeTarget, setRemoveTarget] = useState(null);

  const loadResumo = useCallback(async () => {
    try {
      const data = await api.get('/documentos/resumo');
      setResumo(data);
    } catch (err) {
      toast(err.message, 'error');
    }
  }, []);

  const loadLeads = useCallback(async () => {
    try {
      const data = await api.get('/crm/leads');
      setLeads(data);
    } catch (err) {
      toast(err.message, 'error');
    }
  }, []);

  const loadTipos = useCallback(async () => {
    try {
      const data = await api.get('/documentos/tipos');
      setTipos(data);
    } catch (err) {
      toast(err.message, 'error');
    }
  }, []);

  const loadDocumentos = useCallback(async (leadId) => {
    setLoadingDocs(true);
    try {
      const data = await api.get(`/documentos?lead_id=${leadId}`);
      setDocumentos(data);
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setLoadingDocs(false);
    }
  }, []);

  useEffect(() => {
    Promise.all([loadResumo(), loadLeads(), loadTipos()]).finally(() => setLoading(false));
  }, [loadResumo, loadLeads, loadTipos]);

  useEffect(() => {
    if (selectedLead) {
      loadDocumentos(selectedLead.id);
    } else {
      setDocumentos([]);
    }
  }, [selectedLead, loadDocumentos]);

  const selectLead = (lead) => {
    setSelectedLead(lead);
  };

  const handleMarcarRecebido = async (doc) => {
    try {
      await api.put(`/documentos/${doc.id}`, { status: 'aprovado' });
      toast('Documento registrado como recebido!', 'success');
      loadDocumentos(selectedLead.id);
      loadResumo();
    } catch (err) {
      toast(err.message, 'error');
    }
  };

  const handleRemover = async (doc) => {
    try {
      await api.del(`/documentos/${doc.id}`);
      toast('Documento removido!', 'success');
      setConfirmOpen(false);
      setRemoveTarget(null);
      loadDocumentos(selectedLead.id);
      loadResumo();
    } catch (err) {
      toast(err.message, 'error');
    }
  };

  const openSolicitar = () => {
    if (!selectedLead) {
      toast('Selecione um cliente primeiro.', 'warning');
      return;
    }
    setFormData({ lead_id: selectedLead.id, tipo_documento: '', observacao: '' });
    setModalOpen(true);
  };

  const handleSolicitarSubmit = async (e) => {
    e.preventDefault();
    if (!formData.tipo_documento) {
      toast('Selecione o tipo de documento.', 'warning');
      return;
    }
    setSaving(true);
    try {
      await api.post('/documentos', formData);
      toast('Documento solicitado com sucesso!', 'success');
      setModalOpen(false);
      loadDocumentos(selectedLead.id);
      loadResumo();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loading />;

  const totalDocs = documentos.length;
  const completedDocs = documentos.filter(d => d.status === 'aprovado').length;
  const progressPct = totalDocs > 0 ? Math.round((completedDocs / totalDocs) * 100) : 0;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">
          <span role="img" aria-label="tigrao">🐯</span> Tigrão Pro
          <span style={{ fontSize: 14, fontWeight: 400, color: 'var(--text-secondary)', marginLeft: 12 }}>
            Documentação de Clientes
          </span>
        </h1>
        <p className="page-subtitle">Controle de documentos obrigatórios para compra e venda</p>
      </div>

      {resumo && (
        <div className="kpi-grid">
          <KpiCard icon="📄" value={resumo.total} label="Total Documentos" color="blue" />
          <KpiCard icon="⏳" value={resumo.pendentes} label="Pendentes" color="yellow" />
          <KpiCard icon="✅" value={resumo.aprovados} label="Aprovados" color="green" />
          <KpiCard icon="🏆" value={resumo.clientes_completos} label="Clientes Completos" color="purple" />
        </div>
      )}

      <div className="two-column-layout" style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 24, marginTop: 24 }}>

        <div className="card" style={{ maxHeight: 'calc(100vh - 300px)', display: 'flex', flexDirection: 'column' }}>
          <div className="card-header" style={{ borderBottom: '1px solid var(--border-color)' }}>
            <h3 className="card-title">Clientes</h3>
            <span className="badge" style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)', fontSize: 12 }}>
              {leads.length}
            </span>
          </div>
          <div style={{ overflowY: 'auto', flex: 1 }}>
            {leads.map(lead => (
              <div
                key={lead.id}
                onClick={() => selectLead(lead)}
                style={{
                  cursor: 'pointer',
                  padding: '12px 16px',
                  borderBottom: '1px solid var(--border-color)',
                  background: selectedLead?.id === lead.id ? 'var(--color-primary-light, #eef2ff)' : 'transparent',
                  borderLeft: selectedLead?.id === lead.id ? '3px solid var(--color-primary, #6366f1)' : '3px solid transparent',
                  transition: 'all 0.15s ease',
                }}
                onMouseEnter={e => { if (selectedLead?.id !== lead.id) e.currentTarget.style.background = 'var(--bg-secondary)'; }}
                onMouseLeave={e => { if (selectedLead?.id !== lead.id) e.currentTarget.style.background = 'transparent'; }}
              >
                <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-primary)' }}>{lead.nome}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                  {lead.email || 'Sem email'}
                </div>
                <div style={{ marginTop: 4 }}>
                  <span className={`badge badge-${lead.status}`} style={{ fontSize: 11 }}>
                    {lead.status}
                  </span>
                </div>
              </div>
            ))}
            {leads.length === 0 && (
              <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-secondary)', fontSize: 14 }}>
                Nenhum cliente encontrado.
              </div>
            )}
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)' }}>
            <h3 className="card-title" style={{ margin: 0 }}>
              {selectedLead ? `Documentos: ${selectedLead.nome}` : 'Selecione um cliente'}
            </h3>
            <button className="btn btn-primary" onClick={openSolicitar} disabled={!selectedLead}>
              + Solicitar Documento
            </button>
          </div>

          {!selectedLead && (
            <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-secondary)' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>👈</div>
              <p>Selecione um cliente na lista ao lado para visualizar os documentos.</p>
            </div>
          )}

          {selectedLead && (
            <>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 8 }}>
                  <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                    Checklist de Documentos
                  </span>
                  <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                    {completedDocs}/{totalDocs}
                    <span style={{ fontWeight: 400, color: 'var(--text-secondary)', marginLeft: 4 }}>
                      ({progressPct}%)
                    </span>
                  </span>
                </div>
                <div style={{
                  height: 8,
                  background: 'var(--border-color)',
                  borderRadius: 4,
                  overflow: 'hidden',
                  position: 'relative',
                }}>
                  <div style={{
                    width: `${progressPct}%`,
                    height: '100%',
                    background: progressPct === 100
                      ? 'linear-gradient(90deg, #10b981, #34d399)'
                      : progressPct > 50
                        ? 'linear-gradient(90deg, #6366f1, #818cf8)'
                        : 'linear-gradient(90deg, #f59e0b, #fbbf24)',
                    borderRadius: 4,
                    transition: 'width 0.4s ease',
                  }} />
                </div>
              </div>

              <div className="table-container" style={{ flex: 1 }}>
                <table>
                  <thead>
                    <tr>
                      <th>Tipo Documento</th>
                      <th>Nome</th>
                      <th>Status</th>
                      <th>Data Entrega</th>
                      <th>Observação</th>
                      <th style={{ width: 200 }}>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loadingDocs && (
                      <tr>
                        <td colSpan={6} style={{ textAlign: 'center', padding: 40 }}>
                          <Loading text="Carregando documentos..." />
                        </td>
                      </tr>
                    )}
                    {!loadingDocs && documentos.length === 0 && (
                      <tr>
                        <td colSpan={6} style={{ textAlign: 'center', padding: 40, color: 'var(--text-secondary)' }}>
                          Nenhum documento solicitado para este cliente.
                        </td>
                      </tr>
                    )}
                    {!loadingDocs && documentos.map(doc => (
                      <tr key={doc.id}>
                        <td style={{ fontWeight: 600 }}>{doc.tipo_documento}</td>
                        <td>{doc.nome || '-'}</td>
                        <td>
                          <span
                            className={`badge ${doc.status === 'aprovado' ? 'badge-aprovado' : 'badge-pendente'}`}
                            style={{
                              background: doc.status === 'aprovado' ? '#d1fae5' : '#fef3c7',
                              color: doc.status === 'aprovado' ? '#065f46' : '#92400e',
                              borderRadius: 12,
                              padding: '2px 12px',
                              fontWeight: 600,
                              fontSize: 12,
                            }}
                          >
                            {doc.status === 'aprovado' ? '✅ Aprovado' : '⏳ Pendente'}
                          </span>
                        </td>
                        <td>{doc.data_entrega || '-'}</td>
                        <td style={{ maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {doc.observacao || '-'}
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: 6 }}>
                            {doc.status !== 'aprovado' && (
                              <button
                                className="btn btn-success"
                                style={{ padding: '4px 12px', fontSize: 12, whiteSpace: 'nowrap' }}
                                onClick={() => handleMarcarRecebido(doc)}
                                title="Marcar como Recebido"
                              >
                                📥 Recebido
                              </button>
                            )}
                            <button
                              className="btn btn-danger"
                              style={{ padding: '4px 12px', fontSize: 12 }}
                              onClick={() => { setRemoveTarget(doc); setConfirmOpen(true); }}
                              title="Remover documento"
                            >
                              🗑️ Remover
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>

      <ModalForm
        open={modalOpen}
        title="Solicitar Documento"
        onClose={() => setModalOpen(false)}
        onSubmit={handleSolicitarSubmit}
        submitLabel="Solicitar"
        loading={saving}
      >
        <div className="form-group">
          <label className="form-label">Tipo de Documento</label>
          <select
            className="form-input"
            value={formData.tipo_documento}
            onChange={e => setFormData(p => ({ ...p, tipo_documento: e.target.value }))}
            required
          >
            <option value="">Selecione...</option>
            {tipos.map(tipo => (
              <option key={tipo} value={tipo}>{tipo}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Observação (opcional)</label>
          <textarea
            className="form-input"
            value={formData.observacao}
            onChange={e => setFormData(p => ({ ...p, observacao: e.target.value }))}
            rows={3}
            placeholder="Ex.: Documento original ou cópia autenticada"
          />
        </div>
        <div className="form-group" style={{ background: 'var(--bg-secondary)', padding: 12, borderRadius: 8, fontSize: 13, color: 'var(--text-secondary)' }}>
          📌 O documento será solicitado para <strong>{selectedLead?.nome}</strong>.
        </div>
      </ModalForm>

      <ConfirmDialog
        open={confirmOpen}
        title="Remover Documento"
        message={`Tem certeza que deseja remover o documento "${removeTarget?.tipo_documento}" de ${selectedLead?.nome}? Esta ação não pode ser desfeita.`}
        onConfirm={() => handleRemover(removeTarget)}
        onCancel={() => { setConfirmOpen(false); setRemoveTarget(null); }}
      />
    </div>
  );
}

export default Documentos;
