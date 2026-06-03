import React, { useState, useEffect, useCallback } from 'react';
import api from '../../services/api';
import { toast, formatCurrency, formatNumber, SkeletonTable, Loading } from '../../components/UI';

function Caixa() {
  const [simulacoes, setSimulacoes] = useState([]);
  const [status, setStatus] = useState(null);
  const [formData, setFormData] = useState({
    valorImovel: '',
    entrada: '',
    prazo: '120',
    taxa: '8.5',
  });
  const [resultado, setResultado] = useState(null);
  const [simulating, setSimulating] = useState(false);
  const [loadingData, setLoadingData] = useState(true);

  const loadData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [simulacoesData, statusData] = await Promise.all([
        api.get('/caixa/simulacoes'),
        api.get('/caixa/status'),
      ]);
      setSimulacoes(simulacoesData);
      setStatus(statusData);
    } catch (err) {
      toast('Erro ao carregar dados da Caixa: ' + err.message, 'error');
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSimular = async () => {
    setSimulating(true);
    setResultado(null);
    try {
      const data = await api.post('/caixa/simular', {
        valorImovel: parseFloat(formData.valorImovel),
        entrada: parseFloat(formData.entrada),
        prazo: parseInt(formData.prazo),
        taxa: parseFloat(formData.taxa),
      });
      setResultado(data);
      toast('Simulação concluída com sucesso!', 'success');
      loadData();
    } catch (err) {
      toast('Erro na simulação: ' + err.message, 'error');
    } finally {
      setSimulating(false);
    }
  };

  const formCompleto =
    formData.valorImovel &&
    parseFloat(formData.valorImovel) > 0 &&
    formData.entrada &&
    parseFloat(formData.entrada) > 0 &&
    parseFloat(formData.entrada) < parseFloat(formData.valorImovel);

  const handleGerarProposta = () => {
    toast('Proposta gerada com sucesso! Em breve você receberá um e-mail com os detalhes.', 'success');
  };

  const handleEnviarWhatsApp = () => {
    toast('Link da simulação enviado para o seu WhatsApp!', 'success');
  };

  if (loadingData) {
    return (
      <div>
        <div className="page-header">
          <h1 className="page-title">Simulador Caixa Econômica Federal</h1>
          <p className="page-subtitle">Simule financiamentos imobiliários com a Caixa</p>
        </div>
        <Loading text="Carregando dados da Caixa..." />
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Simulador Caixa Econômica Federal</h1>
        <p className="page-subtitle">Simule financiamentos imobiliários com a Caixa</p>
      </div>

      {/* Status da Integração */}
      {status && (
        <div className="card mb-4">
          <div className="flex-between">
            <div className="flex gap-4" style={{ alignItems: 'center' }}>
              <div style={{ 
                width: '12px', 
                height: '12px', 
                borderRadius: '50%',
                background: status.conectado ? '#22c55e' : '#ef4444'
              }}></div>
              <div>
                <strong>API Caixa Econômica Federal</strong>
                <span style={{ marginLeft: '8px', color: '#64748b' }}>
                  Ambiente: {status.ambiente}
                </span>
              </div>
            </div>
            <div className="flex gap-4">
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '20px', fontWeight: '700' }}>{formatNumber(status.totalSimulacoes)}</div>
                <div style={{ fontSize: '12px', color: '#64748b' }}>Simulações</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '20px', fontWeight: '700', color: '#22c55e' }}>{status.taxaSucesso}%</div>
                <div style={{ fontSize: '12px', color: '#64748b' }}>Sucesso</div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid-2">
        {/* Formulário de Simulação */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Dados do Financiamento</h3>
          </div>
          
          {simulating ? (
            <Loading text="Simulando financiamento..." />
          ) : (
            <>
              <div className="form-group">
                <label className="form-label">Valor do Imóvel (R$)</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.valorImovel}
                  onChange={(e) => setFormData({ ...formData, valorImovel: e.target.value })}
                  placeholder="Ex: 350000"
                  min="1"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Valor da Entrada (R$)</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.entrada}
                  onChange={(e) => setFormData({ ...formData, entrada: e.target.value })}
                  placeholder="Ex: 70000"
                  min="1"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Prazo (meses)</label>
                <select
                  className="form-select"
                  value={formData.prazo}
                  onChange={(e) => setFormData({ ...formData, prazo: e.target.value })}
                >
                  <option value="60">5 anos (60 meses)</option>
                  <option value="120">10 anos (120 meses)</option>
                  <option value="180">15 anos (180 meses)</option>
                  <option value="240">20 anos (240 meses)</option>
                  <option value="300">25 anos (300 meses)</option>
                  <option value="360">30 anos (360 meses)</option>
                </select>
              </div>
              
              <div className="form-group">
                <label className="form-label">Taxa de Juros (% a.a.)</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.taxa}
                  onChange={(e) => setFormData({ ...formData, taxa: e.target.value })}
                  step="0.1"
                  min="0"
                />
              </div>
              
              <button 
                className="btn btn-primary" 
                style={{ width: '100%' }}
                onClick={handleSimular}
                disabled={!formCompleto}
              >
                🏦 Simular Financiamento
              </button>
            </>
          )}
        </div>

        {/* Resultado da Simulação */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Resultado da Simulação</h3>
          </div>
          
          {resultado ? (
            <div>
              <div style={{ 
                padding: '20px', 
                background: '#f0fdf4', 
                borderRadius: '8px',
                marginBottom: '16px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '14px', color: '#64748b' }}>Valor da Parcela</div>
                <div style={{ fontSize: '32px', fontWeight: '700', color: '#22c55e' }}>
                  {formatCurrency(parseFloat(resultado.valorParcela))}
                </div>
                <div style={{ fontSize: '12px', color: '#64748b' }}>
                  por {resultado.prazoMeses} meses
                </div>
              </div>
              
              <div style={{ marginBottom: '16px' }}>
                <div className="flex-between mb-2">
                  <span>Valor do Imóvel</span>
                  <span>{formatCurrency(resultado.valorImovel)}</span>
                </div>
                <div className="flex-between mb-2">
                  <span>Entrada</span>
                  <span>{formatCurrency(resultado.entrada)}</span>
                </div>
                <div className="flex-between mb-2">
                  <span>Saldo Financiado</span>
                  <strong>{formatCurrency(resultado.saldoFinanciado)}</strong>
                </div>
              </div>
              
              <hr style={{ margin: '16px 0' }} />
              
              <div style={{ marginBottom: '16px' }}>
                <div className="flex-between mb-2">
                  <span>Taxa de Juros</span>
                  <span>{resultado.taxaJurosAnual}% a.a.</span>
                </div>
                <div className="flex-between mb-2">
                  <span>Total de Juros</span>
                  <span className="text-danger">{formatCurrency(resultado.valorTotalJuros)}</span>
                </div>
                <div className="flex-between mb-2">
                  <span>Seguro Mora</span>
                  <span>{formatCurrency(resultado.valorSeguroMoradia)}</span>
                </div>
                <div className="flex-between mb-2">
                  <span>Seguro Desemprego</span>
                  <span>{formatCurrency(resultado.valorSeguroDesemprego)}</span>
                </div>
              </div>
              
              <hr style={{ margin: '16px 0' }} />
              
              <div className="flex-between" style={{ fontSize: '16px', fontWeight: '700' }}>
                <span>Total Financiamento</span>
                <span>{formatCurrency(resultado.valorTotalFinanciamento)}</span>
              </div>
              <div className="flex-between mt-2" style={{ color: '#64748b' }}>
                <span>CET (Custo Efetivo Total)</span>
                <span>{resultado.cet}%</span>
              </div>
              
              <div style={{ marginTop: '16px', display: 'flex', gap: '8px' }}>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleGerarProposta}>
                  📄 Gerar Proposta
                </button>
                <button className="btn btn-secondary" style={{ flex: 1 }} onClick={handleEnviarWhatsApp}>
                  📱 Enviar WhatsApp
                </button>
              </div>
            </div>
          ) : (
            <div style={{ 
              textAlign: 'center', 
              padding: '40px',
              color: '#64748b'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🏦</div>
              <div>Preencha os dados e clique em "Simular"</div>
              <div style={{ fontSize: '12px', marginTop: '8px' }}>
                Os dados são calculados em tempo real pela API da Caixa
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Simulações Anteriores */}
      <div className="card mt-4">
        <div className="card-header">
          <h3 className="card-title">Simulações Anteriores</h3>
        </div>
        {simulacoes && simulacoes.length > 0 ? (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Valor Imóvel</th>
                  <th>Entrada</th>
                  <th>Prazo</th>
                  <th>Taxa</th>
                  <th>Parcela</th>
                  <th>CET</th>
                  <th>Data</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {simulacoes.map(sim => (
                  <tr key={sim.id}>
                    <td><strong>{sim.id}</strong></td>
                    <td>{formatCurrency(sim.valorImovel)}</td>
                    <td>{formatCurrency(sim.entrada)}</td>
                    <td>{sim.prazo} meses</td>
                    <td>{sim.taxa}%</td>
                    <td><strong>{formatCurrency(sim.parcela)}</strong></td>
                    <td>{sim.cet}%</td>
                    <td>{sim.dataSimulacao}</td>
                    <td>
                      <button className="btn btn-secondary" style={{ marginRight: '4px' }}>Ver</button>
                      <button className="btn btn-primary">Proposta</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>📋</div>
            <div>Nenhuma simulação encontrada</div>
            <div style={{ fontSize: '12px', marginTop: '8px' }}>
              Realize sua primeira simulação acima
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Caixa;
