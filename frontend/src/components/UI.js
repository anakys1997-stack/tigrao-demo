import React, { useState, useCallback, useEffect, useRef, createContext, useContext } from 'react';
import { createPortal } from 'react-dom';

/* ═══════════════════════════════════════════════ */
// THEME CONTEXT
/* ═══════════════════════════════════════════════ */

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('tigrao-theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('tigrao-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(t => (t === 'light' ? 'dark' : 'light'));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

/* ═══════════════════════════════════════════════ */
// TOAST SYSTEM
/* ═══════════════════════════════════════════════ */

let toastIdCounter = 0;
let addToastFn = null;

export function toast(message, type = 'info', duration = 4000) {
  if (addToastFn) addToastFn({ id: ++toastIdCounter, message, type, duration });
}

export function ToastContainer() {
  const [toasts, setToasts] = useState([]);
  useEffect(() => {
    addToastFn = (t) => setToasts(prev => [...prev, t]);
    return () => { addToastFn = null; };
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };

  return createPortal(
    <div className="toast-container">
      {toasts.map(t => (
        <ToastItem key={t.id} toast={t} onClose={() => removeToast(t.id)} icon={icons[t.type] || 'ℹ️'} />
      ))}
    </div>,
    document.body
  );
}

function ToastItem({ toast: t, onClose, icon }) {
  useEffect(() => {
    const timer = setTimeout(onClose, t.duration);
    return () => clearTimeout(timer);
  }, [t.duration, onClose]);
  return (
    <div className={`toast ${t.type}`}>
      <span className="toast-icon">{icon}</span>
      <span>{t.message}</span>
      <button className="toast-close" onClick={onClose}>×</button>
    </div>
  );
}

/* ═══════════════════════════════════════════════ */
// LOADING
/* ═══════════════════════════════════════════════ */

export function Loading({ text = 'Carregando...' }) {
  return (
    <div className="loading-container">
      <div className="loading-spinner" />
      <div className="loading-text">{text}</div>
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="card">
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-text" />
      <div className="skeleton skeleton-text" style={{ width: '60%' }} />
    </div>
  );
}

export function SkeletonTable({ rows = 5 }) {
  return (
    <div className="card">
      <div className="skeleton skeleton-title" style={{ marginBottom: 20 }} />
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="skeleton skeleton-text" style={{ marginBottom: 12, width: `${60 + Math.random() * 30}%` }} />
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════ */
// COUNT-UP ANIMATION
/* ═══════════════════════════════════════════════ */

export function AnimatedValue({ value, prefix = '', suffix = '', duration = 800 }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const numeric = parseFloat(String(value).replace(/[^\d.,]/g, '').replace(',', '.'));
    if (isNaN(numeric)) { setDisplay(value); return; }

    const startTime = performance.now();
    const startVal = 0;

    function animate(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startVal + (numeric - startVal) * eased;

      setDisplay(
        value.toString().includes('R$')
          ? `R$ ${current.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
          : Number.isInteger(numeric) ? Math.round(current).toLocaleString('pt-BR') : current.toFixed(1)
      );

      if (progress < 1) ref.current = requestAnimationFrame(animate);
      else setDisplay(value);
    }

    ref.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(ref.current);
  }, [value, duration]);

  return <>{display}</>;
}

/* ═══════════════════════════════════════════════ */
// AVATAR WITH INITIALS
/* ═══════════════════════════════════════════════ */

const AVATAR_COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#14b8a6'];

function getInitials(name) {
  return name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
}

function getColor(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

export function Avatar({ name, size = 36, style }) {
  const bg = getColor(name);
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', background: bg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.4, fontWeight: 700, color: 'white', flexShrink: 0,
      boxShadow: `0 2px 8px ${bg}44`,
      ...style,
    }}>
      {getInitials(name)}
    </div>
  );
}

/* ═══════════════════════════════════════════════ */
// KPI CARD (with count-up)
/* ═══════════════════════════════════════════════ */

export function KpiCard({ icon, value, label, change, changePositive = true, color = 'blue', footer }) {
  return (
    <div className="kpi-card">
      <div className={`kpi-icon-wrap ${color}`}>
        <span className="kpi-icon">{icon}</span>
      </div>
      <div className="kpi-value">
        <AnimatedValue value={value} />
      </div>
      <div className="kpi-label">{label}</div>
      {change !== undefined && (
        <div className={`kpi-change ${changePositive ? 'positive' : 'negative'}`}>
          {changePositive ? '↑' : '↓'} {change}
        </div>
      )}
      {footer && <div className="kpi-footer">{footer}</div>}
      <div className="kpi-trend">{icon}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════ */
// TAB BAR
/* ═══════════════════════════════════════════════ */

export function TabBar({ tabs, activeTab, onChange }) {
  return (
    <div className="tab-bar">
      {tabs.map(tab => (
        <button
          key={tab.key}
          className={`tab-btn ${activeTab === tab.key ? 'active' : ''}`}
          onClick={() => onChange(tab.key)}
        >
          {tab.icon && <span>{tab.icon}</span>}
          {tab.label}
        </button>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════ */
// STAT CARD
/* ═══════════════════════════════════════════════ */

export function StatCard({ value, label, onClick }) {
  return (
    <div className="stat-card" onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════ */
// SPARKLINE (mini chart)
/* ═══════════════════════════════════════════════ */

import { AreaChart, Area, ResponsiveContainer } from 'recharts';

export function Sparkline({ data, dataKey = 'value', color = '#6366f1', height = 40 }) {
  if (!data || data.length === 0) return null;
  return (
    <ResponsiveContainer width={100} height={height}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id={`spark-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.3} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey={dataKey} stroke={color} fill={`url(#spark-${dataKey})`} strokeWidth={2} dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

/* ═══════════════════════════════════════════════ */
// GAUGE CHART (velocímetro)
/* ═══════════════════════════════════════════════ */

import { PieChart, Pie, Cell } from 'recharts';

export function GaugeChart({ value, max = 100, label = '', size = 120, color = '#6366f1' }) {
  const pct = Math.min(value / max, 1);
  const data = [
    { name: 'value', value: pct * 100 },
    { name: 'empty', value: 100 - pct * 100 },
  ];
  return (
    <div style={{ textAlign: 'center', position: 'relative' }}>
      <ResponsiveContainer width={size} height={size / 2}>
        <PieChart>
          <Pie data={data} cx="50%" cy="100%" startAngle={180} endAngle={0}
            innerRadius={size * 0.32} outerRadius={size * 0.45}
            dataKey="value" stroke="none">
            <Cell fill={color} />
            <Cell fill="#e2e8f0" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div style={{
        position: 'absolute', top: '55%', left: '50%', transform: 'translate(-50%, -50%)',
        fontWeight: 800, fontSize: 20, color: 'var(--text-primary)',
      }}>
        {Math.round(pct * 100)}%
      </div>
      {label && <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: -8 }}>{label}</div>}
    </div>
  );
}

/* ═══════════════════════════════════════════════ */
// FORMATTERS
/* ═══════════════════════════════════════════════ */

export function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}

export function formatNumber(value) {
  return new Intl.NumberFormat('pt-BR').format(value);
}

/* ═══════════════════════════════════════════════ */
// CONFIRM DIALOG
/* ═══════════════════════════════════════════════ */

export function ConfirmDialog({ open, title, message, onConfirm, onCancel }) {
  if (!open) return null;
  return createPortal(
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 400 }}>
        <div className="modal-header">
          <h3 className="modal-title">{title}</h3>
          <button className="modal-close" onClick={onCancel}>×</button>
        </div>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, lineHeight: 1.6 }}>{message}</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
          <button className="btn btn-secondary" onClick={onCancel}>Cancelar</button>
          <button className="btn btn-danger" onClick={onConfirm}>Confirmar</button>
        </div>
      </div>
    </div>,
    document.body
  );
}

/* ═══════════════════════════════════════════════ */
// MODAL FORM
/* ═══════════════════════════════════════════════ */

export function ModalForm({ open, title, onClose, onSubmit, children, submitLabel = 'Salvar', loading = false }) {
  if (!open) return null;
  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 520 }}>
        <div className="modal-header">
          <h3 className="modal-title">{title}</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); onSubmit(e); }}>
          {children}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 24 }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? '⏳ Salvando...' : submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
