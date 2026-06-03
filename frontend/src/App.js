import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import CRM from './pages/CRM';
import Vendas from './pages/Vendas';
import Financeiro from './pages/Financeiro';
import Contabilidade from './pages/Contabilidade';
import WhatsApp from './pages/WhatsApp';
import Caixa from './pages/Caixa';
import Funcionarios from './pages/Funcionarios';
import Terceirizados from './pages/Terceirizados';
import Estoque from './pages/Estoque';
import MapaInterativo from './pages/MapaInterativo';
import Contratos from './pages/Contratos';
import Fiscal from './pages/Fiscal';
import Documentos from './pages/Documentos';
import { ThemeProvider, useTheme, ToastContainer, Avatar } from './components/UI';
import api from './services/api';
import './App.css';

const menuSections = [
  {
    label: 'Principal',
    items: [
      { path: '/', label: 'Dashboard', icon: '📊', shortcut: 'g d' },
      { path: '/crm', label: 'CRM', icon: '👥', shortcut: 'g c' },
    ],
  },
  {
    label: 'Negócios',
    items: [
      { path: '/vendas', label: 'Vendas', icon: '💰', shortcut: 'g v' },
      { path: '/caixa', label: 'Simulador Caixa', icon: '🏦', shortcut: 'g x' },
      { path: '/mapa', label: 'Mapa Interativo', icon: '🗺️', shortcut: 'g m' },
    ],
  },
  {
    label: 'Gestão',
    items: [
      { path: '/funcionarios', label: 'Funcionários', icon: '👷', shortcut: 'g f' },
      { path: '/terceirizados', label: 'Terceirizados', icon: '🏢', shortcut: 'g t' },
      { path: '/estoque', label: 'Estoque', icon: '📦', shortcut: 'g e' },
      { path: '/financeiro', label: 'Financeiro', icon: '📈', shortcut: 'g n' },
      { path: '/contabilidade', label: 'Contabilidade', icon: '📋', shortcut: 'g b' },
    ],
  },
  {
    label: 'Jurídico & Fiscal',
    items: [
      { path: '/contratos', label: 'Contratos', icon: '📜', shortcut: 'g k' },
      { path: '/fiscal', label: 'Fiscal', icon: '🧾', shortcut: 'g i' },
      { path: '/documentos', label: 'Documentos', icon: '📁', shortcut: 'g o' },
    ],
  },
  {
    label: 'Comunicação',
    items: [
      { path: '/whatsapp', label: 'WhatsApp', icon: '📱', shortcut: 'g w' },
    ],
  },
];

/* ═══════════════════════════════════════════════ */
// SEARCH PALETTE
/* ═══════════════════════════════════════════════ */

function SearchPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const allItems = menuSections.flatMap(s =>
    s.items.map(i => ({ ...i, section: s.label }))
  );

  const results = query
    ? allItems.filter(i =>
        i.label.toLowerCase().includes(query.toLowerCase()) ||
        i.section.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 8)
    : allItems;

  const handleSelect = useCallback((path) => {
    navigate(path);
    onClose();
  }, [navigate, onClose]);

  useEffect(() => {
    if (!open) { setQuery(''); return; }
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Enter' && results.length > 0) handleSelect(results[0].path);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose, results, handleSelect]);

  useEffect(() => {
    if (open) setTimeout(() => document.getElementById('search-input')?.focus(), 50);
  }, [open]);

  if (!open) return null;

  return (
    <div className="search-overlay" onClick={onClose}>
      <div className="search-modal" onClick={e => e.stopPropagation()}>
        <div className="search-input-wrap">
          <span className="search-icon">🔍</span>
          <input id="search-input" value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Buscar página... (Esc para fechar)" />
          <span style={{ fontSize: 11, color: 'var(--text-secondary)', background: 'var(--bg-body)', padding: '2px 8px', borderRadius: 4, fontWeight: 600 }}>ESC</span>
        </div>
        <div className="search-results">
          {results.length === 0 ? (
            <div className="search-empty">
              <div className="search-empty-icon">🔍</div>
              <div>Nenhum resultado para "{query}"</div>
            </div>
          ) : (
            results.map((item, idx) => (
              <div key={item.path} className="search-item" onClick={() => handleSelect(item.path)}
                style={{ background: idx === 0 && query ? 'var(--primary-bg)' : 'transparent' }}>
                <span className="search-item-icon">{item.icon}</span>
                <div className="search-item-text">
                  <div className="search-item-label">{item.label}</div>
                  <div className="search-item-desc">{item.section}</div>
                </div>
                <span className="search-shortcut">{item.shortcut}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════ */
// LAYOUT
/* ═══════════════════════════════════════════════ */

function Layout({ children }) {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(() => window.innerWidth < 768);
  const [searchOpen, setSearchOpen] = useState(false);
  const [badges, setBadges] = useState({});
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(s => !s);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  useEffect(() => {
    Promise.all([
      api.get('/whatsapp/mensagens').then(d => d.filter(m => m.status === 'recebida').length).catch(() => 0),
      api.get('/estoque/resumo/geral').then(d => d.alertasEstoque).catch(() => 0),
      api.get('/funcionarios/pagamentos/todos?status=pendente').then(d => d.length).catch(() => 0),
    ]).then(([whats, estoq, func]) => {
      setBadges({ whatsapp: whats, estoque: estoq, funcionarios: func });
    });
  }, []);

  const getBadge = (path) => {
    if (path === '/whatsapp' && badges.whatsapp) return badges.whatsapp;
    if (path === '/estoque' && badges.estoque) return badges.estoque;
    if (path === '/funcionarios' && badges.funcionarios) return badges.funcionarios;
    return null;
  };

  return (
    <div className="layout">
      <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
        <button className="sidebar-toggle" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? '→' : '←'}
        </button>
        <div className="logo-area">
          <div className="logo-icon-wrap">🐯</div>
          <div className="logo-text-group">
            <span className="logo-title">Tigrão <span className="logo-pro">Pro</span></span>
            <span className="logo-subtitle">Construtora & Imobiliária</span>
          </div>
        </div>
        <nav className="menu-area">
          {menuSections.map(section => (
            <div key={section.label}>
              <div className="menu-section-label">{section.label}</div>
              {section.items.map(item => {
                const badge = getBadge(item.path);
                return (
                  <Link key={item.path} to={item.path}
                    className={`menu-item ${location.pathname === item.path ? 'active' : ''}`}>
                    <span className="menu-icon">{item.icon}</span>
                    <span className="menu-label">{item.label}</span>
                    {badge ? <span className="sidebar-badge">{badge}</span> : null}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
        <div className="user-area">
          <Avatar name="Admin Tigrão" size={38} />
          <div className="user-details">
            <div className="user-name">Admin Tigrão</div>
            <div className="user-role">Administrador</div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 4, gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
            <span className="live-dot" /> Online
          </span>
          <button className="theme-toggle" onClick={toggleTheme} title="Alternar tema" data-tooltip="Alternar tema">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => setSearchOpen(true)} data-tooltip="Pesquisar (Cmd+K)">
            🔍 Buscar
          </button>
        </div>
        {children}
      </main>

      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
      <ToastContainer />
    </div>
  );
}

/* ═══════════════════════════════════════════════ */
// APP
/* ═══════════════════════════════════════════════ */

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/crm" element={<CRM />} />
            <Route path="/vendas" element={<Vendas />} />
            <Route path="/caixa" element={<Caixa />} />
            <Route path="/financeiro" element={<Financeiro />} />
            <Route path="/contabilidade" element={<Contabilidade />} />
            <Route path="/whatsapp" element={<WhatsApp />} />
            <Route path="/mapa" element={<MapaInterativo />} />
            <Route path="/contratos" element={<Contratos />} />
            <Route path="/fiscal" element={<Fiscal />} />
            <Route path="/documentos" element={<Documentos />} />
            <Route path="/funcionarios" element={<Funcionarios />} />
            <Route path="/terceirizados" element={<Terceirizados />} />
            <Route path="/estoque" element={<Estoque />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}

export default App;
