import React, { useState, useEffect, useCallback } from 'react';
import api from '../../services/api';
import { toast, formatCurrency, SkeletonTable, Loading } from '../../components/UI';

function Contabilidade() {
  const [dre, setDre] = useState(null);
  const [balanco, setBalanco] = useState(null);
  const [lancamentos, setLancamentos] = useState(null);
  const [impostos, setImpostos] = useState(null);
  const [activeTab, setActiveTab] = useState('dre');

  const loadDre = useCallback(async () => {
    try {
      const data = await api.get('/contabilidade/dre');
      setDre(data);
    } catch (err) {
      toast(err.message, 'error');
    }
  }, []);

  const loadBalanco = useCallback(async () => {
    try {
      const data = await api.get('/contabilidade/balanco');
      setBalanco(data);
    } catch (err) {
      toast(err.message, 'error');
    }
  }, []);

  const loadLancamentos = useCallback(async () => {
    try {
      const data = await api.get('/contabilidade/lancamentos');
      setLancamentos(data);
    } catch (err) {
      toast(err.message, 'error');
    }
  }, []);

  const loadImpostos = useCallback(async () => {
    try {
      const data = await api.get('/contabilidade/impostos');
      setImpostos(data);
    } catch (err) {
      toast(err.message, 'error');
    }
  }, []);

  useEffect(() => {
    loadDre();
    loadBalanco();
  }, [loadDre, loadBalanco]);

  useEffect(() => {
    if (activeTab === 'lancamentos' && !lancamentos) loadLancamentos();
    if (activeTab === 'impostos' && !impostos) loadImpostos();
  }, [activeTab, lancamentos, impostos, loadLancamentos, loadImpostos]);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Sistema Contábil</h1>
        <p className="page-subtitle">DRE, Balanço Patrimonial e Lançamentos</p>
      </div>

      {/* Tabs */}
      <div className="card mb-4">
        <div className="flex gap-4">
          <button
            className={`btn ${activeTab === 'dre' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('dre')}
          >
            📊 DRE
          </button>
          <button
            className={`btn ${activeTab === 'balanco' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('balanco')}
          >
            📋 Balanço
          </button>
          <button
            className={`btn ${activeTab === 'lancamentos' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('lancamentos')}
          >
            📝 Lançamentos
          </button>
          <button
            className={`btn ${activeTab === 'impostos' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('impostos')}
          >
            💰 Impostos
          </button>
        </div>
      </div>

      {/* DRE */}
      {activeTab === 'dre' && (
        dre ? (
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Demonstração do Resultado do Exercício (DRE)</h3>
              <span>Período: {dre.mes}</span>
            </div>

            <div style={{ padding: '20px', background: '#f8fafc', borderRadius: '8px' }}>
              <h4 style={{ marginBottom: '16px', color: '#64748b' }}>TIGRÃO NEGÓCIOS IMOBILIÁRIOS</h4>
              <h5 style={{ marginBottom: '24px' }}>DEMONSTRAÇÃO DO RESULTADO DO EXERCÍCIO</h5>

              <div style={{ maxWidth: '500px' }}>
                <div className="flex-between mb-2">
                  <span>Receita Bruta</span>
                  <span>{formatCurrency(dre.receitaBruta)}</span>
                </div>
                <div className="flex-between mb-2" style={{ paddingLeft: '20px' }}>
                  <span>(-) Deduções da Receita</span>
                  <span className="text-danger">({formatCurrency(dre.deducoesReceita)})</span>
                </div>
                <div className="flex-between mb-2">
                  <strong>Receita Líquida</strong>
                  <strong>{formatCurrency(dre.receitaLiquida)}</strong>
                </div>

                <hr style={{ margin: '16px 0' }} />

                <div className="flex-between mb-2">
                  <span>(-) Custos dos Serviços</span>
                  <span className="text-danger">({formatCurrency(dre.custosServicos)})</span>
                </div>
                <div className="flex-between mb-2">
                  <strong>Lucro Bruto</strong>
                  <strong>{formatCurrency(dre.lucroBruto)}</strong>
                </div>

                <hr style={{ margin: '16px 0' }} />

                <div className="flex-between mb-2">
                  <span>(-) Despesas Operacionais</span>
                  <span className="text-danger">({formatCurrency(dre.despesasOperacionais)})</span>
                </div>
                <div className="flex-between mb-2">
                  <strong>Lucro Operacional</strong>
                  <strong>{formatCurrency(dre.lucroOperacional)}</strong>
                </div>

                <hr style={{ margin: '16px 0' }} />

                <div className="flex-between mb-2">
                  <span>Receitas Financeiras</span>
                  <span>{formatCurrency(dre.receitasFinanceiras)}</span>
                </div>
                <div className="flex-between mb-2">
                  <span>(-) Despesas Financeiras</span>
                  <span className="text-danger">({formatCurrency(dre.despesasFinanceiras)})</span>
                </div>

                <hr style={{ margin: '16px 0' }} />

                <div className="flex-between mb-2">
                  <strong>Lucro Antes do IR</strong>
                  <strong>{formatCurrency(dre.lucroAntesIr)}</strong>
                </div>

                <hr style={{ margin: '16px 0' }} />

                <div className="flex-between mb-2">
                  <span>(-) IRPJ (15%)</span>
                  <span className="text-danger">({formatCurrency(dre.irpj)})</span>
                </div>
                <div className="flex-between mb-2">
                  <span>(-) CSLL (9%)</span>
                  <span className="text-danger">({formatCurrency(dre.csll)})</span>
                </div>

                <hr style={{ margin: '16px 0' }} />

                <div className="flex-between" style={{ fontSize: '18px', fontWeight: '700' }}>
                  <span>LUCRO LÍQUIDO DO EXERCÍCIO</span>
                  <span className="text-success">{formatCurrency(dre.lucroLiquido)}</span>
                </div>
                <div className="flex-between mt-2" style={{ color: '#64748b' }}>
                  <span>Margem Líquida</span>
                  <span>{dre.margemLiquida}%</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <Loading text="Carregando DRE..." />
        )
      )}

      {/* Balanço Patrimonial */}
      {activeTab === 'balanco' && (
        balanco ? (
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Balanço Patrimonial</h3>
              <span>Data: {balanco.data}</span>
            </div>

            <div className="grid-2" style={{ gap: '32px' }}>
              {/* Ativo */}
              <div>
                <h4 style={{ marginBottom: '16px', color: '#2563eb' }}>ATIVO</h4>

                <div style={{ marginBottom: '16px' }}>
                  <h5 style={{ marginBottom: '8px', color: '#64748b' }}>Ativo Circulante</h5>
                  <div className="flex-between mb-2">
                    <span style={{ paddingLeft: '20px' }}>Caixa & Bancos</span>
                    <span>{formatCurrency(balanco.ativo.circulante.caixa)}</span>
                  </div>
                  <div className="flex-between mb-2">
                    <span style={{ paddingLeft: '20px' }}>Contas a Receber</span>
                    <span>{formatCurrency(balanco.ativo.circulante.contasReceber)}</span>
                  </div>
                  <div className="flex-between mb-2">
                    <span style={{ paddingLeft: '20px' }}>Estoques</span>
                    <span>{formatCurrency(balanco.ativo.circulante.estoque)}</span>
                  </div>
                  <div className="flex-between" style={{ fontWeight: '600' }}>
                    <span>Total Ativo Circulante</span>
                    <span>{formatCurrency(balanco.ativo.circulante.total)}</span>
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <h5 style={{ marginBottom: '8px', color: '#64748b' }}>Ativo Não Circulante</h5>
                  <div className="flex-between mb-2">
                    <span style={{ paddingLeft: '20px' }}>Imobilizado</span>
                    <span>{formatCurrency(balanco.ativo.naoCirculante.imobilizado)}</span>
                  </div>
                  <div className="flex-between mb-2">
                    <span style={{ paddingLeft: '20px' }}>Intangível</span>
                    <span>{formatCurrency(balanco.ativo.naoCirculante.intangivel)}</span>
                  </div>
                  <div className="flex-between" style={{ fontWeight: '600' }}>
                    <span>Total Ativo Não Circulante</span>
                    <span>{formatCurrency(balanco.ativo.naoCirculante.total)}</span>
                  </div>
                </div>

                <hr style={{ margin: '16px 0' }} />
                <div className="flex-between" style={{ fontSize: '16px', fontWeight: '700' }}>
                  <span>TOTAL DO ATIVO</span>
                  <span>{formatCurrency(balanco.ativo.total)}</span>
                </div>
              </div>

              {/* Passivo */}
              <div>
                <h4 style={{ marginBottom: '16px', color: '#ef4444' }}>PASSIVO</h4>

                <div style={{ marginBottom: '16px' }}>
                  <h5 style={{ marginBottom: '8px', color: '#64748b' }}>Passivo Circulante</h5>
                  <div className="flex-between mb-2">
                    <span style={{ paddingLeft: '20px' }}>Contas a Pagar</span>
                    <span>{formatCurrency(balanco.passivo.circulante.contasPagar)}</span>
                  </div>
                  <div className="flex-between mb-2">
                    <span style={{ paddingLeft: '20px' }}>Obrigações Fiscais</span>
                    <span>{formatCurrency(balanco.passivo.circulante.obrigacoesFiscais)}</span>
                  </div>
                  <div className="flex-between" style={{ fontWeight: '600' }}>
                    <span>Total Passivo Circulante</span>
                    <span>{formatCurrency(balanco.passivo.circulante.total)}</span>
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <h5 style={{ marginBottom: '8px', color: '#64748b' }}>Passivo Não Circulante</h5>
                  <div className="flex-between mb-2">
                    <span style={{ paddingLeft: '20px' }}>Empréstimos LP</span>
                    <span>{formatCurrency(balanco.passivo.naoCirculante.emprestimos)}</span>
                  </div>
                  <div className="flex-between" style={{ fontWeight: '600' }}>
                    <span>Total Passivo Não Circulante</span>
                    <span>{formatCurrency(balanco.passivo.naoCirculante.total)}</span>
                  </div>
                </div>

                <hr style={{ margin: '16px 0' }} />
                <div className="flex-between" style={{ fontSize: '16px', fontWeight: '700', marginBottom: '24px' }}>
                  <span>TOTAL DO PASSIVO</span>
                  <span>{formatCurrency(balanco.passivo.total)}</span>
                </div>

                <h4 style={{ marginBottom: '16px', color: '#22c55e' }}>PATRIMÔNIO LÍQUIDO</h4>
                <div className="flex-between mb-2">
                  <span style={{ paddingLeft: '20px' }}>Capital Social</span>
                  <span>{formatCurrency(balanco.patrimonioLiquido.capitalSocial)}</span>
                </div>
                <div className="flex-between mb-2">
                  <span style={{ paddingLeft: '20px' }}>Lucros Acumulados</span>
                  <span>{formatCurrency(balanco.patrimonioLiquido.lucrosAcumulados)}</span>
                </div>
                <div className="flex-between mb-2">
                  <span style={{ paddingLeft: '20px' }}>Lucro do Exercício</span>
                  <span>{formatCurrency(balanco.patrimonioLiquido.lucroExercicio)}</span>
                </div>
                <div className="flex-between" style={{ fontWeight: '600' }}>
                  <span>Total Patrimônio Líquido</span>
                  <span>{formatCurrency(balanco.patrimonioLiquido.total)}</span>
                </div>

                <hr style={{ margin: '16px 0' }} />
                <div className="flex-between" style={{ fontSize: '16px', fontWeight: '700' }}>
                  <span>TOTAL PASSIVO + PATRIMÔNIO</span>
                  <span>{formatCurrency(balanco.totalPassivoPatrimonio)}</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <Loading text="Carregando Balanço..." />
        )
      )}

      {/* Lançamentos */}
      {activeTab === 'lancamentos' && (
        lancamentos ? (
          lancamentos.length > 0 ? (
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Lançamentos Contábeis</h3>
                <button className="btn btn-primary">+ Novo Lançamento</button>
              </div>
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Data</th>
                      <th>Descrição</th>
                      <th>Valor</th>
                      <th>Tipo</th>
                      <th>Status</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lancamentos.map(lanc => (
                      <tr key={lanc.id}>
                        <td>{lanc.data}</td>
                        <td><strong>{lanc.desc}</strong></td>
                        <td className={lanc.tipo === 'receita' ? 'text-success' : 'text-danger'}>
                          {lanc.tipo === 'receita' ? '+' : '-'} {formatCurrency(lanc.valor)}
                        </td>
                        <td>
                          <span className={`badge ${lanc.tipo === 'receita' ? 'badge-fechado' : 'badge-pendente'}`}>
                            {lanc.tipo === 'receita' ? 'Receita' : 'Despesa'}
                          </span>
                        </td>
                        <td>
                          <span className={`badge badge-${lanc.status}`}>
                            {lanc.status.charAt(0).toUpperCase() + lanc.status.slice(1)}
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-secondary">Ver</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Lançamentos Contábeis</h3>
                <button className="btn btn-primary">+ Novo Lançamento</button>
              </div>
              <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>
                Nenhum lançamento contábil encontrado.
              </div>
            </div>
          )
        ) : (
          <SkeletonTable rows={5} />
        )
      )}

      {/* Impostos */}
      {activeTab === 'impostos' && (
        impostos ? (
          impostos.length > 0 ? (
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Impostos a Pagar</h3>
              </div>
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Imposto</th>
                      <th>Valor</th>
                      <th>Vencimento</th>
                      <th>Guia</th>
                      <th>Status</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {impostos.map((imp, idx) => (
                      <tr key={imp.id ?? idx}>
                        <td><strong>{imp.nome}</strong></td>
                        <td>{formatCurrency(imp.valor)}</td>
                        <td>{imp.vencto}</td>
                        <td>{imp.guia}</td>
                        <td><span className={`badge ${imp.status === 'pago' ? 'badge-fechado' : 'badge-pendente'}`}>
                          {imp.status ? (imp.status.charAt(0).toUpperCase() + imp.status.slice(1)) : 'Pendente'}
                        </span></td>
                        <td>
                          <button className="btn btn-primary" style={{ marginRight: '4px' }}>Gerar Guia</button>
                          <button className="btn btn-secondary">Pagar</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div style={{ marginTop: '16px', padding: '16px', background: '#fef3c7', borderRadius: '8px' }}>
                  <strong>Total de Impostos: {formatCurrency(impostos.reduce((sum, i) => sum + Number(i.valor), 0))}</strong>
                  <p style={{ fontSize: '12px', color: '#92400e', marginTop: '4px' }}>
                    Próximo vencimento: {impostos.filter(i => i.status !== 'pago').sort((a, b) => new Date(a.vencto.split('/').reverse().join('-')) - new Date(b.vencto.split('/').reverse().join('-')))[0]?.vencto ?? '—'}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Impostos a Pagar</h3>
              </div>
              <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>
                Nenhum imposto a pagar no momento.
              </div>
            </div>
          )
        ) : (
          <SkeletonTable rows={5} />
        )
      )}
    </div>
  );
}

export default Contabilidade;
