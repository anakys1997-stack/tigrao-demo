import React, { useState, useEffect, useCallback } from 'react';
import { KpiCard, TabBar, StatCard, SkeletonTable, toast, formatCurrency, formatNumber, ModalForm } from '../../components/UI';
import api from '../../services/api';

function Estoque() {
  const [itens, setItens] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [movimentos, setMovimentos] = useState([]);
  const [resumo, setResumo] = useState(null);
  const [activeTab, setActiveTab] = useState('itens');
  const [filtroCat, setFiltroCat] = useState('todas');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [saving, setSaving] = useState(false);
  const [movModalOpen, setMovModalOpen] = useState(false);
  const [movForm, setMovForm] = useState({ itemId: '', tipo: 'entrada', quantidade: 1, valorUnitario: 0, observacao: '' });

  const loadData = useCallback(() => {
    Promise.all([
      api.get('/estoque'),
      api.get('/estoque/categorias'),
      api.get('/estoque/movimentos/todos'),
      api.get('/estoque/resumo/geral'),
    ]).then(([its, cats, movs, res]) => {
      setItens(its);
      setCategorias(cats);
      setMovimentos(movs);
      setResumo(res);
    }).catch(() => toast('Erro ao carregar dados', 'error'));
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const itensFiltrados = itens.filter(i => {
    if (filtroCat !== 'todas' && i.categoriaId !== parseInt(filtroCat)) return false;
    if (search && !i.nome.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const getCatNome = (id) => {
    const cat = categorias.find(c => c.id === id);
    return cat ? cat.nome : '---';
  };

  const [form, setForm] = useState({ nome: '', categoriaId: 1, unidade: 'un', precoMedio: 0, estoqueMinimo: 5, quantidadeAtual: 0 });

  const openNew = () => {
    setEditingItem(null);
    setForm({ nome: '', categoriaId: categorias[0]?.id || 1, unidade: 'un', precoMedio: 0, estoqueMinimo: 5, quantidadeAtual: 0 });
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingItem(item);
    setForm({ nome: item.nome, categoriaId: item.categoriaId, unidade: item.unidade, precoMedio: item.precoMedio, estoqueMinimo: item.estoqueMinimo, quantidadeAtual: item.quantidadeAtual });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingItem) {
        await api.put(`/estoque/${editingItem.id}`, form);
        toast('Item atualizado!', 'success');
      } else {
        await api.post('/estoque', form);
        toast('Item cadastrado!', 'success');
      }
      setModalOpen(false);
      loadData();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleMovSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/estoque/movimento', {
        itemId: parseInt(movForm.itemId),
        tipo: movForm.tipo,
        quantidade: parseInt(movForm.quantidade),
        valorUnitario: parseFloat(movForm.valorUnitario),
        observacao: movForm.observacao,
      });
      toast('Movimento registrado!', 'success');
      setMovModalOpen(false);
      loadData();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  if (!resumo) return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Controle de Estoque</h1>
        <p className="page-subtitle">Materiais de construção, entrada e saída</p>
      </div>
      <SkeletonTable rows={6} />
    </div>
  );

  return (
    <div>
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1 className="page-title">Controle de Estoque</h1>
            <p className="page-subtitle">Materiais de construção, entrada e saída</p>
          </div>
          <div className="flex gap-3">
            <button className="btn btn-primary" onClick={openNew}>+ Novo Item</button>
          </div>
        </div>
      </div>

      <div className="kpi-grid">
        <KpiCard icon="📦" value={resumo.totalItens} label="Itens Cadastrados" color="blue" />
        <KpiCard icon="💰" value={formatCurrency(resumo.valorTotalEstoque)} label="Valor em Estoque" color="green" />
        <KpiCard icon="📥" value={formatCurrency(resumo.totalEntradas)} label="Total Entradas" color="cyan" />
        <KpiCard icon="📤" value={formatCurrency(resumo.totalSaidas)} label="Total Saídas" color="purple" />
        <KpiCard icon="⚠️" value={resumo.alertasEstoque} label="Alertas Estoque Baixo"
          color={resumo.alertasEstoque > 0 ? 'red' : 'green'} />
      </div>

      <TabBar
        tabs={[
          { key: 'itens', label: 'Itens', icon: '📦' },
          { key: 'movimentos', label: 'Movimentações', icon: '📋' },
          { key: 'categorias', label: 'Por Categoria', icon: '📊' },
        ]}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {activeTab === 'itens' && (
        <>
          <div className="card-header" style={{ padding: '16px 0', flexWrap: 'wrap', gap: 8 }}>
            <div className="tab-bar" style={{ flex: 1 }}>
              <button className={`tab-btn ${filtroCat === 'todas' ? 'active' : ''}`}
                onClick={() => setFiltroCat('todas')}>Todos</button>
              {categorias.map(c => (
                <button key={c.id} className={`tab-btn ${filtroCat === String(c.id) ? 'active' : ''}`}
                  onClick={() => setFiltroCat(String(c.id))}>{c.nome}</button>
              ))}
            </div>
            <input className="input-search" placeholder="Buscar item..." value={search}
              onChange={e => setSearch(e.target.value)} style={{ padding: '6px 12px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--bg-card)', color: 'var(--text-primary)', fontSize: 13, width: 200 }} />
          </div>

          <div className="card">
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Categoria</th>
                    <th>Unidade</th>
                    <th>Qtd Atual</th>
                    <th>Preço Médio</th>
                    <th>Valor Total</th>
                    <th>Estoque Mín.</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {itensFiltrados.length === 0 ? (
                    <tr><td colSpan={9} style={{ textAlign: 'center', padding: 40, color: 'var(--text-secondary)' }}>
                      {search ? `Nenhum resultado para "${search}"` : 'Nenhum item encontrado'}
                    </td></tr>
                  ) : itensFiltrados.map(item => {
                    const alerta = item.quantidadeAtual <= item.estoqueMinimo;
                    return (
                      <tr key={item.id}>
                        <td><strong>{item.nome}</strong></td>
                        <td><span className="badge badge-contato">{item.categoria?.nome || getCatNome(item.categoriaId)}</span></td>
                        <td>{item.unidade}</td>
                        <td style={{ fontWeight: '700', color: alerta ? '#ef4444' : '#10b981' }}>
                          {formatNumber(item.quantidadeAtual)}
                        </td>
                        <td>{formatCurrency(item.precoMedio)}</td>
                        <td><strong>{formatCurrency(item.quantidadeAtual * item.precoMedio)}</strong></td>
                        <td>{formatNumber(item.estoqueMinimo)}</td>
                        <td>
                          {alerta
                            ? <span className="badge badge-pendente">⚠️ Baixo</span>
                            : <span className="badge badge-fechado">OK</span>}
                        </td>
                        <td>
                          <div className="flex gap-2">
                            <button className="btn btn-primary btn-sm" onClick={() => openEdit(item)}>Editar</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {activeTab === 'movimentos' && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Movimentações de Estoque</h3>
            <button className="btn btn-primary" onClick={() => { setMovForm({ itemId: itens[0]?.id || '', tipo: 'entrada', quantidade: 1, valorUnitario: 0, observacao: '' }); setMovModalOpen(true); }}>+ Nova Movimentação</button>
          </div>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Item</th>
                  <th>Tipo</th>
                  <th>Quantidade</th>
                  <th>Valor Unit.</th>
                  <th>Valor Total</th>
                  <th>Observação</th>
                </tr>
              </thead>
              <tbody>
                {movimentos.map(m => (
                  <tr key={m.id}>
                    <td>{m.data}</td>
                    <td><strong>{m.item?.nome || '---'}</strong></td>
                    <td>
                      {m.tipo === 'entrada'
                        ? <span className="badge badge-fechado">📥 Entrada</span>
                        : <span className="badge badge-pendente">📤 Saída</span>}
                    </td>
                    <td>{formatNumber(m.quantidade)}</td>
                    <td>{formatCurrency(m.valorUnitario)}</td>
                    <td><strong>{formatCurrency(m.valorTotal)}</strong></td>
                    <td style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{m.observacao}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'categorias' && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Valor em Estoque por Categoria</h3>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
            {resumo.categorias.map((c, idx) => (
              <StatCard key={idx} value={formatCurrency(c.valorTotal)} label={`${c.categoria} (${c.totalItens} itens)`} />
            ))}
          </div>
        </div>
      )}

      <ModalForm
        open={modalOpen}
        title={editingItem ? `Editar: ${editingItem.nome}` : 'Novo Item'}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSave}
        loading={saving}
      >
        <div className="grid-2" style={{ gap: 12, marginBottom: 16 }}>
          <div className="form-group">
            <label className="form-label">Nome do Item *</label>
            <input className="form-input" value={form.nome} onChange={e => setForm(f => ({ ...f, nome: e.target.value }))} required placeholder="Ex: Cimento CP-32" />
          </div>
          <div className="form-group">
            <label className="form-label">Categoria</label>
            <select className="form-input" value={form.categoriaId} onChange={e => setForm(f => ({ ...f, categoriaId: parseInt(e.target.value) }))}>
              {categorias.map(c => <option key={c.id} value={c.id}>{c.nome}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Unidade</label>
            <select className="form-input" value={form.unidade} onChange={e => setForm(f => ({ ...f, unidade: e.target.value }))}>
              <option value="un">Unidade</option>
              <option value="kg">Quilograma</option>
              <option value="m">Metro</option>
              <option value="m2">Metro²</option>
              <option value="m3">Metro³</option>
              <option value="saco">Saco</option>
              <option value="pc">Peça</option>
              <option value="l">Litro</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Preço Médio (R$) *</label>
            <input className="form-input" type="number" value={form.precoMedio} onChange={e => setForm(f => ({ ...f, precoMedio: parseFloat(e.target.value) || 0 }))} required min={0} step={0.01} />
          </div>
          <div className="form-group">
            <label className="form-label">Qtd Atual</label>
            <input className="form-input" type="number" value={form.quantidadeAtual} onChange={e => setForm(f => ({ ...f, quantidadeAtual: parseInt(e.target.value) || 0 }))} min={0} />
          </div>
          <div className="form-group">
            <label className="form-label">Estoque Mínimo</label>
            <input className="form-input" type="number" value={form.estoqueMinimo} onChange={e => setForm(f => ({ ...f, estoqueMinimo: parseInt(e.target.value) || 0 }))} min={0} />
          </div>
        </div>
      </ModalForm>

      <ModalForm
        open={movModalOpen}
        title="Nova Movimentação"
        onClose={() => setMovModalOpen(false)}
        onSubmit={handleMovSave}
        loading={saving}
        submitLabel="Registrar Movimento"
      >
        <div className="grid-2" style={{ gap: 12, marginBottom: 16 }}>
          <div className="form-group">
            <label className="form-label">Item *</label>
            <select className="form-input" value={movForm.itemId} onChange={e => setMovForm(f => ({ ...f, itemId: e.target.value }))} required>
              <option value="">Selecione...</option>
              {itens.map(i => <option key={i.id} value={i.id}>{i.nome} (qtd: {i.quantidadeAtual})</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Tipo *</label>
            <select className="form-input" value={movForm.tipo} onChange={e => setMovForm(f => ({ ...f, tipo: e.target.value }))}>
              <option value="entrada">📥 Entrada</option>
              <option value="saida">📤 Saída</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Quantidade *</label>
            <input className="form-input" type="number" value={movForm.quantidade} onChange={e => setMovForm(f => ({ ...f, quantidade: e.target.value }))} required min={1} />
          </div>
          <div className="form-group">
            <label className="form-label">Valor Unitário (R$) *</label>
            <input className="form-input" type="number" value={movForm.valorUnitario} onChange={e => setMovForm(f => ({ ...f, valorUnitario: e.target.value }))} required min={0} step={0.01} />
          </div>
          <div className="form-group" style={{ gridColumn: '1 / -1' }}>
            <label className="form-label">Observação</label>
            <input className="form-input" value={movForm.observacao} onChange={e => setMovForm(f => ({ ...f, observacao: e.target.value }))} placeholder="Ex: Entrada de cimento para obra Iturama" />
          </div>
        </div>
      </ModalForm>
    </div>
  );
}

export default Estoque;
