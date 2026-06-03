import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Loading, toast, formatCurrency } from '../../components/UI';
import api from '../../services/api';

const CORES_MARKER = {
  imovel_disponivel: '#10b981',
  imovel_reservado: '#f59e0b',
  imovel_vendido: '#6366f1',
  terreno_disponivel: '#22c55e',
  terreno_vendido: '#8b5cf6',
  terreno_construcao: '#f97316',
  empreendimento: '#3b82f6',
};

const ICONES_MARKER = {
  imovel: '🏠',
  terreno: '📍',
  empreendimento: '🏗️',
};

function MapaInterativo() {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markersRef = useRef([]);
  const [data, setData] = useState(null);
  const [filtroTipo, setFiltroTipo] = useState('todos');
  const [selected, setSelected] = useState(null);
  const [servicosDetalhe, setServicosDetalhe] = useState([]);

  const loadData = useCallback(() => {
    const params = filtroTipo !== 'todos' ? `?tipo=${filtroTipo}` : '';
    api.get(`/mapa${params}`)
      .then(d => setData(d))
      .catch(() => toast('Erro ao carregar mapa', 'error'));
  }, [filtroTipo]);

  useEffect(() => { loadData(); }, [loadData]);

  useEffect(() => {
    if (!data || mapInstance.current) return;
    const L = window.L;
    if (!L) return;

    mapInstance.current = L.map(mapRef.current, {
      center: [data.centro.lat, data.centro.lng],
      zoom: data.zoom,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(mapInstance.current);

    data.markers.forEach(m => {
      const cor = CORES_MARKER[`${m.tipo}_${m.status}`] || '#64748b';
      const icon = ICONES_MARKER[m.tipo] || '📍';

      const leafIcon = L.divIcon({
        html: `<div style="
          width:36px;height:36px;border-radius:50%;background:${cor};
          display:flex;align-items:center;justify-content:center;
          font-size:16px;box-shadow:0 2px 8px ${cor}66;
          border:2px solid white;cursor:pointer;
        ">${icon}</div>`,
        className: '',
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      });

      const marker = L.marker([m.lat, m.lng], { icon: leafIcon })
        .addTo(mapInstance.current)
        .on('click', () => handleSelect(m));

      markersRef.current.push(marker);
    });

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
        markersRef.current = [];
      }
    };
  }, [data]);

  const handleSelect = (m) => {
    setSelected(m);
    if (m.empreendimentoId || (m.tipo === 'empreendimento' && m.id)) {
      const eid = m.empreendimentoId || parseInt(m.id.replace('empreendimento-', ''));
      api.get(`/servicos-obra?empreendimentoId=${eid}`)
        .then(setServicosDetalhe)
        .catch(() => setServicosDetalhe([]));
    } else {
      setServicosDetalhe([]);
    }
  };

  const tipoCount = (tipo) => data?.markers?.filter(m => m.tipo === tipo).length || 0;

  const getStatusLabel = (status) => {
    const labels = { disponivel: 'Disponível', vendido: 'Vendido', reservado: 'Reservado', construcao: 'Em Construção' };
    return labels[status] || status;
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Mapa Interativo — Ituranma</h1>
        <p className="page-subtitle">Visualize imóveis, terrenos, obras e serviços em tempo real</p>
      </div>

      <div className="card mb-4">
        <div className="flex gap-4" style={{ alignItems: 'center', flexWrap: 'wrap' }}>
          <button className={`btn ${filtroTipo === 'todos' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => { setFiltroTipo('todos'); mapInstance.current = null; }}>
            Todos ({data?.markers?.length || 0})
          </button>
          <button className={`btn ${filtroTipo === 'imovel' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => { setFiltroTipo('imovel'); mapInstance.current = null; }}>
            🏠 Imóveis ({tipoCount('imovel')})
          </button>
          <button className={`btn ${filtroTipo === 'terreno' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => { setFiltroTipo('terreno'); mapInstance.current = null; }}>
            📍 Terrenos ({tipoCount('terreno')})
          </button>
          <button className={`btn ${filtroTipo === 'empreendimento' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => { setFiltroTipo('empreendimento'); mapInstance.current = null; }}>
            🏗️ Empreendimentos ({tipoCount('empreendimento')})
          </button>
        </div>
      </div>

      <div className="grid-2" style={{ gridTemplateColumns: '1fr 380px' }}>
        <div className="card" style={{ padding: 0, overflow: 'hidden', minHeight: 500 }}>
          <div ref={mapRef} style={{ width: '100%', height: '580px' }} />
          {!data && <Loading text="Carregando mapa..." />}
        </div>

        <div style={{ maxHeight: 580, overflowY: 'auto' }}>
          {selected ? (
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <span style={{ fontSize: 24 }}>{ICONES_MARKER[selected.tipo]}</span>
                <div>
                  <h3 style={{ margin: 0, fontSize: 16 }}>{selected.nome}</h3>
                  <span className={`badge ${selected.status === 'disponivel' ? 'badge-fechado' : selected.status === 'construcao' ? 'badge-negociacao' : 'badge-pendente'}`}>
                    {getStatusLabel(selected.status)}
                  </span>
                </div>
              </div>

              {selected.valor && (
                <div className="flex-between mb-2">
                  <span>Valor</span>
                  <strong>{formatCurrency(selected.valor)}</strong>
                </div>
              )}
              {selected.area && (
                <div className="flex-between mb-2">
                  <span>Área</span>
                  <strong>{selected.area} m²</strong>
                </div>
              )}
              {selected.endereco && (
                <div className="flex-between mb-2">
                  <span>Endereço</span>
                  <span style={{ textAlign: 'right', fontSize: 13 }}>{selected.endereco}</span>
                </div>
              )}
              {selected.comprador && (
                <div className="flex-between mb-2">
                  <span>Comprador</span>
                  <strong>{selected.comprador}</strong>
                </div>
              )}
              {selected.obraInicio && (
                <div className="flex-between mb-2">
                  <span>Início Obra</span>
                  <strong>{selected.obraInicio}</strong>
                </div>
              )}
              {selected.vendidos !== undefined && (
                <>
                  <div className="flex-between mb-2">
                    <span>Lotes</span>
                    <strong>{selected.vendidos}/{selected.totalLotes} vendidos</strong>
                  </div>
                  <div style={{ height: 6, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${(selected.vendidos / selected.totalLotes) * 100}%`, background: 'var(--primary)', borderRadius: 3 }} />
                  </div>
                </>
              )}

              {data?.servicosAtivos?.length > 0 && (
                <div style={{ marginTop: 16 }}>
                  <h4 style={{ fontSize: 13, marginBottom: 8, color: 'var(--text-secondary)' }}>
                    🔧 Serviços Ativos no Local
                  </h4>
                  {data.servicosAtivos
                    .filter(s => s.empreendimentoId === (selected.empreendimentoId || parseInt(selected.id?.replace('empreendimento-', '') || '0')))
                    .map(s => (
                      <div key={s.id} className="stat-card" style={{ margin: '0 0 8px', padding: 10 }}>
                        <div className="flex-between">
                          <strong style={{ fontSize: 13 }}>{s.nome}</strong>
                          <span className={`badge ${s.status === 'em_andamento' ? 'badge-negociacao' : 'badge-pendente'}`}>
                            {s.status === 'em_andamento' ? '🔄 Em Andamento' : '📋 Contratado'}
                          </span>
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
                          {s.categoria} • Início: {s.dataInicio}
                        </div>
                      </div>
                    ))}
                  {data.servicosAtivos.filter(s => s.empreendimentoId === (selected.empreendimentoId || parseInt(selected.id?.replace('empreendimento-', '') || '0'))).length === 0 && (
                    <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Nenhum serviço ativo no local</p>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="card" style={{ textAlign: 'center', padding: 40 }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🗺️</div>
              <h3>Clique em um marcador</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginTop: 8 }}>
                Selecione um imóvel, terreno ou empreendimento no mapa para ver detalhes
              </p>
            </div>
          )}
        </div>
      </div>

      {servicosDetalhe.length > 0 && (
        <div className="card mt-4">
          <div className="card-header">
            <h3 className="card-title">📋 Detalhamento de Serviços da Obra</h3>
          </div>
          {servicosDetalhe.map(s => (
            <div key={s.id} className="stat-card" style={{ margin: '0 0 12px' }}>
              <div className="flex-between" style={{ marginBottom: 8 }}>
                <div>
                  <strong>{s.nome}</strong>
                  <span style={{ marginLeft: 8, fontSize: 12, color: 'var(--text-secondary)' }}>
                    {s.categoria}
                  </span>
                </div>
                <span className={`badge ${
                  s.status === 'concluido' ? 'badge-fechado' :
                  s.status === 'em_andamento' ? 'badge-negociacao' : 'badge-pendente'
                }`}>
                  {s.status === 'concluido' ? '✅ Concluído' :
                   s.status === 'em_andamento' ? '🔄 Em Andamento' : '📋 Contratado'}
                </span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                <div>📝 {s.descricao}</div>
                <div>📅 Início: {s.dataInicio} {s.dataFim ? `| Término: ${s.dataFim}` : '| Previsão: não definida'}</div>
                {s.responsavel && (
                  <div>👷 Responsável: {s.responsavel.nome} ({s.responsavel.cargo})</div>
                )}
                {s.trabalhadores && s.trabalhadores.length > 0 && (
                  <div style={{ marginTop: 8 }}>
                    <strong style={{ fontSize: 12 }}>👥 Colaboradores alocados:</strong>
                    {s.trabalhadores.map(t => (
                      <div key={t.funcionario.id} style={{ paddingLeft: 16, marginTop: 4, borderLeft: '2px solid var(--border)' }}>
                        <strong>{t.funcionario.nome}</strong>
                        <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                          {' '}— {t.dias.length} dias trabalhados
                        </span>
                        <div style={{ fontSize: 11, color: 'var(--text-secondary)', display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 2 }}>
                          {t.dias.map(d => (
                            <span key={d.id} style={{ background: 'var(--bg-body)', padding: '1px 6px', borderRadius: 4 }}>
                              {d.data} {d.entrada}-{d.saida}{d.horaExtra > 0 ? ` (+${d.horaExtra}h)` : ''}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MapaInterativo;
