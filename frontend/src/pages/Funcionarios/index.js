import React, { useState, useEffect, useCallback } from 'react';
import { KpiCard, TabBar, StatCard, SkeletonTable, toast, formatCurrency, ModalForm, ConfirmDialog, Avatar } from '../../components/UI';
import api from '../../services/api';

const CATEGORIAS = [
  { value: 'pedreiro', label: 'Pedreiro' },
  { value: 'servente', label: 'Servente' },
  { value: 'eletricista', label: 'Eletricista' },
  { value: 'hidraulica', label: 'Hidráulica' },
  { value: 'acabamento', label: 'Acabamento' },
  { value: 'estrutura', label: 'Estrutura' },
  { value: 'operacao', label: 'Operação' },
  { value: 'vendedor', label: 'Vendedor' },
  { value: 'atendente', label: 'Atendente' },
  { value: 'adm', label: 'Administrativo' },
  { value: 'financeiro', label: 'Financeiro' },
];

const getCategoriaLabel = (cat) => {
  const found = CATEGORIAS.find(c => c.value === cat);
  return found ? found.label : cat;
};

const getRegimeLabel = (reg) => {
  const labels = { diaria: 'Por Dia', semanal: 'Por Semana', mensal: 'Mensal' };
  return labels[reg] || reg;
};

const emptyFunc = {
  nome: '', cargo: '', categoria: 'pedreiro', setor: 'obra',
  regimeContratacao: 'diaria', valorDiaria: 150, valorSemana: 0, valorMes: 0,
  telefone: '', cpf: '',
};

function Funcionarios() {
  const [funcionarios, setFuncionarios] = useState([]);
  const [pagamentos, setPagamentos] = useState([]);
  const [resumo, setResumo] = useState(null);
  const [activeTab, setActiveTab] = useState('funcionarios');
  const [filtroSetor, setFiltroSetor] = useState('todos');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyFunc);
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const loadData = useCallback(() => {
    Promise.all([
      api.get('/funcionarios'),
      api.get('/funcionarios/resumo'),
      api.get('/funcionarios/pagamentos/todos'),
    ]).then(([funcs, res, pags]) => {
      setFuncionarios(funcs);
      setResumo(res);
      setPagamentos(pags);
    }).catch(() => toast('Erro ao carregar dados', 'error'));
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const funcFiltrados = funcionarios.filter(f => {
    if (filtroSetor !== 'todos' && f.setor !== filtroSetor) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!f.nome.toLowerCase().includes(q) && !f.cargo.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const funcObra = funcionarios.filter(f => f.setor === 'obra');
  const funcEscritorio = funcionarios.filter(f => f.setor === 'escritorio');

  const openNew = () => {
    setEditing(null);
    setForm(emptyFunc);
    setModalOpen(true);
  };

  const openEdit = (f) => {
    setEditing(f);
    setForm({ ...f });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        await api.put(`/funcionarios/${editing.id}`, form);
        toast('Funcionário atualizado!', 'success');
      } else {
        await api.post('/funcionarios', form);
        toast('Funcionário cadastrado!', 'success');
      }
      setModalOpen(false);
      loadData();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (f) => {
    try {
      await api.del(`/funcionarios/${f.id}`);
      toast('Funcionário removido!', 'warning');
      setConfirmDelete(null);
      loadData();
    } catch (err) {
      toast(err.message, 'error');
    }
  };

  const updateForm = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">RH — Funcionários</h1>
        <p className="page-subtitle">Gestão de funcionários de obra e escritório</p>
      </div>

      <div className="kpi-grid">
        <KpiCard icon="👷" value={resumo?.totalFuncionarios || 0} label="Total Ativos" color="blue" />
        <KpiCard icon="🏗️" value={resumo?.totalObra || 0} label="Obra" color="amber" />
        <KpiCard icon="🏢" value={resumo?.totalEscritorio || 0} label="Escritório" color="purple" />
        <KpiCard icon="💰" value={resumo ? formatCurrency(resumo.totalPago) : 'R$ 0'} label="Total Pago" color="green" />
        <KpiCard icon="⏳" value={resumo ? formatCurrency(resumo.totalPendente) : 'R$ 0'} label="Pendente" color="red" />
      </div>

      <TabBar
        tabs={[
          { key: 'funcionarios', label: 'Funcionários', icon: '👥' },
          { key: 'pagamentos', label: 'Pagamentos', icon: '💵' },
        ]}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {activeTab === 'funcionarios' && (
        <>
          <div className="card-header" style={{ padding: '16px 0', flexWrap: 'wrap', gap: 8 }}>
            <div className="tab-bar" style={{ flex: 1 }}>
              <button className={`tab-btn ${filtroSetor === 'todos' ? 'active' : ''}`}
                onClick={() => setFiltroSetor('todos')}>Todos ({funcionarios.length})</button>
              <button className={`tab-btn ${filtroSetor === 'obra' ? 'active' : ''}`}
                onClick={() => setFiltroSetor('obra')}>Obra ({funcObra.length})</button>
              <button className={`tab-btn ${filtroSetor === 'escritorio' ? 'active' : ''}`}
                onClick={() => setFiltroSetor('escritorio')}>Escritório ({funcEscritorio.length})</button>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              <input className="input-search" placeholder="Buscar nome ou cargo..." value={search}
                onChange={e => setSearch(e.target.value)} style={{ padding: '6px 12px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--bg-card)', color: 'var(--text-primary)', fontSize: 13, width: 200 }} />
              <button className="btn btn-primary" onClick={openNew}>+ Novo</button>
            </div>
          </div>

          <div className="card">
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Funcionário</th>
                    <th>Cargo</th>
                    <th>Categoria</th>
                    <th>Setor</th>
                    <th>Regime</th>
                    <th>Valor</th>
                    <th>Admissão</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {funcFiltrados.length === 0 ? (
                    <tr><td colSpan={9} style={{ textAlign: 'center', padding: 40, color: 'var(--text-secondary)' }}>
                      {search ? `Nenhum resultado para "${search}"` : 'Nenhum funcionário encontrado'}
                    </td></tr>
                  ) : funcFiltrados.map(f => (
                    <tr key={f.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <Avatar name={f.nome} size={34} />
                          <strong>{f.nome}</strong>
                        </div>
                      </td>
                      <td>{f.cargo}</td>
                      <td><span className="badge badge-contato">{getCategoriaLabel(f.categoria)}</span></td>
                      <td>{f.setor === 'obra' ? '🏗️ Obra' : '🏢 Escritório'}</td>
                      <td>{getRegimeLabel(f.regimeContratacao)}</td>
                      <td><strong>{f.regimeContratacao === 'diaria' ? `R$ ${f.valorDiaria}/dia` : f.regimeContratacao === 'semanal' ? `R$ ${f.valorSemana}/semana` : `R$ ${f.valorMes}/mês`}</strong></td>
                      <td>{f.dataAdmissao}</td>
                      <td>{f.status === 'ativo'
                        ? <span className="badge badge-fechado">Ativo</span>
                        : <span className="badge badge-pendente">Inativo</span>}</td>
                      <td>
                        <div className="flex gap-2">
                          <button className="btn btn-primary btn-sm" onClick={() => openEdit(f)}>Editar</button>
                          <button className="btn btn-danger btn-sm" onClick={() => setConfirmDelete(f)}>Remover</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {resumo?.categorias && (
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Funcionários por Categoria</h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px' }}>
                {Object.entries(resumo.categorias).map(([cat, qtd]) => (
                  <StatCard key={cat} value={qtd} label={getCategoriaLabel(cat)} />
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {activeTab === 'pagamentos' && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Histórico de Pagamentos</h3>
            <button className="btn btn-primary" onClick={() => toast('Pagamento registrado!', 'success')}>+ Novo</button>
          </div>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Funcionário</th>
                  <th>Período</th>
                  <th>Tipo</th>
                  <th>Dias</th>
                  <th>Valor Bruto</th>
                  <th>Descontos</th>
                  <th>Valor Líquido</th>
                  <th>Status</th>
                  <th>Pagamento</th>
                </tr>
              </thead>
              <tbody>
                {pagamentos.map(p => (
                  <tr key={p.id}>
                    <td><strong>{p.funcionario?.nome || '---'}</strong></td>
                    <td>{p.periodoInicio} até {p.periodoFim}</td>
                    <td>{getRegimeLabel(p.tipo)}</td>
                    <td>{p.diasTrabalhados}</td>
                    <td>{formatCurrency(p.valorBruto)}</td>
                    <td className="text-danger">-{formatCurrency(p.descontos)}</td>
                    <td><strong>{formatCurrency(p.valorLiquido)}</strong></td>
                    <td>{p.status === 'pago'
                      ? <span className="badge badge-fechado">Pago</span>
                      : <span className="badge badge-pendente">Pendente</span>}</td>
                    <td>{p.dataPagamento || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ModalForm
        open={modalOpen}
        title={editing ? `Editar: ${editing.nome}` : 'Novo Funcionário'}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSave}
        loading={saving}
      >
        <div className="grid-2" style={{ gap: 12, marginBottom: 16 }}>
          <div className="form-group">
            <label className="form-label">Nome completo *</label>
            <input className="form-input" value={form.nome} onChange={e => updateForm('nome', e.target.value)} required placeholder="Ex: João Silva" />
          </div>
          <div className="form-group">
            <label className="form-label">CPF</label>
            <input className="form-input" value={form.cpf || ''} onChange={e => updateForm('cpf', e.target.value)} placeholder="000.000.000-00" />
          </div>
          <div className="form-group">
            <label className="form-label">Cargo *</label>
            <input className="form-input" value={form.cargo} onChange={e => updateForm('cargo', e.target.value)} required placeholder="Ex: Pedreiro" />
          </div>
          <div className="form-group">
            <label className="form-label">Telefone</label>
            <input className="form-input" value={form.telefone || ''} onChange={e => updateForm('telefone', e.target.value)} placeholder="(11) 99999-9999" />
          </div>
          <div className="form-group">
            <label className="form-label">Categoria *</label>
            <select className="form-input" value={form.categoria} onChange={e => updateForm('categoria', e.target.value)}>
              {CATEGORIAS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Setor *</label>
            <select className="form-input" value={form.setor} onChange={e => updateForm('setor', e.target.value)}>
              <option value="obra">🏗️ Obra</option>
              <option value="escritorio">🏢 Escritório</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Regime *</label>
            <select className="form-input" value={form.regimeContratacao} onChange={e => updateForm('regimeContratacao', e.target.value)}>
              <option value="diaria">Por Dia</option>
              <option value="semanal">Por Semana</option>
              <option value="mensal">Mensal</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">
              {form.regimeContratacao === 'diaria' ? 'Valor da Diária (R$) *' :
               form.regimeContratacao === 'semanal' ? 'Valor da Semana (R$) *' : 'Valor do Mês (R$) *'}
            </label>
            <input className="form-input" type="number" value={
              form.regimeContratacao === 'diaria' ? form.valorDiaria :
              form.regimeContratacao === 'semanal' ? form.valorSemana : form.valorMes
            } onChange={e => {
              const v = parseFloat(e.target.value) || 0;
              if (form.regimeContratacao === 'diaria') updateForm('valorDiaria', v);
              else if (form.regimeContratacao === 'semanal') updateForm('valorSemana', v);
              else updateForm('valorMes', v);
            }} required min={0} step={0.01} />
          </div>
        </div>
      </ModalForm>

      <ConfirmDialog
        open={!!confirmDelete}
        title="Remover Funcionário"
        message={`Tem certeza que deseja remover ${confirmDelete?.nome}?`}
        onConfirm={() => handleDelete(confirmDelete)}
        onCancel={() => setConfirmDelete(null)}
      />
    </div>
  );
}

export default Funcionarios;
