import React, { useState, useEffect, useCallback } from 'react';
import api from '../../services/api';
import { toast, Loading, KpiCard, TabBar, ModalForm, formatCurrency } from '../../components/UI';

const STATUS_MAP = {
  rascunho: { label: 'Rascunho', color: 'gray' },
  assinado: { label: 'Assinado', color: 'blue' },
  concluido: { label: 'Concluído', color: 'green' },
};

const TIPO_MAP = {
  PCV: 'Promessa de Compra e Venda',
  VENDA_CASA: 'Venda - Casa',
  VENDA_TERRENO: 'Venda - Terreno',
};

const TABS = [
  { key: 'todos', label: 'Todos' },
  { key: 'PCV', label: 'Promessa de Compra e Venda (PCV)' },
  { key: 'VENDA_CASA', label: 'Venda - Casa' },
  { key: 'VENDA_TERRENO', label: 'Venda - Terreno' },
];

const INITIAL_FORM = {
  tipo: 'PCV',
  leadId: '',
  vendedor: 'Tigrão Construtora Ltda.',
  imovelNome: '',
  endereco: '',
  area: '',
  valorTotal: '',
  valorEntrada: '',
  valorParcela: '',
  valorArras: '',
  parcelas: '360',
  financiamento: 'Caixa Economica Federal',
  escritura: '',
  loteamento: '',
};

function Contratos() {
  const [contratos, setContratos] = useState([]);
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('todos');
  const [modalOpen, setModalOpen] = useState(false);
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [previewText, setPreviewText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM);

  const loadContratos = useCallback(async () => {
    try {
      const data = await api.get('/contratos');
      setContratos(data);
    } catch {
      toast('Erro ao carregar contratos', 'error');
    }
  }, []);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      loadContratos(),
      api.get('/crm/leads').then(setLeads).catch(() => {}),
    ]).then(() => setLoading(false));
  }, [loadContratos]);

  const filtered = activeTab === 'todos'
    ? contratos
    : contratos.filter(c => c.tipo === activeTab);

  const kpis = {
    total: contratos.length,
    rascunho: contratos.filter(c => c.status === 'rascunho').length,
    assinado: contratos.filter(c => c.status === 'assinado').length,
    concluido: contratos.filter(c => c.status === 'concluido').length,
  };

  const handleChange = (field) => (e) => {
    setFormData(f => ({ ...f, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = {
        tipo: formData.tipo,
        leadId: parseInt(formData.leadId),
        vendedor: formData.vendedor,
        imovel: {
          nome: formData.imovelNome,
          endereco: formData.endereco,
          area: formData.area ? parseFloat(formData.area) : undefined,
        },
        valores: {
          total: parseFloat(formData.valorTotal),
          entrada: formData.valorEntrada ? parseFloat(formData.valorEntrada) : undefined,
          parcela: formData.valorParcela ? parseFloat(formData.valorParcela) : undefined,
          arras: formData.valorArras ? parseFloat(formData.valorArras) : undefined,
        },
        parcelas: formData.parcelas ? parseInt(formData.parcelas) : undefined,
        financiamento: formData.financiamento,
        escritura: formData.escritura,
        loteamento: formData.loteamento,
      };
      const result = await api.post('/contratos/gerar', payload);
      toast('Contrato gerado com sucesso!', 'success');
      setModalOpen(false);
      setFormData(INITIAL_FORM);
      setPreviewText(result.contrato || result.texto || JSON.stringify(result, null, 2));
      setPreviewModalOpen(true);
      loadContratos();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAssinar = async (id) => {
    try {
      await api.post(`/contratos/${id}/assinar`);
      toast('Contrato assinado com sucesso!', 'success');
      loadContratos();
    } catch {
      toast('Erro ao assinar contrato', 'error');
    }
  };

  const handleVisualizar = async (contrato) => {
    try {
      const data = await api.get(`/contratos/${contrato.id}`);
      setPreviewText(data.contrato || data.texto || JSON.stringify(data, null, 2));
      setPreviewModalOpen(true);
    } catch {
      toast('Erro ao visualizar contrato', 'error');
    }
  };

  const handleExcluir = async (id) => {
    try {
      await api.del(`/contratos/${id}`);
      toast('Contrato excluído', 'success');
      loadContratos();
    } catch {
      toast('Erro ao excluir contrato', 'error');
    }
  };

  const handleCopyPreview = () => {
    navigator.clipboard.writeText(previewText);
    toast('Texto copiado!', 'success');
  };

  if (loading) return <Loading />;

  return (
    <div className="page-enter">
      <div className="page-header">
        <div className="page-header-content">
          <span className="brand-badge">🐯 Tigrão Pro</span>
          <h1 className="page-title">Contratos Inteligentes</h1>
          <p className="page-subtitle">
            Geração automática de contratos imobiliários com base nos dados do lead e do imóvel • Iturama/MG
          </p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
            + Novo Contrato
          </button>
        </div>
      </div>

      <div className="kpi-grid">
        <KpiCard icon="📋" value={kpis.total.toLocaleString('pt-BR')} label="Total Contratos" color="blue" />
        <KpiCard icon="📝" value={kpis.rascunho.toLocaleString('pt-BR')} label="Rascunhos" color="yellow" />
        <KpiCard icon="✍️" value={kpis.assinado.toLocaleString('pt-BR')} label="Assinados" color="green" />
        <KpiCard icon="✅" value={kpis.concluido.toLocaleString('pt-BR')} label="Concluídos" color="purple" />
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Contratos</h3>
          <button className="btn btn-primary btn-sm" onClick={() => setModalOpen(true)}>+ Novo Contrato</button>
        </div>
        <TabBar tabs={TABS} activeTab={activeTab} onChange={setActiveTab} />
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Tipo</th>
                <th>Comprador</th>
                <th>Imóvel</th>
                <th>Valor</th>
                <th>Status</th>
                <th>Data</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: 40, color: 'var(--text-secondary)' }}>
                    Nenhum contrato encontrado
                  </td>
                </tr>
              )}
              {filtered.map(c => (
                <tr key={c.id}>
                  <td><strong>#{c.id}</strong></td>
                  <td>{TIPO_MAP[c.tipo] || c.tipo}</td>
                  <td>{c.lead?.nome || c.comprador || '—'}</td>
                  <td>{c.imovel?.nome || c.imovelNome || '—'}</td>
                  <td>{formatCurrency(c.valorTotal || c.valores?.total || 0)}</td>
                  <td>
                    <span className={`status-tag ${c.status}`}>
                      {STATUS_MAP[c.status]?.label || c.status}
                    </span>
                  </td>
                  <td>{c.dataCriacao || c.data || '—'}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      {c.status === 'rascunho' && (
                        <button className="btn btn-primary btn-sm" onClick={() => handleAssinar(c.id)}>Assinar</button>
                      )}
                      <button className="btn btn-secondary btn-sm" onClick={() => handleVisualizar(c)}>Visualizar</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleExcluir(c.id)}>Excluir</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ModalForm
        title="Novo Contrato"
        open={modalOpen}
        onClose={() => { setModalOpen(false); setFormData(INITIAL_FORM); }}
        onSubmit={handleSubmit}
        submitLabel="Gerar Contrato"
        loading={submitting}
      >
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Tipo de Contrato</label>
            <select className="form-input" value={formData.tipo} onChange={handleChange('tipo')} required>
              <option value="PCV">Promessa de Compra e Venda (PCV)</option>
              <option value="VENDA_CASA">Venda - Casa</option>
              <option value="VENDA_TERRENO">Venda - Terreno</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Lead / Comprador</label>
            <select className="form-input" value={formData.leadId} onChange={handleChange('leadId')} required>
              <option value="">Selecione...</option>
              {leads.map(l => <option key={l.id} value={l.id}>{l.nome}</option>)}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Nome do Vendedor</label>
            <input className="form-input" value={formData.vendedor} onChange={handleChange('vendedor')} required />
          </div>

          <div className="form-group">
            <label className="form-label">Nome do Imóvel</label>
            <input className="form-input" value={formData.imovelNome} onChange={handleChange('imovelNome')} required placeholder="Ex: Casa Residencial Iturama" />
          </div>

          <div className="form-group">
            <label className="form-label">Endereço</label>
            <input className="form-input" value={formData.endereco} onChange={handleChange('endereco')} required placeholder="Rua, número, bairro, cidade" />
          </div>

          <div className="form-group">
            <label className="form-label">Área (m²)</label>
            <input className="form-input" type="number" step="0.01" value={formData.area} onChange={handleChange('area')} placeholder="Ex: 250" />
          </div>

          <div className="form-group">
            <label className="form-label">Valor Total (R$)</label>
            <input className="form-input" type="number" step="0.01" value={formData.valorTotal} onChange={handleChange('valorTotal')} required placeholder="Ex: 350000" />
          </div>

          <div className="form-group">
            <label className="form-label">Valor Entrada (R$)</label>
            <input className="form-input" type="number" step="0.01" value={formData.valorEntrada} onChange={handleChange('valorEntrada')} placeholder="Ex: 70000" />
          </div>

          <div className="form-group">
            <label className="form-label">Valor Parcela (R$)</label>
            <input className="form-input" type="number" step="0.01" value={formData.valorParcela} onChange={handleChange('valorParcela')} placeholder="Ex: 2500" />
          </div>

          <div className="form-group">
            <label className="form-label">Valor Arras / Sinal (R$)</label>
            <input className="form-input" type="number" step="0.01" value={formData.valorArras} onChange={handleChange('valorArras')} placeholder="Ex: 10000" />
          </div>

          <div className="form-group">
            <label className="form-label">Parcelas</label>
            <input className="form-input" type="number" value={formData.parcelas} onChange={handleChange('parcelas')} placeholder="Ex: 360" />
          </div>

          {formData.tipo === 'VENDA_CASA' && (
            <>
              <div className="form-group">
                <label className="form-label">Financiamento</label>
                <input className="form-input" value={formData.financiamento} onChange={handleChange('financiamento')} placeholder="Ex: Caixa Economica Federal" />
              </div>
              <div className="form-group">
                <label className="form-label">Escritura</label>
                <input className="form-input" value={formData.escritura} onChange={handleChange('escritura')} placeholder="Nº do registro / cartório" />
              </div>
            </>
          )}

          {formData.tipo === 'VENDA_TERRENO' && (
            <div className="form-group">
              <label className="form-label">Loteamento</label>
              <input className="form-input" value={formData.loteamento} onChange={handleChange('loteamento')} placeholder="Nome do loteamento" />
            </div>
          )}
        </div>
      </ModalForm>

      {previewModalOpen && (
        <div className="modal-overlay" onClick={() => setPreviewModalOpen(false)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 720 }}>
            <div className="modal-header">
              <h3 className="modal-title">📄 Pré-visualização do Contrato</h3>
              <button className="modal-close" onClick={() => setPreviewModalOpen(false)}>×</button>
            </div>
            <div style={{ position: 'relative' }}>
              <pre style={{
                background: 'var(--bg-secondary, #f8fafc)',
                padding: 20,
                borderRadius: 8,
                fontSize: 13,
                lineHeight: 1.7,
                maxHeight: 480,
                overflow: 'auto',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
                fontFamily: '"JetBrains Mono", "Fira Code", monospace',
                color: 'var(--text-primary)',
              }}>{previewText}</pre>
            </div>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 16 }}>
              <button className="btn btn-primary" onClick={handleCopyPreview}>📋 Copiar Texto</button>
              <button className="btn btn-secondary" onClick={() => setPreviewModalOpen(false)}>Fechar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Contratos;
