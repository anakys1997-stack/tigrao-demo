import React, { useState, useEffect, useCallback } from 'react';
import api from '../../services/api';
import { toast, formatCurrency, KpiCard, SkeletonTable } from '../../components/UI';

function Financeiro() {
  const [resumo, setResumo] = useState(null);
  const [contasReceber, setContasReceber] = useState([]);
  const [contasPagar, setContasPagar] = useState([]);
  const [fluxoCaixa, setFluxoCaixa] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('resumo');

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [resumoData, receberData, pagarData, fluxoData] = await Promise.all([
        api.get('/financeiro/resumo'),
        api.get('/financeiro/contas-receber'),
        api.get('/financeiro/contas-pagar'),
        api.get('/financeiro/fluxo-caixa'),
      ]);
      setResumo(resumoData);
      setContasReceber(Array.isArray(receberData) ? receberData : []);
      setContasPagar(Array.isArray(pagarData) ? pagarData : []);
      setFluxoCaixa(Array.isArray(fluxoData) ? fluxoData : []);
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const getStatusBadge = (status) => {
    const map = {
      pendente: 'badge-pendente',
      pago: 'badge-success',
      atrasado: 'badge-warning',
      cancelado: 'badge-danger',
    };
    return `badge ${map[status?.toLowerCase()] || 'badge-pendente'}`;
  };

  if (loading) {
    return (
      <div>
        <div className="page-header">
          <h1 className="page-title">Gestão Financeira</h1>
          <p className="page-subtitle">Fluxo de caixa, contas a receber e pagar</p>
        </div>
        <SkeletonTable rows={6} />
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Gestão Financeira</h1>
        <p className="page-subtitle">Fluxo de caixa, contas a receber e pagar</p>
      </div>

      {/* KPIs Financeiros */}
      {resumo && (
        <div className="kpi-grid">
          <KpiCard icon="📈" value={formatCurrency(resumo.receitas)} label="Receitas" color="green" />
          <KpiCard icon="📉" value={formatCurrency(resumo.despesas)} label="Despesas" color="red" />
          <KpiCard icon="💰" value={formatCurrency(resumo.lucro)} label="Lucro Líquido" color="blue" />
          <KpiCard icon="📊" value={`${resumo.margem}%`} label="Margem" color="purple" />
        </div>
      )}

      {/* Tabs */}
      <div className="card mb-4">
        <div className="flex gap-4">
          <button
            className={`btn ${activeTab === 'resumo' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('resumo')}
          >
            📊 Resumo
          </button>
          <button
            className={`btn ${activeTab === 'receber' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('receber')}
          >
            📥 Contas a Receber
          </button>
          <button
            className={`btn ${activeTab === 'pagar' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('pagar')}
          >
            📤 Contas a Pagar
          </button>
          <button
            className={`btn ${activeTab === 'fluxo' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('fluxo')}
          >
            💵 Fluxo de Caixa
          </button>
        </div>
      </div>

      {/* Resumo */}
      {activeTab === 'resumo' && resumo && (
        <div className="grid-2">
          <div className="card">
            <h3 className="card-title mb-4">Resumo Geral</h3>
            <div style={{ marginBottom: '16px' }}>
              <div className="flex-between mb-2">
                <span>Receitas</span>
                <span className="text-success">{formatCurrency(resumo.receitas)}</span>
              </div>
              <div className="flex-between mb-2">
                <span>Despesas</span>
                <span className="text-danger">{formatCurrency(resumo.despesas)}</span>
              </div>
              <hr style={{ margin: '12px 0' }} />
              <div className="flex-between">
                <strong>Lucro Líquido</strong>
                <strong className="text-success">{formatCurrency(resumo.lucro)}</strong>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="card-title mb-4">Pendências</h3>
            <div style={{ marginBottom: '16px' }}>
              <div className="flex-between mb-2">
                <span>📥 Contas a Receber</span>
                <span className="text-warning">{formatCurrency(resumo.contasReceber)}</span>
              </div>
              <div className="flex-between mb-2">
                <span>📤 Contas a Pagar</span>
                <span className="text-danger">{formatCurrency(resumo.contasPagar)}</span>
              </div>
              <hr style={{ margin: '12px 0' }} />
              <div className="flex-between">
                <strong>Saldo Pendente</strong>
                <strong>{formatCurrency(resumo.contasReceber - resumo.contasPagar)}</strong>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contas a Receber */}
      {activeTab === 'receber' && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Contas a Receber</h3>
          </div>
          {contasReceber.length === 0 ? (
            <div className="empty-state">
              <p>Nenhuma conta a receber encontrada.</p>
            </div>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Cliente</th>
                    <th>Descrição</th>
                    <th>Valor</th>
                    <th>Vencimento</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {contasReceber.map((item, idx) => (
                    <tr key={idx}>
                      <td><strong>{item.cliente}</strong></td>
                      <td>{item.descricao}</td>
                      <td>{formatCurrency(item.valor)}</td>
                      <td>{item.vencimento}</td>
                      <td><span className={getStatusBadge(item.status)}>{item.status}</span></td>
                      <td><button className="btn btn-primary">Cobrar</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Contas a Pagar */}
      {activeTab === 'pagar' && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Contas a Pagar</h3>
          </div>
          {contasPagar.length === 0 ? (
            <div className="empty-state">
              <p>Nenhuma conta a pagar encontrada.</p>
            </div>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Fornecedor</th>
                    <th>Descrição</th>
                    <th>Valor</th>
                    <th>Vencimento</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {contasPagar.map((item, idx) => (
                    <tr key={idx}>
                      <td><strong>{item.fornecedor}</strong></td>
                      <td>{item.descricao}</td>
                      <td>{formatCurrency(item.valor)}</td>
                      <td>{item.vencimento}</td>
                      <td><span className={getStatusBadge(item.status)}>{item.status}</span></td>
                      <td><button className="btn btn-primary">Pagar</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Fluxo de Caixa */}
      {activeTab === 'fluxo' && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Fluxo de Caixa</h3>
          </div>
          {fluxoCaixa.length === 0 ? (
            <div className="empty-state">
              <p>Nenhum registro de fluxo de caixa encontrado.</p>
            </div>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Data</th>
                    <th>Entradas</th>
                    <th>Saídas</th>
                    <th>Saldo</th>
                  </tr>
                </thead>
                <tbody>
                  {fluxoCaixa.map((item, idx) => (
                    <tr key={idx}>
                      <td>{item.data}</td>
                      <td className="text-success">{item.entradas ? formatCurrency(item.entradas) : '-'}</td>
                      <td className="text-danger">{item.saidas ? formatCurrency(item.saidas) : '-'}</td>
                      <td><strong>{formatCurrency(item.saldo)}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Financeiro;
