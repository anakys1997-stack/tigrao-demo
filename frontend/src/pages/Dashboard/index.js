import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';
import { KpiCard, SkeletonCard, toast, formatCurrency } from '../../components/UI';
import api from '../../services/api';

const CORES = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

function Variacao({ valor, direcao }) {
  if (!valor) return null;
  const seta = direcao === 'crescimento' ? '▲' : direcao === 'queda' ? '▼' : '◆';
  const cls = direcao === 'crescimento' ? 'text-success' : direcao === 'queda' ? 'text-danger' : 'text-warning';
  return <span className={`trend-badge ${cls}`}>{seta} {valor}%</span>;
}

function Dashboard() {
  const [dados, setDados] = useState(null);
  const [comparativo, setComparativo] = useState(null);
  const [dreHistorico, setDreHistorico] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const [d, cmp, dre] = await Promise.all([
          api.get('/dashboard'),
          api.get('/dashboard/comparativo'),
          api.get('/contabilidade/dre/historico'),
        ]);
        setDados(d);
        setComparativo(cmp);
        setDreHistorico(dre);
        toast('Dashboard atualizado', 'success');
      } catch {
        toast('Erro ao carregar dashboard', 'error');
      }
    };
    load();
  }, []);

  if (!dados) return (
    <div>
      <div className="page-header">
        <div className="page-header-content">
          <span className="brand-badge">🐯 Tigrão Pro</span>
          <h1 className="page-title">Dashboard Executivo</h1>
          <p className="page-subtitle">Visão geral do negócio — Junho 2026</p>
        </div>
      </div>
      <div className="kpi-grid">
        {[1,2,3,4,5,6].map(i => <SkeletonCard key={i} />)}
      </div>
    </div>
  );

  const kpis = dados.kpis;
  const trends = dados.trends || {};

  return (
    <div className="page-enter">
      <div className="page-header">
        <div className="page-header-content">
          <span className="brand-badge">🐯 Tigrão Pro</span>
          <h1 className="page-title">Dashboard Executivo</h1>
          <p className="page-subtitle">Demonstração interativa — dados simulados de Mar a Mai/2026</p>
        </div>
      </div>

      {/* KPIs com tendência real */}
      <div className="kpi-grid">
        <KpiCard icon="🏠" value={kpis.vendasMes} label="Vendas no Mês"
          footer={<Variacao {...trends.vendas} />} color="blue" />
        <KpiCard icon="💰" value={`R$ ${(kpis.receitaMes / 1000).toFixed(0)}k`} label="Receita do Mês"
          footer={<Variacao valor="18.3" direcao="crescimento" />} color="green" />
        <KpiCard icon="🎯" value={`R$ ${(kpis.ticketMedio / 1000).toFixed(0)}k`} label="Ticket Médio"
          footer={<Variacao valor="5.2" direcao="crescimento" />} color="purple" />
        <KpiCard icon="📈" value={`${kpis.taxaConversao}%`} label="Taxa de Conversão"
          footer={<Variacao valor="3.1" direcao="crescimento" />} color="amber" />
        <KpiCard icon="👥" value={kpis.leadsNovos} label="Novos Leads"
          footer={<Variacao valor="12.5" direcao="crescimento" />} color="cyan" />
        <KpiCard icon="💼" value={kpis.pipeline} label="Em Negociação"
          footer={<Variacao valor="8.0" direcao="crescimento" />} color="blue" />
      </div>

      <div className="grid-2">
        {/* Vendas por Mês */}
        <div className="card card-hover">
          <div className="card-header">
            <h3 className="card-title">📊 Vendas por Mês</h3>
            <span className="text-secondary" style={{ fontSize: 13 }}>Jan—Mai 2026</span>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dados.vendasMes}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="mes" tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} />
                <YAxis tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} tickFormatter={v => `R$${(v/1000).toFixed(0)}k`} />
                <Tooltip formatter={(value) => formatCurrency(value)}
                  contentStyle={{ borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg-card)' }} />
                <Bar dataKey="valor" fill="var(--primary)" radius={[6, 6, 0, 0]}
                  animationBegin={0} animationDuration={1200} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pipeline */}
        <div className="card card-hover">
          <div className="card-header">
            <h3 className="card-title">📈 Pipeline de Vendas</h3>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={dados.statusPipeline} cx="50%" cy="50%" labelLine={false}
                  label={({ status, quantidade }) => `${status}: ${quantidade}`}
                  outerRadius={100} dataKey="quantidade" animationBegin={200} animationDuration={1200}>
                  {dados.statusPipeline.map((_, i) => (
                    <Cell key={i} fill={CORES[i % CORES.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg-card)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Comparativo mensal (Mar/Abr/Mai) */}
      {comparativo && (
        <div className="card card-hover mt-4">
          <div className="card-header">
            <h3 className="card-title">📉 Comparativo Mensal — Receita vs Despesas</h3>
            <span className="text-secondary" style={{ fontSize: 13 }}>Março a Maio 2026</span>
          </div>
          <div className="chart-container" style={{ height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparativo.meses}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="mes" tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} />
                <YAxis tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} tickFormatter={v => `R$${(v/1000).toFixed(0)}k`} />
                <Tooltip formatter={(v) => formatCurrency(v)}
                  contentStyle={{ borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg-card)' }} />
                <Legend />
                <Bar dataKey="receitas" name="Receitas" fill="#10b981" radius={[6, 6, 0, 0]}
                  animationBegin={0} animationDuration={1000} />
                <Bar dataKey="despesas" name="Despesas" fill="#ef4444" radius={[6, 6, 0, 0]}
                  animationBegin={300} animationDuration={1000} />
                <Bar dataKey="lucro" name="Lucro" fill="#6366f1" radius={[6, 6, 0, 0]}
                  animationBegin={600} animationDuration={1000} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* DRE Histórico */}
      {dreHistorico && (
        <div className="card card-hover mt-4">
          <div className="card-header">
            <h3 className="card-title">📋 DRE Histórico — Últimos 3 Meses</h3>
          </div>
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Indicador</th>
                  {dreHistorico.map(d => <th key={d.mes} style={{ textAlign: 'right' }}>{d.mes}</th>)}
                </tr>
              </thead>
              <tbody>
                {[
                  { key: 'receitaBruta', label: 'Receita Bruta', fmt: v => formatCurrency(v) },
                  { key: 'deducoesReceita', label: 'Deduções (ISS)', fmt: v => formatCurrency(v) },
                  { key: 'receitaLiquida', label: 'Receita Líquida', fmt: v => formatCurrency(v) },
                  { key: 'despesasOperacionais', label: 'Despesas Operacionais', fmt: v => formatCurrency(v) },
                  { key: 'lucroOperacional', label: 'Lucro Operacional', fmt: v => formatCurrency(v), cls: 'text-success' },
                  { key: 'lucroLiquido', label: 'Lucro Líquido', fmt: v => formatCurrency(v), cls: 'text-primary' },
                  { key: 'margemLiquida', label: 'Margem Líquida', fmt: v => `${v}%`, cls: 'text-primary' },
                ].map(row => (
                  <tr key={row.key}>
                    <td><strong>{row.label}</strong></td>
                    {dreHistorico.map(d => (
                      <td key={d.mes} style={{ textAlign: 'right' }} className={row.cls}>
                        {row.fmt(d[row.key])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Fontes dos Leads */}
      <div className="card card-hover mt-4">
        <div className="card-header">
          <h3 className="card-title">📱 Fontes dos Leads</h3>
        </div>
        <div className="fonte-grid">
          {dados.fontesLeads.map((fonte, i) => (
            <div key={i} className="stat-card card-hover" style={{ margin: 0 }}>
              <div style={{ fontSize: '36px', marginBottom: '8px' }}>
                {fonte.fonte === 'Instagram' ? '📸' : 
                 fonte.fonte === 'WhatsApp' ? '📱' : 
                 fonte.fonte === 'Site' ? '🌐' : '👤'}
              </div>
              <div className="stat-value">{fonte.quantidade}</div>
              <div className="stat-label">{fonte.fonte}</div>
              <div className="stat-bar" style={{ marginTop: 8 }}>
                <div className="stat-bar-fill" style={{ width: `${(fonte.quantidade / Math.max(...dados.fontesLeads.map(f => f.quantidade))) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
