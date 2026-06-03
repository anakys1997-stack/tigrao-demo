import React, { useState, useEffect, useCallback, useRef } from 'react';
import api from '../../services/api';
import { toast, Avatar, Loading, ModalForm } from '../../components/UI';

const STATUS_ICON = { enviada: '✓', entregue: '✓✓', lida: '✓✓', recebida: '' };
const STATUS_COLOR = { enviada: 'var(--text-secondary)', entregue: 'var(--text-secondary)', lida: '#53bdeb', recebida: '' };

function MessageBubble({ msg }) {
  const isSent = msg.direcao === 'enviada';
  return (
    <div className={`msg-bubble ${isSent ? 'sent' : 'received'} ${msg.status === 'recebida' ? 'pulse-in' : ''}`}>
      <div className="msg-text">{msg.conteudo}</div>
      <div className="msg-meta">
        <span className="msg-time">{msg.data?.split(' ')[1]?.substring(0, 5) || ''}</span>
        {isSent && (
          <span className="msg-status" style={{ color: STATUS_COLOR[msg.status] || 'var(--text-secondary)' }}>
            {STATUS_ICON[msg.status] || ''}
          </span>
        )}
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="msg-bubble received typing-indicator">
      <span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" />
    </div>
  );
}

function ChatThread({ lead, mensagens, onSend, onSimulate, typing }) {
  const [text, setText] = useState('');
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [mensagens, typing]);

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text.trim());
    setText('');
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const sugerirRespostas = [
    { icon: '📄', label: 'Enviar Proposta', template: 'PROPOSTA' },
    { icon: '📅', label: 'Confirmar Visita', template: 'VISITA_CONFIRMADA' },
    { icon: '🏗️', label: 'Novo Lançamento', template: 'NOVO_LANCAMENTO' },
  ];

  return (
    <div className="chat-panel">
      <div className="chat-header">
        <Avatar name={lead?.nome || 'Lead'} size={36} />
        <div className="chat-header-info">
          <div className="chat-header-name">{lead?.nome || 'Lead'}</div>
          <div className="chat-header-status">{lead?.status || 'lead'}</div>
        </div>
        <div className="chat-actions">
          <button className="btn-icon" onClick={onSimulate} title="Simular mensagem recebida">📩</button>
          <a href={`https://wa.me/55${(lead?.telefone || '').replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="btn-icon" title="Abrir WhatsApp Web">🔗</a>
        </div>
      </div>
      <div className="chat-messages" ref={scrollRef}>
        {mensagens.length === 0 && !typing && (
          <div className="chat-empty">
            <div style={{ fontSize: 48, marginBottom: 12 }}>💬</div>
            <div>Nenhuma mensagem ainda</div>
            <div className="text-secondary" style={{ fontSize: 13 }}>Envie uma mensagem para iniciar a conversa</div>
          </div>
        )}
        {mensagens.map(m => <MessageBubble key={m.id} msg={m} />)}
        {typing && <TypingIndicator />}
      </div>
      <div className="chat-quick-replies">
        {sugerirRespostas.map(s => (
          <button key={s.template} className="quick-reply-btn" onClick={() => {
            api.post('/whatsapp/send-template', {
              leadId: lead.id, template: s.template,
              parametros: { valor: lead.orcamento?.toString() || '0', data: new Date().toLocaleDateString('pt-BR'), horario: '10:00', endereco: 'Rua Minas Gerais, 1000 - Centro, Iturama/MG', nome: 'Residencial Iturama' }
            }).then(() => { toast('Template enviado!', 'success'); }).catch(() => toast('Erro ao enviar template', 'error'));
          }}>
            <span>{s.icon}</span> {s.label}
          </button>
        ))}
      </div>
      <div className="chat-input-area">
        <input ref={inputRef} className="chat-input" value={text} onChange={e => setText(e.target.value)} onKeyDown={handleKey}
          placeholder="Digite sua mensagem..." />
        <button className="chat-send-btn" onClick={handleSend} disabled={!text.trim()}>Enviar</button>
      </div>
    </div>
  );
}

function WhatsApp() {
  const [conversas, setConversas] = useState([]);
  const [leadAtivo, setLeadAtivo] = useState(null);
  const [mensagensChat, setMensagensChat] = useState([]);
  const [typing, setTyping] = useState(false);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('chat');
  const [agendamentos, setAgendamentos] = useState([]);
  const [agModalOpen, setAgModalOpen] = useState(false);
  const [agForm, setAgForm] = useState({ leadId: '', data: '', horario: '', tipo: 'visita', titulo: '', descricao: '', conversaPreview: '' });
  const [leadsList, setLeadsList] = useState([]);

  const loadConversas = useCallback(async () => {
    try {
      const [conv, st] = await Promise.all([
        api.get('/whatsapp/conversations'),
        api.get('/whatsapp/status'),
      ]);
      setConversas(conv);
      setStatus(st);
    } catch { toast('Erro ao carregar conversas', 'error'); }
  }, []);

  const loadChat = useCallback(async (leadId) => {
    try {
      const data = await api.get(`/whatsapp/conversations/${leadId}`);
      setMensagensChat(data.mensagens);
      setLeadAtivo(data.lead);
    } catch { toast('Erro ao carregar conversa', 'error'); }
  }, []);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      loadConversas(),
      api.get('/whatsapp/agendamentos').then(setAgendamentos).catch(() => {}),
      api.get('/crm/leads').then(setLeadsList).catch(() => {}),
    ]).then(() => setLoading(false));
  }, [loadConversas]);

  const handleSelectConversa = (conv) => {
    setLeadAtivo(conv.lead);
    loadChat(conv.leadId);
  };

  const handleSend = async (texto) => {
    if (!leadAtivo) return;
    try {
      const msg = await api.post('/whatsapp/send', { leadId: leadAtivo.id, conteudo: texto });
      setMensagensChat(prev => [...prev, msg]);
      setTyping(true);
      setTimeout(() => setTyping(false), 3000 + Math.random() * 3000);
      // Recarregar após resposta automática
      setTimeout(() => loadChat(leadAtivo.id), 8000);
    } catch { toast('Erro ao enviar mensagem', 'error'); }
  };

  const handleSimulateIncoming = async () => {
    if (!leadAtivo) return;
    try {
      await api.post('/whatsapp/simulate-incoming', { leadId: leadAtivo.id });
      toast('Mensagem recebida simulada!', 'success');
      setTimeout(() => { loadChat(leadAtivo.id); loadConversas(); }, 2000);
    } catch { toast('Erro ao simular', 'error'); }
  };

  if (loading) return <Loading />;

  const totalNaoLidas = conversas.reduce((acc, c) => acc + c.naoLidas, 0);

  return (
    <div className="page-enter">
      <div className="page-header">
        <div className="page-header-content">
          <span className="brand-badge">🐯 Tigrão Pro</span>
          <h1 className="page-title">WhatsApp Business</h1>
          <p className="page-subtitle">Integração oficial — Meta Cloud API simulada • Iturama/MG</p>
          {status && (
            <div className="status-badges" style={{ display: 'flex', gap: 8, marginTop: 4 }}>
              <span className="status-badge online">● Online</span>
              <span className="status-badge">{status.leadsIntegrados} leads integrados</span>
              <span className="status-badge">{status.templatesDisponiveis} templates</span>
            </div>
          )}
        </div>
        <div className="page-header-actions">
          <button className="btn btn-primary btn-sm" onClick={() => setAgModalOpen(true)}>📅 Novo Agendamento</button>
        </div>
      </div>

      <div className="whatsapp-container">
        {/* Sidebar de conversas */}
        <div className="conversas-sidebar">
          <div className="conversas-header">
            <div className="conversas-title">
              Conversas
              {totalNaoLidas > 0 && <span className="sidebar-badge" style={{ marginLeft: 8 }}>{totalNaoLidas}</span>}
            </div>
            <button className="btn-icon" onClick={loadConversas} title="Atualizar">🔄</button>
          </div>
          <div className="conversas-filter">
            <input className="form-input" placeholder="Buscar conversa..." onChange={e => {
              const q = e.target.value.toLowerCase();
              document.querySelectorAll('.conversa-item').forEach(el => {
                el.style.display = el.textContent.toLowerCase().includes(q) ? '' : 'none';
              });
            }} />
          </div>
          <div className="conversas-list">
            {conversas.length === 0 && (
              <div className="chat-empty" style={{ padding: 20 }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>💬</div>
                <div style={{ fontSize: 13 }}>Nenhuma conversa ativa</div>
              </div>
            )}
            {conversas.map(conv => (
              <div key={conv.leadId}
                className={`conversa-item ${leadAtivo?.id === conv.leadId ? 'active' : ''}`}
                onClick={() => handleSelectConversa(conv)}>
                <Avatar name={conv.lead?.nome || 'Lead'} size={36} />
                <div className="conversa-info">
                  <div className="conversa-nome">{conv.lead?.nome || 'Lead'}</div>
                  <div className="conversa-preview">{conv.ultimaMensagem?.conteudo?.substring(0, 40) || ''}</div>
                </div>
                <div className="conversa-meta">
                  <div className="conversa-time">{conv.ultimaMensagem?.data?.split(' ')[1]?.substring(0, 5) || ''}</div>
                  {conv.naoLidas > 0 && <span className="sidebar-badge">{conv.naoLidas}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Painel de chat */}
        {leadAtivo ? (
          <ChatThread lead={leadAtivo} mensagens={mensagensChat} onSend={handleSend}
            onSimulate={handleSimulateIncoming} typing={typing} />
        ) : (
          <div className="chat-panel">
            <div className="chat-empty" style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ fontSize: 64, marginBottom: 16 }}>💬</div>
              <h2>Selecione uma conversa</h2>
              <p className="text-secondary">Escolha um lead na sidebar para ver o histórico de mensagens</p>
            </div>
          </div>
        )}

        {/* Painel de informações do lead */}
        {leadAtivo && (
          <div className="lead-panel">
            <div className="lead-panel-header">
              <Avatar name={leadAtivo.nome || 'Lead'} size={48} />
              <h3>{leadAtivo.nome}</h3>
            </div>
            <div className="lead-panel-body">
              <div className="lead-info-row"><span className="lead-info-label">📱 Telefone</span><span>{leadAtivo.telefone}</span></div>
              <div className="lead-info-row"><span className="lead-info-label">📧 Email</span><span>{leadAtivo.email}</span></div>
              <div className="lead-info-row"><span className="lead-info-label">📌 Status</span><span className={`status-tag ${leadAtivo.status}`}>{leadAtivo.status}</span></div>
              <div className="lead-info-row"><span className="lead-info-label">🎯 Interesse</span><span>{leadAtivo.interesse}</span></div>
              <div className="lead-info-row"><span className="lead-info-label">💰 Orçamento</span><span>R$ {(leadAtivo.orcamento || 0).toLocaleString('pt-BR')}</span></div>
              <div className="lead-info-row"><span className="lead-info-label">📢 Origem</span><span>{leadAtivo.origem}</span></div>
            </div>
            <div className="lead-panel-actions">
              <button className="btn btn-secondary btn-sm" style={{ width: '100%' }} onClick={handleSimulateIncoming}>
                📩 Simular mensagem
              </button>
              <a href={`https://wa.me/55${(leadAtivo.telefone || '').replace(/\D/g, '')}?text=Olá ${encodeURIComponent(leadAtivo.nome)}! Tudo bem?`}
                target="_blank" rel="noreferrer" className="btn btn-primary btn-sm" style={{ width: '100%', textAlign: 'center', textDecoration: 'none' }}>
                🔗 Abrir no WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Agendamentos */}
      {activeTab === 'chat' && (
        <div className="card mt-4">
          <div className="card-header">
            <h3 className="card-title">📅 Agendamentos Recentes</h3>
            <button className="btn btn-primary btn-sm" onClick={() => setAgModalOpen(true)}>+ Novo</button>
          </div>
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr><th>Lead</th><th>Título</th><th>Data</th><th>Horário</th><th>Tipo</th><th>Status</th></tr>
              </thead>
              <tbody>
                {agendamentos.map(a => (
                  <tr key={a.id}>
                    <td><strong>{a.lead?.nome || '—'}</strong></td>
                    <td>{a.titulo}</td>
                    <td>{a.data}</td>
                    <td>{a.horario}</td>
                    <td><span className={`status-tag ${a.tipo}`}>{a.tipo}</span></td>
                    <td><span className={`status-tag ${a.status}`}>{a.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ModalForm title="Novo Agendamento" open={agModalOpen} onClose={() => setAgModalOpen(false)}
        onSubmit={async () => {
          try {
            await api.post('/whatsapp/agendamentos', agForm);
            toast('Agendamento criado!', 'success');
            setAgModalOpen(false);
            api.get('/whatsapp/agendamentos').then(setAgendamentos);
          } catch { toast('Erro ao criar agendamento', 'error'); }
        }}>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Lead</label>
            <select className="form-input" value={agForm.leadId} onChange={e => setAgForm(f => ({ ...f, leadId: e.target.value }))} required>
              <option value="">Selecione...</option>
              {leadsList.map(l => <option key={l.id} value={l.id}>{l.nome}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Título</label>
            <input className="form-input" value={agForm.titulo} onChange={e => setAgForm(f => ({ ...f, titulo: e.target.value }))} required placeholder="Ex: Visita ao Residencial Iturama" />
          </div>
          <div className="form-group">
            <label className="form-label">Data</label>
            <input className="form-input" type="date" value={agForm.data} onChange={e => setAgForm(f => ({ ...f, data: e.target.value }))} required />
          </div>
          <div className="form-group">
            <label className="form-label">Horário</label>
            <input className="form-input" type="time" value={agForm.horario} onChange={e => setAgForm(f => ({ ...f, horario: e.target.value }))} required />
          </div>
          <div className="form-group">
            <label className="form-label">Tipo</label>
            <select className="form-input" value={agForm.tipo} onChange={e => setAgForm(f => ({ ...f, tipo: e.target.value }))}>
              <option value="visita">Visita</option>
              <option value="reuniao">Reunião</option>
              <option value="assinatura">Assinatura</option>
              <option value="contato">Contato</option>
            </select>
          </div>
          <div className="form-group" style={{ gridColumn: '1 / -1' }}>
            <label className="form-label">Descrição</label>
            <textarea className="form-input" rows={3} value={agForm.descricao} onChange={e => setAgForm(f => ({ ...f, descricao: e.target.value }))} />
          </div>
        </div>
      </ModalForm>

    </div>
  );
}

export default WhatsApp;
