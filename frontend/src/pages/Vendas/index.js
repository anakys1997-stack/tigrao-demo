import React, { useState, useEffect, useCallback } from 'react';
import api from '../../services/api';
import { toast, formatCurrency, SkeletonTable, ModalForm } from '../../components/UI';

function Vendas() {
  const [propostas, setPropostas] = useState([]);
  const [financiamentos, setFinanciamentos] = useState([]);
  const [empreendimentos, setEmpreendimentos] = useState([]);
  const [activeTab, setActiveTab] = useState('propostas');
  const [loading, setLoading] = useState({ propostas: true, financiamentos: true, empreendimentos: true });
  const [modalProposta, setModalProposta] = useState(false);
  const [modalEmpreendimento, setModalEmpreendimento] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const loadPropostas = useCallback(async () => {
    try {
      setLoading(p => ({ ...p, propostas: true }));
      const data = await api.get('/vendas/propostas');
      setPropostas(data);
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setLoading(p => ({ ...p, propostas: false }));
    }
  }, []);

  const loadFinanciamentos = useCallback(async () => {
    try {
      setLoading(p => ({ ...p, financiamentos: true }));
      const data = await api.get('/vendas/financiamentos');
      setFinanciamentos(data);
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setLoading(p => ({ ...p, financiamentos: false }));
    }
  }, []);

  const loadEmpreendimentos = useCallback(async () => {
    try {
      setLoading(p => ({ ...p, empreendimentos: true }));
      const data = await api.get('/vendas/empreendimentos');
      setEmpreendimentos(data);
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setLoading(p => ({ ...p, empreendimentos: false }));
    }
  }, []);

  useEffect(() => {
    loadPropostas();
    loadFinanciamentos();
    loadEmpreendimentos();
  }, [loadPropostas, loadFinanciamentos, loadEmpreendimentos]);

  const handleNovaProposta = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const form = new FormData(e.target);
      await api.post('/vendas/propostas', Object.fromEntries(form));
      toast('Proposta criada com sucesso!', 'success');
      setModalProposta(false);
      loadPropostas();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleNovoEmpreendimento = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const form = new FormData(e.target);
      await api.post('/vendas/empreendimentos', Object.fromEntries(form));
      toast('Empreendimento criado com sucesso!', 'success');
      setModalEmpreendimento(false);
      loadEmpreendimentos();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Gestão de Vendas</h1>
        <p className="page-subtitle">Propostas, financiamentos e empreendimentos</p>
      </div>

      {/* Tabs */}
      <div className="card mb-4">
        <div className="flex gap-4">
          <button
            className={`btn ${activeTab === 'propostas' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('propostas')}
          >
            📄 Propostas
          </button>
          <button
            className={`btn ${activeTab === 'financiamentos' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('financiamentos')}
          >
            🏦 Financiamentos
          </button>
          <button
            className={`btn ${activeTab === 'empreendimentos' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('empreendimentos')}
          >
            🏗 Empreendimentos
          </button>
        </div>
      </div>

      {/* Propostas */}
      {activeTab === 'propostas' && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Propostas Enviadas</h3>
            <button className="btn btn-primary" onClick={() => setModalProposta(true)}>+ Nova Proposta</button>
          </div>
          {loading.propostas ? (
            <SkeletonTable rows={5} />
          ) : propostas.length === 0 ? (
            <div className="empty-state">
              <p style={{ color: '#64748b', textAlign: 'center', padding: '40px 0' }}>Nenhuma proposta cadastrada ainda. Clique em "+ Nova Proposta" para começar.</p>
            </div>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Cliente</th>
                    <th>Imóvel</th>
                    <th>Valor</th>
                    <th>Entrada</th>
                    <th>Parcela</th>
                    <th>Prazo</th>
                    <th>Status</th>
                    <th>Validade</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {propostas.map(proposta => (
                    <tr key={proposta.id}>
                      <td><strong>{proposta.lead?.nome || '-'}</strong></td>
                      <td>{proposta.imovel?.nome || '-'}</td>
                      <td>{formatCurrency(proposta.valor)}</td>
                      <td>{formatCurrency(proposta.entrada)}</td>
                      <td>{formatCurrency(proposta.parcela)}/mês</td>
                      <td>{proposta.prazo} meses</td>
                      <td>
                        <span className={`badge badge-${proposta.status}`}>
                          {proposta.status.charAt(0).toUpperCase() + proposta.status.slice(1)}
                        </span>
                      </td>
                      <td>{proposta.validade}</td>
                      <td>
                        <button className="btn btn-secondary" style={{ marginRight: '4px' }}>Ver</button>
                        <button className="btn btn-primary">Enviar WhatsApp</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Financiamentos */}
      {activeTab === 'financiamentos' && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Financiamentos Caixa</h3>
          </div>
          {loading.financiamentos ? (
            <SkeletonTable rows={5} />
          ) : financiamentos.length === 0 ? (
            <div className="empty-state">
              <p style={{ color: '#64748b', textAlign: 'center', padding: '40px 0' }}>Nenhum financiamento registrado.</p>
            </div>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Cliente</th>
                    <th>Imóvel</th>
                    <th>Valor Imóvel</th>
                    <th>Entrada</th>
                    <th>Financiado</th>
                    <th>Parcela</th>
                    <th>Taxa</th>
                    <th>Status</th>
                    <th>Contrato</th>
                  </tr>
                </thead>
                <tbody>
                  {financiamentos.map(fin => (
                    <tr key={fin.id}>
                      <td><strong>{fin.lead?.nome || '-'}</strong></td>
                      <td>{fin.imovel?.nome || '-'}</td>
                      <td>{formatCurrency(fin.valorImovel)}</td>
                      <td>{formatCurrency(fin.entrada)}</td>
                      <td>{formatCurrency(fin.saldoFinanciado)}</td>
                      <td>{formatCurrency(fin.parcela)}/mês</td>
                      <td>{fin.taxa}% a.a.</td>
                      <td>
                        <span className="badge badge-confirmado">
                          {fin.status.charAt(0).toUpperCase() + fin.status.slice(1)}
                        </span>
                      </td>
                      <td>{fin.contrato}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Empreendimentos */}
      {activeTab === 'empreendimentos' && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Empreendimentos</h3>
            <button className="btn btn-primary" onClick={() => setModalEmpreendimento(true)}>+ Novo Empreendimento</button>
          </div>
          {loading.empreendimentos ? (
            <SkeletonTable rows={3} />
          ) : empreendimentos.length === 0 ? (
            <div className="empty-state">
              <p style={{ color: '#64748b', textAlign: 'center', padding: '40px 0' }}>Nenhum empreendimento cadastrado ainda. Clique em "+ Novo Empreendimento" para adicionar.</p>
            </div>
          ) : (
            <div className="grid-3">
              {empreendimentos.map(emp => (
                <div key={emp.id} className="card">
                  <h4 style={{ marginBottom: '12px' }}>{emp.nome}</h4>
                  <p style={{ color: '#64748b', marginBottom: '8px' }}>📍 {emp.local}</p>
                  <p style={{ marginBottom: '4px' }}>🏠 {emp.total} lotes</p>
                  <p style={{ marginBottom: '4px' }}>✅ {emp.vendidos} vendidos</p>
                  <p style={{ marginBottom: '12px', fontWeight: '600' }}>
                    💰 {formatCurrency(emp.valor)} (média)
                  </p>
                  <div style={{
                    height: '8px',
                    background: '#e2e8f0',
                    borderRadius: '4px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      height: '100%',
                      width: `${(emp.vendidos / emp.total) * 100}%`,
                      background: '#22c55e',
                    }}></div>
                  </div>
                  <p style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>
                    {((emp.vendidos / emp.total) * 100).toFixed(0)}% vendido
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Modal Nova Proposta */}
      <ModalForm
        open={modalProposta}
        title="Nova Proposta"
        onClose={() => setModalProposta(false)}
        onSubmit={handleNovaProposta}
        submitLabel="Criar Proposta"
        loading={submitting}
      >
        <div className="form-group">
          <label className="form-label">Cliente</label>
          <input name="leadId" className="form-input" placeholder="ID do lead" required />
        </div>
        <div className="form-group">
          <label className="form-label">Imóvel</label>
          <input name="imovelId" className="form-input" placeholder="ID do imóvel" required />
        </div>
        <div className="form-group">
          <label className="form-label">Valor</label>
          <input name="valor" type="number" step="0.01" className="form-input" required />
        </div>
        <div className="form-group">
          <label className="form-label">Entrada</label>
          <input name="entrada" type="number" step="0.01" className="form-input" required />
        </div>
        <div className="form-group">
          <label className="form-label">Prazo (meses)</label>
          <input name="prazo" type="number" className="form-input" required />
        </div>
      </ModalForm>

      {/* Modal Novo Empreendimento */}
      <ModalForm
        open={modalEmpreendimento}
        title="Novo Empreendimento"
        onClose={() => setModalEmpreendimento(false)}
        onSubmit={handleNovoEmpreendimento}
        submitLabel="Criar Empreendimento"
        loading={submitting}
      >
        <div className="form-group">
          <label className="form-label">Nome</label>
          <input name="nome" className="form-input" placeholder="Ex: Residencial Solar" required />
        </div>
        <div className="form-group">
          <label className="form-label">Localização</label>
          <input name="local" className="form-input" placeholder="Ex: Centro" required />
        </div>
        <div className="form-group">
          <label className="form-label">Total de lotes</label>
          <input name="total" type="number" className="form-input" required />
        </div>
        <div className="form-group">
          <label className="form-label">Valor médio (R$)</label>
          <input name="valor" type="number" step="0.01" className="form-input" required />
        </div>
      </ModalForm>
    </div>
  );
}

export default Vendas;
