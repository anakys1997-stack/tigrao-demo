import React, { useState, useEffect, useCallback } from 'react';
import api from '../../services/api';
import { toast, formatCurrency, Loading, KpiCard, TabBar, ModalForm } from '../../components/UI';

function Fiscal() {
  const [resumo, setResumo] = useState(null);
  const [nfsList, setNfsList] = useState([]);
  const [guias, setGuias] = useState([]);
  const [dimob, setDimob] = useState(null);
  const [leads, setLeads] = useState([]);
  const [activeTab, setActiveTab] = useState('nfs-e');
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({ leadId: '', valor: '', descricao: '' });

  const loadResumo = useCallback(async () => {
    try {
      const data = await api.get('/fiscal/resumo');
      setResumo(data);
    } catch (err) {
      toast(err.message, 'error');
    }
  }, []);

  const loadNfs = useCallback(async () => {
    try {
      const data = await api.get('/fiscal/nfs-e');
      setNfsList(Array.isArray(data) ? data : []);
    } catch (err) {
      toast(err.message, 'error');
    }
  }, []);

  const loadGuias = useCallback(async () => {
    try {
      const data = await api.get('/fiscal/guias');
      setGuias(Array.isArray(data) ? data : []);
    } catch (err) {
      toast(err.message, 'error');
    }
  }, []);

  const loadDimob = useCallback(async () => {
    try {
      const data = await api.get('/fiscal/dimob');
      setDimob(data);
    } catch (err) {
      toast(err.message, 'error');
    }
  }, []);

  const loadLeads = useCallback(async () => {
    try {
      const data = await api.get('/crm/leads');
      setLeads(Array.isArray(data) ? data : []);
    } catch (err) {
      toast(err.message, 'error');
    }
  }, []);

  useEffect(() => {
    loadResumo();
    loadNfs();
    loadGuias();
    loadDimob();
    loadLeads();
  }, [loadResumo, loadNfs, loadGuias, loadDimob, loadLeads]);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleEmitir = async (e) => {
    e.preventDefault();
    if (!formData.leadId || !formData.valor) {
      toast('Selecione um lead e informe o valor.', 'warning');
      return;
    }
    setSaving(true);
    try {
      await api.post('/fiscal/nfs-e/emitir', {
        leadId: Number(formData.leadId),
        valor: parseFloat(formData.valor),
        descricao: formData.descricao,
      });
      toast('NFS-e emitida com sucesso!', 'success');
      setModalOpen(false);
      setFormData({ leadId: '', valor: '', descricao: '' });
      loadNfs();
      loadResumo();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { key: 'nfs-e', label: 'NFS-e' },
    { key: 'guias', label: 'Guias de Imposto' },
    { key: 'dimob', label: 'DIMOB' },
  ];

  const statusBadge = (status) => {
    const map = {
      autorizada: 'badge-success',
      cancelada: 'badge-danger',
      pendente: 'badge-pendente',
      pago: 'badge-success',
    };
    return `badge ${map[status?.toLowerCase()] || 'badge-pendente'}`;
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <span style={{ marginRight: 8 }}>🐯</span>Tigrão Pro — Gestão Fiscal
          </h1>
          <p className="page-subtitle">NFS-e, DIMOB e Obrigações Acessórias</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setFormData({ leadId: '', valor: '', descricao: '' }); setModalOpen(true); }}>
          + Emitir NFS-e
        </button>
      </div>

      {/* KPIs */}
      {resumo ? (
        <div className="kpi-grid">
          <KpiCard icon="💰" value={formatCurrency(resumo.receitaBruta)} label="Receita Bruta" color="green" />
          <KpiCard icon="🏛️" value={formatCurrency(resumo.totalImpostos)} label="Total Impostos" color="red" />
          <KpiCard icon="📊" value={`${resumo.cargaTributaria}%`} label="Carga Tributária" color="blue" />
        </div>
      ) : (
        <div className="kpi-grid">
          <Loading text="Carregando indicadores..." />
        </div>
      )}

      {/* Tabs */}
      <div className="card mb-4">
        <TabBar tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
      </div>

      {/* Tab 1 - NFS-e */}
      {activeTab === 'nfs-e' && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Notas Fiscais de Serviço (NFS-e)</h3>
            <span>{nfsList.length} registro(s)</span>
          </div>
          {nfsList.length === 0 ? (
            <div className="empty-state" style={{ padding: 40, textAlign: 'center', color: 'var(--text-secondary)' }}>
              Nenhuma NFS-e encontrada. Clique em "Emitir NFS-e" para criar a primeira.
            </div>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Número</th>
                    <th>Tomador</th>
                    <th>Valor</th>
                    <th>ISS</th>
                    <th>Data</th>
                    <th>Status</th>
                    <th>Código Verificação</th>
                  </tr>
                </thead>
                <tbody>
                  {nfsList.map((nfs, idx) => (
                    <tr key={nfs.id ?? idx}>
                      <td><strong>{nfs.numero}</strong></td>
                      <td>{nfs.tomador}</td>
                      <td>{formatCurrency(nfs.valor)}</td>
                      <td>{formatCurrency(nfs.iss)}</td>
                      <td>{nfs.data}</td>
                      <td>
                        <span className={statusBadge(nfs.status)}>
                          {nfs.status.charAt(0).toUpperCase() + nfs.status.slice(1)}
                        </span>
                      </td>
                      <td style={{ fontFamily: 'monospace', fontSize: 12 }}>{nfs.codigoVerificacao}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Tab 2 - Guias */}
      {activeTab === 'guias' && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Guias de Imposto</h3>
            <span>{guias.length} guia(s)</span>
          </div>
          {guias.length === 0 ? (
            <div className="empty-state" style={{ padding: 40, textAlign: 'center', color: 'var(--text-secondary)' }}>
              Nenhuma guia de imposto encontrada.
            </div>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Imposto</th>
                    <th>Valor</th>
                    <th>Vencimento</th>
                    <th>Mês</th>
                    <th>Status</th>
                    <th>Guia</th>
                  </tr>
                </thead>
                <tbody>
                  {guias.map((g, idx) => (
                    <tr key={g.id ?? idx}>
                      <td><strong>{g.imposto}</strong></td>
                      <td>{formatCurrency(g.valor)}</td>
                      <td>{g.vencimento}</td>
                      <td>{g.mes}</td>
                      <td>
                        <span className={statusBadge(g.status)}>
                          {g.status.charAt(0).toUpperCase() + g.status.slice(1)}
                        </span>
                      </td>
                      <td>{g.guia || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{ marginTop: 16, padding: 16, background: 'var(--bg-secondary)', borderRadius: 8 }}>
                <strong>Total: {formatCurrency(guias.reduce((sum, g) => sum + Number(g.valor), 0))}</strong>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 3 - DIMOB */}
      {activeTab === 'dimob' && (
        dimob ? (
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">DIMOB — Declaração de Informações sobre Atividades Imobiliárias</h3>
            </div>
            <div style={{ padding: 20 }}>
              <div className="grid-2" style={{ gap: 24, marginBottom: 24 }}>
                <div>
                  <div className="flex-between mb-2">
                    <span style={{ color: 'var(--text-secondary)' }}>Ano</span>
                    <strong>{dimob.ano}</strong>
                  </div>
                  <div className="flex-between mb-2">
                    <span style={{ color: 'var(--text-secondary)' }}>Razão Social</span>
                    <strong>{dimob.razaoSocial}</strong>
                  </div>
                  <div className="flex-between mb-2">
                    <span style={{ color: 'var(--text-secondary)' }}>CNPJ</span>
                    <strong>{dimob.cnpj}</strong>
                  </div>
                </div>
                <div>
                  <div className="flex-between mb-2">
                    <span style={{ color: 'var(--text-secondary)' }}>Vendas Realizadas</span>
                    <strong>{dimob.vendasRealizadas}</strong>
                  </div>
                  <div className="flex-between mb-2">
                    <span style={{ color: 'var(--text-secondary)' }}>Valor Total Vendas</span>
                    <strong>{formatCurrency(dimob.valorTotalVendas)}</strong>
                  </div>
                  <div className="flex-between mb-2">
                    <span style={{ color: 'var(--text-secondary)' }}>Receita Bruta</span>
                    <strong>{formatCurrency(dimob.receitaBruta)}</strong>
                  </div>
                  <div className="flex-between mb-2">
                    <span style={{ color: 'var(--text-secondary)' }}>Comissões</span>
                    <strong className="text-danger">({formatCurrency(dimob.comissoes)})</strong>
                  </div>
                  <hr style={{ margin: '8px 0' }} />
                  <div className="flex-between" style={{ fontWeight: 700 }}>
                    <span>Receita Líquida</span>
                    <span className="text-success">{formatCurrency(dimob.receitaLiquida)}</span>
                  </div>
                </div>
              </div>

              {dimob.imoveis && dimob.imoveis.length > 0 && (
                <>
                  <h4 style={{ marginBottom: 12 }}>Imóveis Comercializados</h4>
                  <div className="table-container">
                    <table>
                      <thead>
                        <tr>
                          <th>Comprador</th>
                          <th>Valor</th>
                          <th>Data</th>
                        </tr>
                      </thead>
                      <tbody>
                        {dimob.imoveis.map((im, idx) => (
                          <tr key={idx}>
                            <td><strong>{im.comprador}</strong></td>
                            <td>{formatCurrency(im.valor)}</td>
                            <td>{im.data}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          </div>
        ) : (
          <Loading text="Carregando DIMOB..." />
        )
      )}

      {/* Modal Emitir NFS-e */}
      <ModalForm
        open={modalOpen}
        title="Emitir NFS-e"
        onClose={() => setModalOpen(false)}
        onSubmit={handleEmitir}
        submitLabel="Emitir"
        loading={saving}
      >
        <div className="form-group">
          <label className="form-label">Tomador (Lead)</label>
          <select className="form-input" name="leadId" value={formData.leadId} onChange={handleChange} required>
            <option value="">Selecione um lead</option>
            {leads.map(lead => (
              <option key={lead.id} value={lead.id}>{lead.nome} — {lead.telefone}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Valor (R$)</label>
          <input className="form-input" type="number" step="0.01" min="0" name="valor" value={formData.valor} onChange={handleChange} placeholder="0,00" required />
        </div>
        <div className="form-group">
          <label className="form-label">Descrição</label>
          <textarea className="form-input" name="descricao" value={formData.descricao} onChange={handleChange} rows={3} placeholder="Descrição do serviço prestado..." />
        </div>
      </ModalForm>
    </div>
  );
}

export default Fiscal;
