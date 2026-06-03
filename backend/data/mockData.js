// Dados mock para demonstração - Tigrão Pro Demo
// Todos os dados são fictícios para teste

module.exports = {
  // ═══════════════════════════════════════════════════════════
  // USUÁRIOS
  // ═══════════════════════════════════════════════════════════
  usuarios: [
    { id: 1, nome: 'Admin Tigrão', email: 'admin@tigrao.com', senha: '123456', cargo: 'admin', avatar: '👤' },
    { id: 2, nome: 'Carlos Corretor', email: 'carlos@tigrao.com', senha: '123456', cargo: 'corretor', avatar: '👨‍💼' },
    { id: 3, nome: 'Maria Financeiro', email: 'maria@tigrao.com', senha: '123456', cargo: 'financeiro', avatar: '👩‍💻' },
    { id: 4, nome: 'João Contador', email: 'joao@tigrao.com', senha: '123456', cargo: 'contabilidade', avatar: '📊' },
  ],

  // ═══════════════════════════════════════════════════════════
  // LEADS (CRM)
  // ═══════════════════════════════════════════════════════════
  leads: [
    { 
      id: 1, nome: 'João Silva', email: 'joao@email.com', telefone: '(11) 99999-1111',
      status: 'lead', origem: 'Instagram', interesse: 'Apartamento 2 quartos',
      orcamento: 350000, corretorId: 2, observacoes: 'Primeiro contato, muito interessado',
      criadoEm: '2026-05-10', atualizadoEm: '2026-05-15'
    },
    { 
      id: 2, nome: 'Maria Santos', email: 'maria@email.com', telefone: '(11) 99999-2222',
      status: 'contato', origem: 'WhatsApp', interesse: 'Casa 3 quartos',
      orcamento: 500000, corretorId: 2, observacoes: 'Enviou documentos',
      criadoEm: '2026-05-08', atualizadoEm: '2026-05-14'
    },
    { 
      id: 3, nome: 'Pedro Oliveira', email: 'pedro@email.com', telefone: '(11) 99999-3333',
      status: 'proposta', origem: 'Site', interesse: 'Terreno',
      orcamento: 200000, corretorId: 2, observacoes: 'Proposta enviada, aguardando resposta',
      criadoEm: '2026-05-05', atualizadoEm: '2026-05-12'
    },
    { 
      id: 4, nome: 'Ana Costa', email: 'ana@email.com', telefone: '(11) 99999-4444',
      status: 'negociacao', origem: 'Indicação', interesse: 'Apartamento 3 quartos',
      orcamento: 450000, corretorId: 2, observacoes: 'Negociando valores',
      criadoEm: '2026-05-01', atualizadoEm: '2026-05-10'
    },
    { 
      id: 5, nome: 'Lucas Ferreira', email: 'lucas@email.com', telefone: '(11) 99999-5555',
      status: 'fechado', origem: 'Facebook', interesse: 'Casa 2 quartos',
      orcamento: 380000, corretorId: 2, observacoes: 'Venda fechada!',
      criadoEm: '2026-04-20', atualizadoEm: '2026-05-08'
    },
    { 
      id: 6, nome: 'Juliana Lima', email: 'juliana@email.com', telefone: '(11) 99999-6666',
      status: 'lead', origem: 'Instagram', interesse: 'Studio',
      orcamento: 250000, corretorId: 2, observacoes: 'Primeiro contato',
      criadoEm: '2026-05-14', atualizadoEm: '2026-05-14'
    },
    // Leads históricos (Mar/Abr)
    { 
      id: 7, nome: 'Roberto Almeida', email: 'roberto@email.com', telefone: '(11) 99999-7777',
      status: 'lead', origem: 'Site', interesse: 'Casa 4 quartos',
      orcamento: 600000, corretorId: 2, observacoes: 'Buscando financiamento',
      criadoEm: '2026-04-01', atualizadoEm: '2026-04-10'
    },
    { 
      id: 8, nome: 'Fernanda Costa', email: 'fernanda@email.com', telefone: '(11) 99999-8888',
      status: 'contato', origem: 'WhatsApp', interesse: 'Apartamento 2 quartos',
      orcamento: 320000, corretorId: 2, observacoes: 'Já visitou 3 imóveis',
      criadoEm: '2026-04-05', atualizadoEm: '2026-04-18'
    },
    { 
      id: 9, nome: 'Marcos Paulo', email: 'marcos@email.com', telefone: '(11) 99999-9999',
      status: 'lead', origem: 'Instagram', interesse: 'Terreno',
      orcamento: 180000, corretorId: 2, observacoes: 'Primeiro contato via direct',
      criadoEm: '2026-03-20', atualizadoEm: '2026-03-22'
    },
    { 
      id: 10, nome: 'Patrícia Oliveira', email: 'patricia@email.com', telefone: '(11) 98888-0000',
      status: 'proposta', origem: 'Indicação', interesse: 'Casa 3 quartos',
      orcamento: 500000, corretorId: 2, observacoes: 'Proposta em análise',
      criadoEm: '2026-03-15', atualizadoEm: '2026-04-05'
    },
  ],

  // ═══════════════════════════════════════════════════════════
  // IMÓVEIS
  // ═══════════════════════════════════════════════════════════
  imoveis: [
    { 
      id: 1, nome: 'Residencial Iturama', tipo: 'Apartamento', endereco: 'Rua Minas Gerais, 123 - Centro',
      quartos: 2, banheiros: 1, vagas: 1, area: 65, valor: 285000, status: 'disponivel',
      empreendimento: 'Residencial Iturama', lat: -19.7273, lng: -50.1935,
      fotos: [], destaque: true, dataCadastro: '2026-01-15'
    },
    { 
      id: 2, nome: 'Casa Jardim América', tipo: 'Casa', endereco: 'Av. Brasil, 456 - Jardim América',
      quartos: 3, banheiros: 2, vagas: 2, area: 120, valor: 420000, status: 'disponivel',
      empreendimento: 'Jardim América', lat: -19.7320, lng: -50.1900,
      fotos: [], destaque: true, dataCadastro: '2026-02-20'
    },
    { 
      id: 3, nome: 'Terreno Lote 15', tipo: 'Terreno', endereco: 'Estrada da Fazenda, 789 - Zona Rural',
      quartos: 0, banheiros: 0, vagas: 0, area: 300, valor: 160000, status: 'disponivel',
      empreendimento: 'Loteamento Rio Grande', lat: -19.7450, lng: -50.2100,
      fotos: [], destaque: false, dataCadastro: '2026-03-01'
    },
    { 
      id: 4, nome: 'Apartamento Centro', tipo: 'Apartamento', endereco: 'Praça Matriz, 100 - Centro',
      quartos: 3, banheiros: 2, vagas: 2, area: 95, valor: 380000, status: 'reservado',
      empreendimento: 'Residencial Iturama', lat: -19.7255, lng: -50.1950,
      fotos: [], destaque: true, dataCadastro: '2026-01-10'
    },
    { 
      id: 5, nome: 'Sítio Recanto Verde', tipo: 'Casa', endereco: 'Estrada do Turismo, Km 5 - Zona Rural',
      quartos: 2, banheiros: 2, vagas: 2, area: 100, valor: 320000, status: 'vendido',
      empreendimento: 'Chácaras Iturama', lat: -19.7400, lng: -50.1800,
      fotos: [], destaque: false, dataCadastro: '2025-11-01'
    },
  ],

  // ═══════════════════════════════════════════════════════════
  // PROPOSTAS
  // ═══════════════════════════════════════════════════════════
  propostas: [
    { 
      id: 1, leadId: 3, imovelId: 3, valor: 185000, entrada: 37000,
      prazo: 120, parcela: 1850, status: 'pendente',
      criadoEm: '2026-05-12', validade: '2026-06-12'
    },
    { 
      id: 2, leadId: 4, imovelId: 4, valor: 430000, entrada: 86000,
      prazo: 180, parcela: 3200, status: 'aceita',
      criadoEm: '2026-05-10', validade: '2026-06-10'
    },
    { 
      id: 3, leadId: 7, imovelId: 2, valor: 580000, entrada: 116000,
      prazo: 240, parcela: 3200, status: 'pendente',
      criadoEm: '2026-04-10', validade: '2026-05-10'
    },
    { 
      id: 4, leadId: 10, imovelId: 2, valor: 490000, entrada: 98000,
      prazo: 180, parcela: 3100, status: 'recusada',
      criadoEm: '2026-03-25', validade: '2026-04-25'
    },
  ],

  // ═══════════════════════════════════════════════════════════
  // FINANCIAMENTOS (Caixa)
  // ═══════════════════════════════════════════════════════════
  financiamentos: [
    { 
      id: 1, leadId: 5, imovelId: 5, propostaId: null,
      valorImovel: 380000, entrada: 76000, saldoFinanciado: 304000,
      prazo: 180, taxa: 8.5, parcela: 2850,
      status: 'aprovado', contrato: 'CEF-2026-001',
      dataAprovacao: '2026-05-05', dataLiberacao: '2026-05-08'
    },
    { 
      id: 2, leadId: 3, imovelId: 3, propostaId: 1,
      valorImovel: 185000, entrada: 37000, saldoFinanciado: 148000,
      prazo: 120, taxa: 8.0, parcela: 1850,
      status: 'analise', contrato: null,
      dataAprovacao: null, dataLiberacao: null
    },
  ],

  // ═══════════════════════════════════════════════════════════
  // PARCELAS
  // ═══════════════════════════════════════════════════════════
  parcelas: [
    { id: 1, financiamentoId: 1, numero: 1, valor: 2850, dataVencimento: '2026-06-08', status: 'pendente' },
    { id: 2, financiamentoId: 1, numero: 2, valor: 2850, dataVencimento: '2026-07-08', status: 'pendente' },
    { id: 3, financiamentoId: 1, numero: 3, valor: 2850, dataVencimento: '2026-08-08', status: 'pendente' },
    { id: 4, financiamentoId: 1, numero: 4, valor: 2850, dataVencimento: '2026-09-08', status: 'pendente' },
    { id: 5, financiamentoId: 1, numero: 5, valor: 2850, dataVencimento: '2026-10-08', status: 'pendente' },
  ],

  // ═══════════════════════════════════════════════════════════
  // LANÇAMENTOS CONTÁBEIS
  // ═══════════════════════════════════════════════════════════
  lancamentos: [
    { 
      id: 1, data: '2026-05-08', descricao: 'Venda imóvel Casa Bosque - Lucas Ferreira',
      valor: 380000, tipo: 'receita', status: 'confirmado'
    },
    { 
      id: 2, data: '2026-05-08', descricao: 'Comissão corretor Carlos - 5%',
      valor: 19000, tipo: 'despesa', status: 'confirmado'
    },
    { 
      id: 3, data: '2026-05-10', descricao: 'Aluguel escritório',
      valor: 3500, tipo: 'despesa', status: 'confirmado'
    },
    { 
      id: 4, data: '2026-05-12', descricao: 'Marketing Instagram',
      valor: 2000, tipo: 'despesa', status: 'confirmado'
    },
    { 
      id: 5, data: '2026-05-15', descricao: 'Salários equipe',
      valor: 15000, tipo: 'despesa', status: 'confirmado'
    },
    { 
      id: 6, data: '2026-05-18', descricao: 'Energia elétrica',
      valor: 450, tipo: 'despesa', status: 'pendente'
    },
    // Lançamentos Abril 2026
    { 
      id: 7, data: '2026-04-15', descricao: 'Venda lote A-02 - Residencial Iturama',
      valor: 325000, tipo: 'receita', status: 'confirmado'
    },
    { 
      id: 8, data: '2026-04-16', descricao: 'Comissão corretor 5% - lote A-02',
      valor: 16250, tipo: 'despesa', status: 'confirmado'
    },
    { 
      id: 9, data: '2026-04-05', descricao: 'Aluguel escritório',
      valor: 3500, tipo: 'despesa', status: 'confirmado'
    },
    { 
      id: 10, data: '2026-04-15', descricao: 'Salários equipe',
      valor: 15000, tipo: 'despesa', status: 'confirmado'
    },
    { 
      id: 11, data: '2026-04-25', descricao: 'Material de construção - Residencial Iturama',
      valor: 45000, tipo: 'despesa', status: 'confirmado'
    },
    { 
      id: 12, data: '2026-04-10', descricao: 'Marketing Instagram',
      valor: 2000, tipo: 'despesa', status: 'confirmado'
    },
    // Lançamentos Março 2026
    { 
      id: 13, data: '2026-03-05', descricao: 'Venda lote S-02 - Loteamento Rio Grande',
      valor: 165000, tipo: 'receita', status: 'confirmado'
    },
    { 
      id: 14, data: '2026-03-06', descricao: 'Comissão corretor 5% - lote S-02',
      valor: 8250, tipo: 'despesa', status: 'confirmado'
    },
    { 
      id: 15, data: '2026-03-05', descricao: 'Aluguel escritório',
      valor: 3500, tipo: 'despesa', status: 'confirmado'
    },
    { 
      id: 16, data: '2026-03-15', descricao: 'Salários equipe',
      valor: 15000, tipo: 'despesa', status: 'confirmado'
    },
    { 
      id: 17, data: '2026-03-20', descricao: 'Marketing digital',
      valor: 2000, tipo: 'despesa', status: 'confirmado'
    },
    { 
      id: 18, data: '2026-03-25', descricao: 'Manutenção equipamentos',
      valor: 3200, tipo: 'despesa', status: 'confirmado'
    },
  ],

  // ═══════════════════════════════════════════════════════════
  // MENSAGENS WHATSAPP (Simuladas)
  // ═══════════════════════════════════════════════════════════
  mensagensWhatsApp: [
    { 
      id: 1, leadId: 1, direcao: 'recebida', conteudo: 'Olá! Vi o apartamento no Instagram, ainda está disponível?',
      data: '2026-05-10 14:30', status: 'lida'
    },
    { 
      id: 2, leadId: 1, direcao: 'enviada', conteudo: 'Olá João! Sim, está disponível. Posso te enviar mais fotos?',
      data: '2026-05-10 14:35', status: 'entregue'
    },
    { 
      id: 3, leadId: 1, direcao: 'recebida', conteudo: 'Sim por favor! E qual o valor?',
      data: '2026-05-10 14:40', status: 'lida'
    },
    { 
      id: 4, leadId: 1, direcao: 'enviada', conteudo: 'O valor é R$ 350.000. Posso simular um financiamento para você na Caixa!',
      data: '2026-05-10 14:45', status: 'entregue'
    },
    { 
      id: 5, leadId: 2, direcao: 'recebida', conteudo: 'Bom dia! Quero saber sobre as casas',
      data: '2026-05-12 09:00', status: 'lida'
    },
    { 
      id: 6, leadId: 2, direcao: 'enviada', conteudo: 'Bom dia Maria! Temos ótimas opções. Qual sua necessidade?',
      data: '2026-05-12 09:05', status: 'entregue'
    },
    // Mensagens históricas
    { 
      id: 7, leadId: 7, direcao: 'recebida', conteudo: 'Olá, vi o site de vocês. Tenho interesse em casas grandes.',
      data: '2026-04-01 10:00', status: 'lida'
    },
    { 
      id: 8, leadId: 7, direcao: 'enviada', conteudo: 'Olá Roberto! Temos ótimas casas com 4 quartos. Posso te enviar o catálogo?',
      data: '2026-04-01 10:05', status: 'entregue'
    },
    { 
      id: 9, leadId: 8, direcao: 'recebida', conteudo: 'Boa tarde! Já visitei 3 apartamentos e quero ver mais opções.',
      data: '2026-04-08 14:00', status: 'lida'
    },
    { 
      id: 10, leadId: 8, direcao: 'enviada', conteudo: 'Boa tarde Fernanda! Temos um novo lançamento na região central.',
      data: '2026-04-08 14:05', status: 'entregue'
    },
    { 
      id: 11, leadId: 10, direcao: 'recebida', conteudo: 'Gostei da casa mas achei o valor salgado. Tem margem?',
      data: '2026-03-25 16:30', status: 'lida'
    },
    { 
      id: 12, leadId: 10, direcao: 'enviada', conteudo: 'Olá Patrícia! Posso conversar com o proprietário. Qual seria sua proposta?',
      data: '2026-03-25 16:35', status: 'entregue'
    },
  ],

  // ═══════════════════════════════════════════════════════════
  // SIMULAÇÕES CAIXA
  // ═══════════════════════════════════════════════════════════
  simulacoesCaixa: [
    { 
      id: 'SIM-001', valorImovel: 350000, entrada: 70000, prazo: 120,
      taxa: 8.5, parcela: 3250, totalJuros: 40000, cet: 9.8,
      dataSimulacao: '2026-05-15', status: 'valida'
    },
    { 
      id: 'SIM-002', valorImovel: 500000, entrada: 100000, prazo: 180,
      taxa: 8.5, parcela: 3850, totalJuros: 68000, cet: 9.8,
      dataSimulacao: '2026-05-14', status: 'valida'
    },
    { 
      id: 'SIM-003', valorImovel: 580000, entrada: 116000, prazo: 240,
      taxa: 9.0, parcela: 3200, totalJuros: 82000, cet: 10.2,
      dataSimulacao: '2026-04-10', status: 'valida'
    },
    { 
      id: 'SIM-004', valorImovel: 165000, entrada: 33000, prazo: 120,
      taxa: 8.0, parcela: 1450, totalJuros: 22000, cet: 9.2,
      dataSimulacao: '2026-03-05', status: 'expirada'
    },
  ],

  // ═══════════════════════════════════════════════════════════
  // EMPREENDIMENTOS (com coordenadas)
  // ═══════════════════════════════════════════════════════════
  empreendimentos: [
    { id: 1, nome: 'Residencial Iturama', localizacao: 'Centro', totalLotes: 20, vendidos: 12, valorMedio: 285000,
      lat: -19.7273, lng: -50.1935, endereco: 'Rua Minas Gerais, 1000 - Centro' },
    { id: 2, nome: 'Loteamento Rio Grande', localizacao: 'Zona Rural', totalLotes: 50, vendidos: 18, valorMedio: 160000,
      lat: -19.7450, lng: -50.2100, endereco: 'Estrada da Fazenda, s/n - Zona Rural' },
    { id: 3, nome: 'Jardim América', localizacao: 'Bairro Novo', totalLotes: 15, vendidos: 10, valorMedio: 380000,
      lat: -19.7320, lng: -50.1900, endereco: 'Av. Brasil, 500 - Jardim América' },
  ],

  // ═══════════════════════════════════════════════════════════
  // TERRENOS (lotes individuais com coordenadas)
  // ═══════════════════════════════════════════════════════════
  terrenos: [
    { id: 1, empreendimentoId: 1, lote: 'A-01', status: 'disponivel', area: 250, valor: 260000,
      lat: -19.7275, lng: -50.1940, quadra: 'A' },
    { id: 2, empreendimentoId: 1, lote: 'A-02', status: 'vendido', area: 250, valor: 265000,
      lat: -19.7278, lng: -50.1942, quadra: 'A', comprador: 'João Silva', dataVenda: '2026-04-15' },
    { id: 3, empreendimentoId: 1, lote: 'A-03', status: 'vendido', area: 300, valor: 280000,
      lat: -19.7278, lng: -50.1937, quadra: 'A', comprador: 'Maria Santos', dataVenda: '2026-05-01' },
    { id: 4, empreendimentoId: 1, lote: 'B-01', status: 'construcao', area: 280, valor: 275000,
      lat: -19.7280, lng: -50.1945, quadra: 'B', comprador: 'Pedro Oliveira', dataVenda: '2026-03-10', obraInicio: '2026-04-01' },
    { id: 5, empreendimentoId: 1, lote: 'B-02', status: 'disponivel', area: 280, valor: 270000,
      lat: -19.7282, lng: -50.1943, quadra: 'B' },
    { id: 6, empreendimentoId: 2, lote: 'S-01', status: 'disponivel', area: 500, valor: 150000,
      lat: -19.7455, lng: -50.2110, quadra: 'Sul' },
    { id: 7, empreendimentoId: 2, lote: 'S-02', status: 'vendido', area: 450, valor: 145000,
      lat: -19.7458, lng: -50.2115, quadra: 'Sul', comprador: 'Ana Costa', dataVenda: '2026-04-20' },
    { id: 8, empreendimentoId: 2, lote: 'S-03', status: 'construcao', area: 600, valor: 165000,
      lat: -19.7460, lng: -50.2108, quadra: 'Sul', comprador: 'Lucas Ferreira', dataVenda: '2026-02-15', obraInicio: '2026-03-01' },
    { id: 9, empreendimentoId: 3, lote: 'M-01', status: 'vendido', area: 350, valor: 360000,
      lat: -19.7325, lng: -50.1905, quadra: 'América', comprador: 'Juliana Lima', dataVenda: '2026-05-05' },
    { id: 10, empreendimentoId: 3, lote: 'M-02', status: 'disponivel', area: 380, valor: 375000,
      lat: -19.7328, lng: -50.1908, quadra: 'América' },
    { id: 11, empreendimentoId: 3, lote: 'M-03', status: 'construcao', area: 320, valor: 350000,
      lat: -19.7330, lng: -50.1903, quadra: 'América', comprador: 'Carlos Santos', dataVenda: '2026-01-10', obraInicio: '2026-02-01' },
  ],

  // ═══════════════════════════════════════════════════════════
  // FLUXO DE CAIXA
  // ═══════════════════════════════════════════════════════════
  fluxoCaixa: [
    { data: '2026-03-01', entrada: 0, saida: 0, saldo: 285000 },
    { data: '2026-03-05', entrada: 165000, saida: 0, saldo: 450000 },
    { data: '2026-03-06', entrada: 0, saida: 8250, saldo: 441750 },
    { data: '2026-03-10', entrada: 0, saida: 3500, saldo: 438250 },
    { data: '2026-03-15', entrada: 0, saida: 15000, saldo: 423250 },
    { data: '2026-03-20', entrada: 0, saida: 2000, saldo: 421250 },
    { data: '2026-03-25', entrada: 0, saida: 3200, saldo: 418050 },
    { data: '2026-04-01', entrada: 0, saida: 0, saldo: 418050 },
    { data: '2026-04-05', entrada: 0, saida: 3500, saldo: 414550 },
    { data: '2026-04-08', entrada: 0, saida: 0, saldo: 414550 },
    { data: '2026-04-10', entrada: 0, saida: 2000, saldo: 412550 },
    { data: '2026-04-15', entrada: 325000, saida: 15000, saldo: 722550 },
    { data: '2026-04-16', entrada: 0, saida: 16250, saldo: 706300 },
    { data: '2026-04-25', entrada: 0, saida: 45000, saldo: 661300 },
    { data: '2026-05-01', entrada: 0, saida: 0, saldo: 661300 },
    { data: '2026-05-08', entrada: 380000, saida: 0, saldo: 1041300 },
    { data: '2026-05-10', entrada: 0, saida: 19000, saldo: 1022300 },
    { data: '2026-05-12', entrada: 0, saida: 3500, saldo: 1018800 },
    { data: '2026-05-15', entrada: 0, saida: 15000, saldo: 1003800 },
    { data: '2026-05-18', entrada: 0, saida: 0, saldo: 1003800 },
  ],

  // ═══════════════════════════════════════════════════════════
  // CONTAS A RECEBER
  // ═══════════════════════════════════════════════════════════
  contasReceber: [
    { id: 1, cliente: 'Lucas Ferreira', descricao: 'Parcela 1/18', valor: 2850, vencimento: '2026-06-08', status: 'pendente' },
    { id: 2, cliente: 'Lucas Ferreira', descricao: 'Parcela 2/18', valor: 2850, vencimento: '2026-07-08', status: 'pendente' },
    { id: 3, cliente: 'Pedro Oliveira', descricao: 'Entrada lote S-01', valor: 185000, vencimento: '2026-05-30', status: 'pendente' },
    { id: 4, cliente: 'Maria Santos', descricao: 'Entrada lote A-03', valor: 350000, vencimento: '2026-06-15', status: 'pendente' },
    { id: 5, cliente: 'Ana Costa', descricao: 'Entrada lote S-02', valor: 165000, vencimento: '2026-05-20', status: 'recebido' },
    { id: 6, cliente: 'João Silva', descricao: 'Entrada lote A-02', valor: 325000, vencimento: '2026-04-15', status: 'recebido' },
  ],

  // ═══════════════════════════════════════════════════════════
  // CONTAS A PAGAR
  // ═══════════════════════════════════════════════════════════
  contasPagar: [
    { id: 1, fornecedor: 'Imobiliária', descricao: 'Aluguel escritório', valor: 3500, vencimento: '2026-06-10', status: 'pendente' },
    { id: 2, fornecedor: 'Energia', descricao: 'Conta de luz', valor: 450, vencimento: '2026-06-05', status: 'pendente' },
    { id: 3, fornecedor: 'Internet', descricao: 'Fibra óptica', valor: 150, vencimento: '2026-06-15', status: 'pendente' },
    { id: 4, fornecedor: 'Concreteira ABC', descricao: 'Concreto FCK 25MPa', valor: 85000, vencimento: '2026-06-20', status: 'pendente' },
    { id: 5, fornecedor: 'Aluguel escritório', descricao: 'Aluguel mai/26', valor: 3500, vencimento: '2026-05-10', status: 'pago' },
    { id: 6, fornecedor: 'Salários equipe', descricao: 'Folha mai/26', valor: 25000, vencimento: '2026-05-15', status: 'pago' },
  ],

  // ═══════════════════════════════════════════════════════════
  // CONTRATOS
  // ═══════════════════════════════════════════════════════════
  contratos: [
    {
      id: 1, tipo: 'PCV', templateNome: 'Promessa de Compra e Venda',
      compradorNome: 'Lucas Ferreira', vendedorNome: 'Tigrão Construtora Ltda.',
      imovelNome: 'Sítio Recanto Verde', imovelEndereco: 'Estrada do Turismo, Km 5 - Zona Rural, Iturama/MG',
      imovelArea: '100m²', valor: 320000, valorEntrada: 64000, valorParcela: 2850,
      parcelas: 180, valorArras: 32000, status: 'assinado',
      criadoEm: '2026-05-15T10:00:00.000Z', dataAssinatura: '2026-05-18',
      conteudo: '(gerado automaticamente)',
    },
    {
      id: 2, tipo: 'VENDA_TERRENO', templateNome: 'Contrato de Venda - Terreno',
      compradorNome: 'Ana Costa', vendedorNome: 'Tigrão Construtora Ltda.',
      imovelNome: 'Lote S-02 - Loteamento Rio Grande',
      imovelEndereco: 'Estrada da Fazenda, s/n - Zona Rural, Iturama/MG',
      imovelArea: '450m²', valor: 165000, valorEntrada: 33000, valorParcela: 2450,
      parcelas: 60, loteamento: 'Loteamento Rio Grande', status: 'rascunho',
      criadoEm: '2026-05-20T14:30:00.000Z',
      conteudo: '(gerado automaticamente)',
    },
    {
      id: 3, tipo: 'VENDA_CASA', templateNome: 'Contrato de Compra e Venda - Casa',
      compradorNome: 'Maria Santos', vendedorNome: 'Tigrão Construtora Ltda.',
      imovelNome: 'Casa Jardim América', imovelEndereco: 'Av. Brasil, 456 - Jardim América, Iturama/MG',
      imovelArea: '120m²', valor: 420000, valorEntrada: 84000, valorParcela: 3500,
      parcelas: 120, financiamento: 'Caixa Econômica', escritura: 'Cartório de Iturama',
      status: 'concluido', criadoEm: '2026-05-01T08:00:00.000Z', dataAssinatura: '2026-05-05',
      conteudo: '(gerado automaticamente)',
    },
  ],

  // ═══════════════════════════════════════════════════════════
  // NOTAS FISCAIS (NFS-e)
  // ═══════════════════════════════════════════════════════════
  notasFiscais: [
    { id: 1, numero: '0001', serie: '1', tipo: 'NFS-e', tomador: 'Lucas Ferreira', tomadorCpfCnpj: '111.222.333-44', valor: 19000, iss: 950, descricao: 'Comissão de corretagem - venda Sítio Recanto Verde', dataEmissao: '2026-05-08', status: 'autorizada', codigoVerificacao: 'NFS-A1B2C3D4', chaveAcesso: '202605080001' },
    { id: 2, numero: '0002', serie: '1', tipo: 'NFS-e', tomador: 'Maria Santos', tomadorCpfCnpj: '222.333.444-55', valor: 16250, iss: 812.50, descricao: 'Comissão de corretagem - lote A-03 Aurora', dataEmissao: '2026-05-02', status: 'autorizada', codigoVerificacao: 'NFS-E5F6G7H8', chaveAcesso: '202605020002' },
    { id: 3, numero: '0003', serie: '1', tipo: 'NFS-e', tomador: 'João Silva', tomadorCpfCnpj: '333.444.555-66', valor: 325000, iss: 16250, descricao: 'Venda lote A-02 - Residencial Iturama', dataEmissao: '2026-04-15', status: 'autorizada', codigoVerificacao: 'NFS-I9J0K1L2', chaveAcesso: '202604150003' },
  ],

  // ═══════════════════════════════════════════════════════════
  // DOCUMENTOS DE CLIENTES
  // ═══════════════════════════════════════════════════════════
  documentos: [
    { id: 1, leadId: 5, tipo: 'rg', nome: 'RG Lucas Ferreira', status: 'aprovado', criadoEm: '2026-04-10', dataEntrega: '2026-04-10', observacao: 'Documento original verificado' },
    { id: 2, leadId: 5, tipo: 'cpf', nome: 'CPF Lucas Ferreira', status: 'aprovado', criadoEm: '2026-04-10', dataEntrega: '2026-04-10', observacao: '' },
    { id: 3, leadId: 5, tipo: 'comprovante_residencia', nome: 'Conta de luz - Lucas', status: 'aprovado', criadoEm: '2026-04-12', dataEntrega: '2026-04-12', observacao: '' },
    { id: 4, leadId: 5, tipo: 'certidao_onus', nome: 'Certidão ônus - Sítio', status: 'aprovado', criadoEm: '2026-04-15', dataEntrega: '2026-04-18', observacao: 'Emitida pelo CRI' },
    { id: 5, leadId: 5, tipo: 'matricula_imovel', nome: 'Matrícula do imóvel', status: 'aprovado', criadoEm: '2026-04-15', dataEntrega: '2026-04-15', observacao: '' },
    { id: 6, leadId: 5, tipo: 'iptu', nome: 'IPTU 2026 quitado', status: 'aprovado', criadoEm: '2026-04-18', dataEntrega: '2026-04-18', observacao: '' },
    { id: 7, leadId: 3, tipo: 'rg', nome: 'RG Pedro Oliveira', status: 'pendente', criadoEm: '2026-05-20', dataEntrega: null, observacao: 'Aguardando envio' },
    { id: 8, leadId: 3, tipo: 'cpf', nome: 'CPF Pedro Oliveira', status: 'pendente', criadoEm: '2026-05-20', dataEntrega: null, observacao: '' },
    { id: 9, leadId: 7, tipo: 'rg', nome: 'RG Roberto Almeida', status: 'pendente', criadoEm: '2026-06-01', dataEntrega: null, observacao: '' },
    { id: 10, leadId: 4, tipo: 'rg', nome: 'RG Ana Costa', status: 'aprovado', criadoEm: '2026-05-05', dataEntrega: '2026-05-06', observacao: '' },
    { id: 11, leadId: 4, tipo: 'cpf', nome: 'CPF Ana Costa', status: 'aprovado', criadoEm: '2026-05-05', dataEntrega: '2026-05-06', observacao: '' },
    { id: 12, leadId: 4, tipo: 'comprovante_residencia', nome: 'Conta de água - Ana', status: 'pendente', criadoEm: '2026-05-10', dataEntrega: null, observacao: 'Comprovante desatualizado' },
  ],

  // ═══════════════════════════════════════════════════════════
  // DADOS FINANCEIROS (Dashboard)
  // ═══════════════════════════════════════════════════════════
  dashboard: {
    kpis: {
      vendasMes: 12,
      receitaMes: 2400000,
      ticketMedio: 200000,
      taxaConversao: 32,
      leadsNovos: 156,
      pipeline: 34,
    },
    vendasMes: [
      { mes: 'Jan', valor: 1450000 },
      { mes: 'Fev', valor: 1680000 },
      { mes: 'Mar', valor: 1950000 },
      { mes: 'Abr', valor: 2150000 },
      { mes: 'Mai', valor: 2400000 },
    ],
    statusPipeline: [
      { status: 'Lead', quantidade: 45 },
      { status: 'Contato', quantidade: 28 },
      { status: 'Proposta', quantidade: 15 },
      { status: 'Negociação', quantidade: 8 },
      { status: 'Fechado', quantidade: 6 },
    ],
    fontesLeads: [
      { fonte: 'Instagram', quantidade: 70 },
      { fonte: 'WhatsApp', quantidade: 55 },
      { fonte: 'Site', quantidade: 20 },
      { fonte: 'Indicação', quantidade: 11 },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // FUNCIONÁRIOS (RH)
  // ═══════════════════════════════════════════════════════════
  funcionarios: [
    // ── Funcionários de Obra ──
    { id: 1, nome: 'José Alves', email: 'jose.alves@email.com', telefone: '(11) 98888-1111', cpf: '111.222.333-44',
      cargo: 'Pedreiro de Alvenaria', categoria: 'pedreiro', setor: 'obra', regimeContratacao: 'diaria',
      valorDiaria: 180, dataAdmissao: '2025-03-10', status: 'ativo', banco: 'Caixa', agencia: '001', conta: '12345-6' },
    { id: 2, nome: 'Raimundo Costa', email: 'raimundo.costa@email.com', telefone: '(11) 98888-2222', cpf: '222.333.444-55',
      cargo: 'Pedreiro de Acabamento', categoria: 'pedreiro', setor: 'obra', regimeContratacao: 'diaria',
      valorDiaria: 190, dataAdmissao: '2025-01-20', status: 'ativo', banco: 'Bradesco', agencia: '237', conta: '23456-7' },
    { id: 3, nome: 'Mestre João', email: 'mestre.joao@email.com', telefone: '(11) 98888-3333', cpf: '333.444.555-66',
      cargo: 'Mestre de Obras', categoria: 'pedreiro', setor: 'obra', regimeContratacao: 'semanal',
      valorSemana: 1800, dataAdmissao: '2024-06-01', status: 'ativo', banco: 'Itaú', agencia: '341', conta: '34567-8' },
    { id: 4, nome: 'Carlos Santos', email: 'carlos.servente@email.com', telefone: '(11) 98888-4444', cpf: '444.555.666-77',
      cargo: 'Servente Geral', categoria: 'servente', setor: 'obra', regimeContratacao: 'diaria',
      valorDiaria: 120, dataAdmissao: '2025-05-05', status: 'ativo', banco: 'Santander', agencia: '033', conta: '45678-9' },
    { id: 5, nome: 'Adilson Pereira', email: 'adilson.servente@email.com', telefone: '(11) 98888-5555', cpf: '555.666.777-88',
      cargo: 'Ajudante de Pedreiro', categoria: 'servente', setor: 'obra', regimeContratacao: 'diaria',
      valorDiaria: 110, dataAdmissao: '2025-04-12', status: 'ativo', banco: 'Caixa', agencia: '001', conta: '56789-0' },
    { id: 6, nome: 'Cláudio Silva', email: 'claudio.eletricista@email.com', telefone: '(11) 98888-6666', cpf: '666.777.888-99',
      cargo: 'Eletricista Predial', categoria: 'eletricista', setor: 'obra', regimeContratacao: 'diaria',
      valorDiaria: 200, dataAdmissao: '2025-02-15', status: 'ativo', banco: 'Bradesco', agencia: '237', conta: '67890-1' },
    { id: 7, nome: 'Francisco Lopes', email: 'chico.encanador@email.com', telefone: '(11) 98888-7777', cpf: '777.888.999-00',
      cargo: 'Encanador', categoria: 'hidraulica', setor: 'obra', regimeContratacao: 'diaria',
      valorDiaria: 190, dataAdmissao: '2024-11-01', status: 'ativo', banco: 'Itaú', agencia: '341', conta: '78901-2' },
    { id: 8, nome: 'Marcos Souza', email: 'marcos.pintor@email.com', telefone: '(11) 98888-8888', cpf: '888.999.000-11',
      cargo: 'Pintor', categoria: 'acabamento', setor: 'obra', regimeContratacao: 'diaria',
      valorDiaria: 170, dataAdmissao: '2025-06-01', status: 'ativo', banco: 'Santander', agencia: '033', conta: '89012-3' },
    { id: 9, nome: 'Antonio Oliveira', email: 'toninho.carpinteiro@email.com', telefone: '(11) 98888-9999', cpf: '999.000.111-22',
      cargo: 'Carpinteiro', categoria: 'acabamento', setor: 'obra', regimeContratacao: 'diaria',
      valorDiaria: 185, dataAdmissao: '2025-03-20', status: 'ativo', banco: 'Caixa', agencia: '001', conta: '90123-4' },
    { id: 10, nome: 'Roberto Almeida', email: 'roberto.serralheiro@email.com', telefone: '(11) 98777-1111', cpf: '111.333.555-77',
      cargo: 'Serralheiro', categoria: 'estrutura', setor: 'obra', regimeContratacao: 'diaria',
      valorDiaria: 195, dataAdmissao: '2025-01-10', status: 'ativo', banco: 'Bradesco', agencia: '237', conta: '01234-5' },
    { id: 11, nome: 'Gerson Lima', email: 'gerson.operador@email.com', telefone: '(11) 98777-2222', cpf: '222.444.666-88',
      cargo: 'Operador de Máquinas', categoria: 'operacao', setor: 'obra', regimeContratacao: 'mensal',
      valorMes: 3200, dataAdmissao: '2024-08-01', status: 'ativo', banco: 'Itaú', agencia: '341', conta: '12345-0' },
    { id: 12, nome: 'Paulo Ricardo', email: 'paulo.motorista@email.com', telefone: '(11) 98777-3333', cpf: '333.555.777-99',
      cargo: 'Motorista', categoria: 'operacao', setor: 'obra', regimeContratacao: 'mensal',
      valorMes: 2500, dataAdmissao: '2024-09-10', status: 'ativo', banco: 'Santander', agencia: '033', conta: '23456-1' },
    { id: 13, nome: 'Arnaldo Nogueira', email: 'arnaldo.armador@email.com', telefone: '(11) 98777-4444', cpf: '444.666.888-00',
      cargo: 'Armador de Ferragem', categoria: 'estrutura', setor: 'obra', regimeContratacao: 'diaria',
      valorDiaria: 200, dataAdmissao: '2025-03-05', status: 'ativo', banco: 'Caixa', agencia: '001', conta: '34567-2' },
    { id: 14, nome: 'Valdir Santos', email: 'valdir.gesseiro@email.com', telefone: '(11) 98777-5555', cpf: '555.777.999-11',
      cargo: 'Gesseiro', categoria: 'acabamento', setor: 'obra', regimeContratacao: 'diaria',
      valorDiaria: 175, dataAdmissao: '2025-05-15', status: 'ativo', banco: 'Bradesco', agencia: '237', conta: '45678-3' },

    // ── Funcionários de Escritório ──
    { id: 15, nome: 'Carla Mendes', email: 'carla.vendas@tigrao.com', telefone: '(11) 97777-1111', cpf: '111.444.777-00',
      cargo: 'Vendedora', categoria: 'vendedor', setor: 'escritorio', regimeContratacao: 'mensal',
      valorMes: 4500, dataAdmissao: '2024-01-15', status: 'ativo', banco: 'Itaú', agencia: '341', conta: '56789-4' },
    { id: 16, nome: 'Thiago Martins', email: 'thiago.vendas@tigrao.com', telefone: '(11) 97777-2222', cpf: '222.555.888-11',
      cargo: 'Vendedor', categoria: 'vendedor', setor: 'escritorio', regimeContratacao: 'mensal',
      valorMes: 4800, dataAdmissao: '2024-03-01', status: 'ativo', banco: 'Santander', agencia: '033', conta: '67890-5' },
    { id: 17, nome: 'Fernanda Oliveira', email: 'fernanda.atendimento@tigrao.com', telefone: '(11) 97777-3333', cpf: '333.666.999-22',
      cargo: 'Atendente', categoria: 'atendente', setor: 'escritorio', regimeContratacao: 'mensal',
      valorMes: 2200, dataAdmissao: '2024-05-20', status: 'ativo', banco: 'Caixa', agencia: '001', conta: '78901-6' },
    { id: 18, nome: 'Luciana Braga', email: 'luciana.adm@tigrao.com', telefone: '(11) 97777-4444', cpf: '444.777.000-33',
      cargo: 'Auxiliar Administrativo', categoria: 'adm', setor: 'escritorio', regimeContratacao: 'mensal',
      valorMes: 2800, dataAdmissao: '2024-04-10', status: 'ativo', banco: 'Bradesco', agencia: '237', conta: '89012-7' },
    { id: 19, nome: 'Ricardo Farias', email: 'ricardo.financeiro@tigrao.com', telefone: '(11) 97777-5555', cpf: '555.888.111-44',
      cargo: 'Analista Financeiro', categoria: 'financeiro', setor: 'escritorio', regimeContratacao: 'mensal',
      valorMes: 5200, dataAdmissao: '2024-02-01', status: 'ativo', banco: 'Itaú', agencia: '341', conta: '90123-8' },
    { id: 20, nome: 'Sônia Dias', email: 'sonia.secretaria@tigrao.com', telefone: '(11) 97777-6666', cpf: '666.999.222-55',
      cargo: 'Secretária', categoria: 'adm', setor: 'escritorio', regimeContratacao: 'mensal',
      valorMes: 2600, dataAdmissao: '2024-07-01', status: 'ativo', banco: 'Santander', agencia: '033', conta: '01234-9' },
  ],

  // ═══════════════════════════════════════════════════════════
  // PAGAMENTOS DE FUNCIONÁRIOS
  // ═══════════════════════════════════════════════════════════
  pagamentosFuncionarios: [
    { id: 1, funcionarioId: 1, periodoInicio: '2026-05-19', periodoFim: '2026-05-25',
      tipo: 'diaria', diasTrabalhados: 5, valorBruto: 900, descontos: 45, valorLiquido: 855, status: 'pago', dataPagamento: '2026-05-26' },
    { id: 2, funcionarioId: 2, periodoInicio: '2026-05-19', periodoFim: '2026-05-25',
      tipo: 'diaria', diasTrabalhados: 4, valorBruto: 760, descontos: 38, valorLiquido: 722, status: 'pago', dataPagamento: '2026-05-26' },
    { id: 3, funcionarioId: 3, periodoInicio: '2026-05-19', periodoFim: '2026-05-25',
      tipo: 'semanal', diasTrabalhados: 5, valorBruto: 1800, descontos: 90, valorLiquido: 1710, status: 'pago', dataPagamento: '2026-05-26' },
    { id: 4, funcionarioId: 4, periodoInicio: '2026-05-19', periodoFim: '2026-05-25',
      tipo: 'diaria', diasTrabalhados: 5, valorBruto: 600, descontos: 30, valorLiquido: 570, status: 'pago', dataPagamento: '2026-05-26' },
    { id: 5, funcionarioId: 5, periodoInicio: '2026-05-19', periodoFim: '2026-05-25',
      tipo: 'diaria', diasTrabalhados: 5, valorBruto: 550, descontos: 27, valorLiquido: 523, status: 'pago', dataPagamento: '2026-05-26' },
    { id: 6, funcionarioId: 6, periodoInicio: '2026-05-19', periodoFim: '2026-05-25',
      tipo: 'diaria', diasTrabalhados: 5, valorBruto: 1000, descontos: 50, valorLiquido: 950, status: 'pago', dataPagamento: '2026-05-26' },
    { id: 7, funcionarioId: 7, periodoInicio: '2026-05-19', periodoFim: '2026-05-25',
      tipo: 'diaria', diasTrabalhados: 4, valorBruto: 760, descontos: 38, valorLiquido: 722, status: 'pago', dataPagamento: '2026-05-26' },
    { id: 8, funcionarioId: 8, periodoInicio: '2026-05-19', periodoFim: '2026-05-25',
      tipo: 'diaria', diasTrabalhados: 3, valorBruto: 510, descontos: 25, valorLiquido: 485, status: 'pago', dataPagamento: '2026-05-26' },
    { id: 9, funcionarioId: 15, periodoInicio: '2026-05-01', periodoFim: '2026-05-31',
      tipo: 'mensal', diasTrabalhados: 22, valorBruto: 4500, descontos: 675, valorLiquido: 3825, status: 'pago', dataPagamento: '2026-05-30' },
    { id: 10, funcionarioId: 16, periodoInicio: '2026-05-01', periodoFim: '2026-05-31',
      tipo: 'mensal', diasTrabalhados: 22, valorBruto: 4800, descontos: 720, valorLiquido: 4080, status: 'pago', dataPagamento: '2026-05-30' },
    { id: 11, funcionarioId: 17, periodoInicio: '2026-05-01', periodoFim: '2026-05-31',
      tipo: 'mensal', diasTrabalhados: 22, valorBruto: 2200, descontos: 330, valorLiquido: 1870, status: 'pago', dataPagamento: '2026-05-30' },
    { id: 12, funcionarioId: 18, periodoInicio: '2026-05-01', periodoFim: '2026-05-31',
      tipo: 'mensal', diasTrabalhados: 22, valorBruto: 2800, descontos: 420, valorLiquido: 2380, status: 'pago', dataPagamento: '2026-05-30' },
    { id: 13, funcionarioId: 19, periodoInicio: '2026-05-01', periodoFim: '2026-05-31',
      tipo: 'mensal', diasTrabalhados: 22, valorBruto: 5200, descontos: 780, valorLiquido: 4420, status: 'pago', dataPagamento: '2026-05-30' },
    { id: 14, funcionarioId: 11, periodoInicio: '2026-05-01', periodoFim: '2026-05-31',
      tipo: 'mensal', diasTrabalhados: 22, valorBruto: 3200, descontos: 480, valorLiquido: 2720, status: 'pago', dataPagamento: '2026-05-30' },
    { id: 15, funcionarioId: 9, periodoInicio: '2026-05-26', periodoFim: '2026-06-01',
      tipo: 'diaria', diasTrabalhados: 5, valorBruto: 925, descontos: 46, valorLiquido: 879, status: 'pendente', dataPagamento: null },
    { id: 16, funcionarioId: 13, periodoInicio: '2026-05-26', periodoFim: '2026-06-01',
      tipo: 'diaria', diasTrabalhados: 5, valorBruto: 1000, descontos: 50, valorLiquido: 950, status: 'pendente', dataPagamento: null },
    // Pagamentos Abril
    { id: 17, funcionarioId: 1, periodoInicio: '2026-04-14', periodoFim: '2026-04-20',
      tipo: 'diaria', diasTrabalhados: 5, valorBruto: 900, descontos: 45, valorLiquido: 855, status: 'pago', dataPagamento: '2026-04-21' },
    { id: 18, funcionarioId: 2, periodoInicio: '2026-04-14', periodoFim: '2026-04-20',
      tipo: 'diaria', diasTrabalhados: 5, valorBruto: 950, descontos: 47, valorLiquido: 903, status: 'pago', dataPagamento: '2026-04-21' },
    { id: 19, funcionarioId: 3, periodoInicio: '2026-04-14', periodoFim: '2026-04-20',
      tipo: 'semanal', diasTrabalhados: 5, valorBruto: 1800, descontos: 90, valorLiquido: 1710, status: 'pago', dataPagamento: '2026-04-21' },
    { id: 20, funcionarioId: 6, periodoInicio: '2026-04-14', periodoFim: '2026-04-20',
      tipo: 'diaria', diasTrabalhados: 5, valorBruto: 1000, descontos: 50, valorLiquido: 950, status: 'pago', dataPagamento: '2026-04-21' },
    { id: 21, funcionarioId: 15, periodoInicio: '2026-04-01', periodoFim: '2026-04-30',
      tipo: 'mensal', diasTrabalhados: 22, valorBruto: 4500, descontos: 675, valorLiquido: 3825, status: 'pago', dataPagamento: '2026-04-30' },
    { id: 22, funcionarioId: 16, periodoInicio: '2026-04-01', periodoFim: '2026-04-30',
      tipo: 'mensal', diasTrabalhados: 22, valorBruto: 4800, descontos: 720, valorLiquido: 4080, status: 'pago', dataPagamento: '2026-04-30' },
    // Pagamentos Março
    { id: 23, funcionarioId: 1, periodoInicio: '2026-03-10', periodoFim: '2026-03-16',
      tipo: 'diaria', diasTrabalhados: 5, valorBruto: 900, descontos: 45, valorLiquido: 855, status: 'pago', dataPagamento: '2026-03-17' },
    { id: 24, funcionarioId: 3, periodoInicio: '2026-03-10', periodoFim: '2026-03-16',
      tipo: 'semanal', diasTrabalhados: 5, valorBruto: 1800, descontos: 90, valorLiquido: 1710, status: 'pago', dataPagamento: '2026-03-17' },
    { id: 25, funcionarioId: 13, periodoInicio: '2026-03-10', periodoFim: '2026-03-16',
      tipo: 'diaria', diasTrabalhados: 5, valorBruto: 1000, descontos: 50, valorLiquido: 950, status: 'pago', dataPagamento: '2026-03-17' },
    { id: 26, funcionarioId: 15, periodoInicio: '2026-03-01', periodoFim: '2026-03-31',
      tipo: 'mensal', diasTrabalhados: 22, valorBruto: 4500, descontos: 675, valorLiquido: 3825, status: 'pago', dataPagamento: '2026-03-31' },
    { id: 27, funcionarioId: 19, periodoInicio: '2026-03-01', periodoFim: '2026-03-31',
      tipo: 'mensal', diasTrabalhados: 22, valorBruto: 5200, descontos: 780, valorLiquido: 4420, status: 'pago', dataPagamento: '2026-03-31' },
  ],

  // ═══════════════════════════════════════════════════════════
  // EMPRESAS TERCEIRIZADAS
  // ═══════════════════════════════════════════════════════════
  terceirizados: [
    { id: 1, nome: 'Concreteira ABC Ltda', cnpj: '11.222.333/0001-44', contato: 'Pedro Souza',
      telefone: '(11) 3333-1111', email: 'pedro@concreteiraabc.com.br', servico: 'Fornecimento de concreto usinado',
      endereco: 'Rod. dos Bandeirantes, Km 25', status: 'ativo' },
    { id: 2, nome: 'LocaFácil Máquinas S/A', cnpj: '22.333.444/0001-55', contato: 'Marcos Lima',
      telefone: '(11) 3333-2222', email: 'marcos@locafacil.com.br', servico: 'Locação de máquinas pesadas',
      endereco: 'Av. Industrial, 500', status: 'ativo' },
    { id: 3, nome: 'Transportadora Rápida Ltda', cnpj: '33.444.555/0001-66', contato: 'Jorge Nunes',
      telefone: '(11) 3333-3333', email: 'jorge@transportadorarapida.com', servico: 'Transporte de materiais',
      endereco: 'Rua do Porto, 200', status: 'ativo' },
    { id: 4, nome: 'Segurança Total Serviços', cnpj: '44.555.666/0001-77', contato: 'Capitão Rocha',
      telefone: '(11) 3333-4444', email: 'capitao@segurancatotal.com', servico: 'Vigilância patrimonial',
      endereco: 'Rua da Segurança, 100', status: 'ativo' },
    { id: 5, nome: 'EngEstrutura Projetos', cnpj: '55.666.777/0001-88', contato: 'Eng. Ricardo',
      telefone: '(11) 3333-5555', email: 'ricardo@engestrutura.com', servico: 'Projetos estruturais e cálculos',
      endereco: 'Av. Paulista, 1000', status: 'ativo' },
    { id: 6, nome: 'LimpaFácil Asseio Ltda', cnpj: '66.777.888/0001-99', contato: 'Dona Maria',
      telefone: '(11) 3333-6666', email: 'maria@limpafacil.com', servico: 'Limpeza pós-obra',
      endereco: 'Rua da Limpeza, 50', status: 'ativo' },
  ],

  // ═══════════════════════════════════════════════════════════
  // SERVIÇOS DE TERCEIRIZADOS
  // ═══════════════════════════════════════════════════════════
  servicosTerceirizados: [
    { id: 1, terceirizadoId: 1, descricao: 'Concreto usinado FCK 25MPa - Residencial Iturama', 
      dataInicio: '2026-05-02', dataFim: '2026-05-15', valor: 85000, status: 'concluido' },
    { id: 2, terceirizadoId: 2, descricao: 'Locação retroescavadeira - Loteamento Rio Grande',
      dataInicio: '2026-05-01', dataFim: '2026-06-30', valor: 32000, status: 'em_andamento' },
    { id: 3, terceirizadoId: 3, descricao: 'Transporte de materiais - Jardim América',
      dataInicio: '2026-05-05', dataFim: '2026-05-20', valor: 12500, status: 'concluido' },
    { id: 4, terceirizadoId: 4, descricao: 'Vigilância noturna - Canteiro Iturama',
      dataInicio: '2026-04-01', dataFim: '2026-12-31', valor: 48000, status: 'em_andamento' },
    { id: 5, terceirizadoId: 5, descricao: 'Projeto estrutural - Lotes B Iturama',
      dataInicio: '2026-05-10', dataFim: '2026-07-10', valor: 35000, status: 'contratado' },
    { id: 6, terceirizadoId: 6, descricao: 'Limpeza final - Casa Bosque',
      dataInicio: '2026-05-20', dataFim: '2026-05-25', valor: 4500, status: 'concluido' },
    { id: 7, terceirizadoId: 1, descricao: 'Concreto usinado FCK 30MPa - Loteamento Rio Grande',
      dataInicio: '2026-06-01', dataFim: '2026-06-20', valor: 62000, status: 'contratado' },
    { id: 8, terceirizadoId: 2, descricao: 'Locação de guindauto - Jardim América',
      dataInicio: '2026-05-15', dataFim: '2026-06-15', valor: 18500, status: 'em_andamento' },
  ],

  // ═══════════════════════════════════════════════════════════
  // ESTOQUE - CATEGORIAS
  // ═══════════════════════════════════════════════════════════
  categoriasEstoque: [
    { id: 1, nome: 'Cimento', unidade: 'Saco 50kg' },
    { id: 2, nome: 'Agregados', unidade: 'm³' },
    { id: 3, nome: 'Aço e Ferro', unidade: 'kg' },
    { id: 4, nome: 'Tijolos e Blocos', unidade: 'Milheiro' },
    { id: 5, nome: 'Telhas', unidade: 'Unidade' },
    { id: 6, nome: 'Tintas e Vernizes', unidade: 'Litro' },
    { id: 7, nome: 'Hidráulica', unidade: 'Unidade' },
    { id: 8, nome: 'Elétrica', unidade: 'Unidade' },
    { id: 9, nome: 'Madeira', unidade: 'm³' },
    { id: 10, nome: 'Ferragens', unidade: 'Unidade' },
  ],

  // ═══════════════════════════════════════════════════════════
  // ESTOQUE - ITENS
  // ═══════════════════════════════════════════════════════════
  itensEstoque: [
    { id: 1, nome: 'Cimento CP-IV-32', categoriaId: 1, unidade: 'Saco 50kg', quantidadeAtual: 450, precoMedio: 32.50, estoqueMinimo: 100,
      empreendimentoId: 1 },
    { id: 2, nome: 'Areia Média', categoriaId: 2, unidade: 'm³', quantidadeAtual: 35, precoMedio: 85.00, estoqueMinimo: 10,
      empreendimentoId: 1 },
    { id: 3, nome: 'Brita 1', categoriaId: 2, unidade: 'm³', quantidadeAtual: 28, precoMedio: 95.00, estoqueMinimo: 8,
      empreendimentoId: 2 },
    { id: 4, nome: 'Ferro CA-50 10mm', categoriaId: 3, unidade: 'kg', quantidadeAtual: 1200, precoMedio: 8.90, estoqueMinimo: 500,
      empreendimentoId: 1 },
    { id: 5, nome: 'Tijolo Cerâmico 8F', categoriaId: 4, unidade: 'Milheiro', quantidadeAtual: 25, precoMedio: 850.00, estoqueMinimo: 5,
      empreendimentoId: 2 },
    { id: 6, nome: 'Telha Colonial', categoriaId: 5, unidade: 'Unidade', quantidadeAtual: 3500, precoMedio: 4.50, estoqueMinimo: 1000,
      empreendimentoId: null },
    { id: 7, nome: 'Tinta Acrílica Branca', categoriaId: 6, unidade: 'Litro', quantidadeAtual: 180, precoMedio: 28.00, estoqueMinimo: 50,
      empreendimentoId: null },
    { id: 8, nome: 'Tubo PVC 100mm', categoriaId: 7, unidade: 'Unidade', quantidadeAtual: 85, precoMedio: 35.00, estoqueMinimo: 20,
      empreendimentoId: null },
    { id: 9, nome: 'Cabo Elétrico 2,5mm', categoriaId: 8, unidade: 'Metro', quantidadeAtual: 1500, precoMedio: 2.30, estoqueMinimo: 500,
      empreendimentoId: null },
    { id: 10, nome: 'Tábua de Pinus 3m', categoriaId: 9, unidade: 'm³', quantidadeAtual: 8, precoMedio: 2800.00, estoqueMinimo: 2,
      empreendimentoId: 1 },
    { id: 11, nome: 'Prego 18x27', categoriaId: 10, unidade: 'kg', quantidadeAtual: 45, precoMedio: 12.00, estoqueMinimo: 10,
      empreendimentoId: null },
    { id: 12, nome: 'Bloco de Concreto 14x19x39', categoriaId: 4, unidade: 'Unidade', quantidadeAtual: 5500, precoMedio: 3.20, estoqueMinimo: 2000,
      empreendimentoId: 2 },
    { id: 13, nome: 'Cal Hidratada', categoriaId: 1, unidade: 'Saco 20kg', quantidadeAtual: 80, precoMedio: 18.00, estoqueMinimo: 30,
      empreendimentoId: null },
    { id: 14, nome: 'Tinta Esmalte Sintético', categoriaId: 6, unidade: 'Litro', quantidadeAtual: 45, precoMedio: 42.00, estoqueMinimo: 10,
      empreendimentoId: null },
    { id: 15, nome: 'Vergalhão CA-60 5mm', categoriaId: 3, unidade: 'kg', quantidadeAtual: 800, precoMedio: 7.50, estoqueMinimo: 300,
      empreendimentoId: 1 },
  ],

  // ═══════════════════════════════════════════════════════════
  // ESTOQUE - MOVIMENTOS (Entrada/Saída)
  // ═══════════════════════════════════════════════════════════
  movimentosEstoque: [
    { id: 1, itemId: 1, tipo: 'entrada', quantidade: 200, valorUnitario: 30.00, valorTotal: 6000.00,
      data: '2026-05-02', fornecedorId: null, empreendimentoId: 1, observacao: 'Compra direta' },
    { id: 2, itemId: 2, tipo: 'entrada', quantidade: 20, valorUnitario: 80.00, valorTotal: 1600.00,
      data: '2026-05-03', fornecedorId: 3, empreendimentoId: 1, observacao: 'Transportadora Rápida' },
    { id: 3, itemId: 1, tipo: 'saida', quantidade: 50, valorUnitario: 32.50, valorTotal: 1625.00,
      data: '2026-05-05', fornecedorId: null, empreendimentoId: 1, observacao: 'Fundação - Res. Iturama' },
    { id: 4, itemId: 4, tipo: 'entrada', quantidade: 500, valorUnitario: 8.50, valorTotal: 4250.00,
      data: '2026-05-06', fornecedorId: null, empreendimentoId: 1, observacao: 'Compra de ferro' },
    { id: 5, itemId: 5, tipo: 'entrada', quantidade: 10, valorUnitario: 820.00, valorTotal: 8200.00,
      data: '2026-05-08', fornecedorId: 3, empreendimentoId: 2, observacao: 'Transportadora Rápida' },
    { id: 6, itemId: 4, tipo: 'saida', quantidade: 200, valorUnitario: 8.90, valorTotal: 1780.00,
      data: '2026-05-10', fornecedorId: null, empreendimentoId: 1, observacao: 'Estrutura - Res. Iturama' },
    { id: 7, itemId: 1, tipo: 'saida', quantidade: 40, valorUnitario: 32.50, valorTotal: 1300.00,
      data: '2026-05-12', fornecedorId: null, empreendimentoId: 1, observacao: 'Continuação obra' },
    { id: 8, itemId: 8, tipo: 'entrada', quantidade: 50, valorUnitario: 32.00, valorTotal: 1600.00,
      data: '2026-05-15', fornecedorId: null, empreendimentoId: null, observacao: 'Compra hidráulica' },
    { id: 9, itemId: 9, tipo: 'entrada', quantidade: 500, valorUnitario: 2.00, valorTotal: 1000.00,
      data: '2026-05-16', fornecedorId: null, empreendimentoId: null, observacao: 'Compra elétrica' },
    { id: 10, itemId: 5, tipo: 'saida', quantidade: 3, valorUnitario: 850.00, valorTotal: 2550.00,
      data: '2026-05-18', fornecedorId: null, empreendimentoId: 2, observacao: 'Alvenaria Loteamento Sol' },
    // Movimentos Abril
    { id: 11, itemId: 5, tipo: 'entrada', quantidade: 8, valorUnitario: 830.00, valorTotal: 6640.00,
      data: '2026-04-05', fornecedorId: 3, empreendimentoId: 2, observacao: 'Compra mensal' },
    { id: 12, itemId: 1, tipo: 'entrada', quantidade: 150, valorUnitario: 31.00, valorTotal: 4650.00,
      data: '2026-04-08', fornecedorId: null, empreendimentoId: 1, observacao: 'Reposição estoque' },
    { id: 13, itemId: 1, tipo: 'saida', quantidade: 60, valorUnitario: 31.50, valorTotal: 1890.00,
      data: '2026-04-12', fornecedorId: null, empreendimentoId: 1, observacao: 'Fundação - Res. Iturama' },
    { id: 14, itemId: 4, tipo: 'entrada', quantidade: 600, valorUnitario: 8.70, valorTotal: 5220.00,
      data: '2026-04-15', fornecedorId: null, empreendimentoId: 1, observacao: 'Compra de vergalhão' },
    // Movimentos Março
    { id: 15, itemId: 3, tipo: 'entrada', quantidade: 15, valorUnitario: 90.00, valorTotal: 1350.00,
      data: '2026-03-02', fornecedorId: null, empreendimentoId: 2, observacao: 'Brita para lote S-03' },
    { id: 16, itemId: 5, tipo: 'entrada', quantidade: 6, valorUnitario: 810.00, valorTotal: 4860.00,
      data: '2026-03-10', fornecedorId: 3, empreendimentoId: 2, observacao: 'Transportadora Rápida' },
    { id: 17, itemId: 3, tipo: 'saida', quantidade: 8, valorUnitario: 92.00, valorTotal: 736.00,
      data: '2026-03-15', fornecedorId: null, empreendimentoId: 2, observacao: 'Radier lote S-03' },
    { id: 18, itemId: 12, tipo: 'entrada', quantidade: 3000, valorUnitario: 3.10, valorTotal: 9300.00,
      data: '2026-03-20', fornecedorId: null, empreendimentoId: 2, observacao: 'Blocos para alvenaria' },
  ],

  // ═══════════════════════════════════════════════════════════
  // SERVIÇOS DE OBRA (por empreendimento/lote)
  // ═══════════════════════════════════════════════════════════
  servicosObra: [
    { id: 1, empreendimentoId: 1, loteId: null, nome: 'Fundação - Res. Iturama',
      categoria: 'estrutura', status: 'concluido',
      dataInicio: '2026-04-01', dataFim: '2026-04-20',
      responsavelId: 3, descricao: 'Sapatas e vigas baldrame quadra A' },
    { id: 2, empreendimentoId: 1, loteId: null, nome: 'Alvenaria - Quadra A',
      categoria: 'pedreiro', status: 'em_andamento',
      dataInicio: '2026-04-21', dataFim: null,
      responsavelId: 1, descricao: 'Levantamento de paredes da quadra A, 3 pavimentos' },
    { id: 3, empreendimentoId: 1, loteId: null, nome: 'Instalação Elétrica - Quadra A',
      categoria: 'eletricista', status: 'em_andamento',
      dataInicio: '2026-05-10', dataFim: null,
      responsavelId: 6, descricao: 'Passagem de cabos e quadro geral' },
    { id: 4, empreendimentoId: 1, loteId: null, nome: 'Hidráulica - Quadra A',
      categoria: 'hidraulica', status: 'contratado',
      dataInicio: '2026-06-01', dataFim: null,
      responsavelId: 7, descricao: 'Tubulação de água fria e esgoto' },
    { id: 5, empreendimentoId: 2, loteId: 8, nome: 'Fundação - Lote S-03',
      categoria: 'estrutura', status: 'concluido',
      dataInicio: '2026-03-05', dataFim: '2026-03-20',
      responsavelId: 13, descricao: 'Radier e sapatas' },
    { id: 6, empreendimentoId: 2, loteId: 8, nome: 'Alvenaria - Lote S-03',
      categoria: 'pedreiro', status: 'em_andamento',
      dataInicio: '2026-03-25', dataFim: null,
      responsavelId: 2, descricao: 'Paredes e contra-piso' },
    { id: 7, empreendimentoId: 2, loteId: 8, nome: 'Telhado - Lote S-03',
      categoria: 'acabamento', status: 'contratado',
      dataInicio: '2026-06-15', dataFim: null,
      responsavelId: 9, descricao: 'Estrutura de madeira e telhas' },
    { id: 8, empreendimentoId: 3, loteId: 11, nome: 'Fundação - Lote M-03',
      categoria: 'estrutura', status: 'concluido',
      dataInicio: '2026-02-05', dataFim: '2026-02-25',
      responsavelId: 10, descricao: 'Sapatas corridas' },
    { id: 9, empreendimentoId: 3, loteId: 11, nome: 'Alvenaria - Lote M-03',
      categoria: 'pedreiro', status: 'concluido',
      dataInicio: '2026-03-01', dataFim: '2026-04-15',
      responsavelId: 1, descricao: 'Paredes e pilares' },
    { id: 10, empreendimentoId: 3, loteId: 11, nome: 'Acabamento - Lote M-03',
      categoria: 'acabamento', status: 'em_andamento',
      dataInicio: '2026-05-01', dataFim: null,
      responsavelId: 8, descricao: 'Reboco, pintura e revestimentos' },
    { id: 11, empreendimentoId: 1, loteId: 4, nome: 'Fundação - Lote B-01',
      categoria: 'estrutura', status: 'em_andamento',
      dataInicio: '2026-05-15', dataFim: null,
      responsavelId: 13, descricao: 'Sapatas do lote B-01 - Res. Iturama' },
  ],

  // ═══════════════════════════════════════════════════════════
  // PONTOS DE FUNCIONÁRIOS (batida de ponto diária)
  // ═══════════════════════════════════════════════════════════
  pontosFuncionarios: [
    { id: 1, funcionarioId: 1, data: '2026-05-19', entrada: '07:00', saida: '17:00', empreendimentoId: 1, servicoObraId: 2, horaExtra: 0 },
    { id: 2, funcionarioId: 1, data: '2026-05-20', entrada: '07:00', saida: '17:30', empreendimentoId: 1, servicoObraId: 2, horaExtra: 0.5 },
    { id: 3, funcionarioId: 1, data: '2026-05-21', entrada: '07:00', saida: '17:00', empreendimentoId: 1, servicoObraId: 2, horaExtra: 0 },
    { id: 4, funcionarioId: 1, data: '2026-05-22', entrada: '07:00', saida: '17:00', empreendimentoId: 1, servicoObraId: 2, horaExtra: 0 },
    { id: 5, funcionarioId: 1, data: '2026-05-23', entrada: '07:30', saida: '17:00', empreendimentoId: 1, servicoObraId: 2, horaExtra: 0 },
    { id: 6, funcionarioId: 6, data: '2026-05-19', entrada: '07:00', saida: '17:00', empreendimentoId: 1, servicoObraId: 3, horaExtra: 0 },
    { id: 7, funcionarioId: 6, data: '2026-05-20', entrada: '07:00', saida: '18:00', empreendimentoId: 1, servicoObraId: 3, horaExtra: 1 },
    { id: 8, funcionarioId: 6, data: '2026-05-21', entrada: '07:00', saida: '17:00', empreendimentoId: 1, servicoObraId: 3, horaExtra: 0 },
    { id: 9, funcionarioId: 6, data: '2026-05-22', entrada: '07:00', saida: '17:00', empreendimentoId: 1, servicoObraId: 3, horaExtra: 0 },
    { id: 10, funcionarioId: 2, data: '2026-05-19', entrada: '07:00', saida: '17:00', empreendimentoId: 2, servicoObraId: 6, horaExtra: 0 },
    { id: 11, funcionarioId: 2, data: '2026-05-20', entrada: '07:00', saida: '17:00', empreendimentoId: 2, servicoObraId: 6, horaExtra: 0 },
    { id: 12, funcionarioId: 2, data: '2026-05-21', entrada: '07:00', saida: '17:00', empreendimentoId: 2, servicoObraId: 6, horaExtra: 0 },
    { id: 13, funcionarioId: 2, data: '2026-05-22', entrada: '07:00', saida: '17:00', empreendimentoId: 2, servicoObraId: 6, horaExtra: 0 },
    { id: 14, funcionarioId: 4, data: '2026-05-19', entrada: '07:00', saida: '17:00', empreendimentoId: 1, servicoObraId: 2, horaExtra: 0 },
    { id: 15, funcionarioId: 4, data: '2026-05-20', entrada: '07:00', saida: '17:00', empreendimentoId: 1, servicoObraId: 2, horaExtra: 0 },
    { id: 16, funcionarioId: 5, data: '2026-05-19', entrada: '07:00', saida: '17:00', empreendimentoId: 1, servicoObraId: 2, horaExtra: 0 },
    { id: 17, funcionarioId: 8, data: '2026-05-19', entrada: '07:00', saida: '17:00', empreendimentoId: 3, servicoObraId: 10, horaExtra: 0 },
    { id: 18, funcionarioId: 8, data: '2026-05-20', entrada: '07:00', saida: '17:00', empreendimentoId: 3, servicoObraId: 10, horaExtra: 0 },
    { id: 19, funcionarioId: 13, data: '2026-05-19', entrada: '07:00', saida: '17:00', empreendimentoId: 1, servicoObraId: 11, horaExtra: 0 },
    { id: 20, funcionarioId: 13, data: '2026-05-20', entrada: '07:00', saida: '17:00', empreendimentoId: 1, servicoObraId: 11, horaExtra: 0 },
    // Pontos Abril
    { id: 21, funcionarioId: 1, data: '2026-04-14', entrada: '07:00', saida: '17:00', empreendimentoId: 1, servicoObraId: 2, horaExtra: 0 },
    { id: 22, funcionarioId: 1, data: '2026-04-15', entrada: '07:00', saida: '17:30', empreendimentoId: 1, servicoObraId: 2, horaExtra: 0.5 },
    { id: 23, funcionarioId: 1, data: '2026-04-16', entrada: '07:00', saida: '17:00', empreendimentoId: 1, servicoObraId: 2, horaExtra: 0 },
    { id: 24, funcionarioId: 1, data: '2026-04-17', entrada: '07:00', saida: '17:00', empreendimentoId: 1, servicoObraId: 2, horaExtra: 0 },
    { id: 25, funcionarioId: 3, data: '2026-04-14', entrada: '06:30', saida: '17:00', empreendimentoId: 1, servicoObraId: 2, horaExtra: 0 },
    { id: 26, funcionarioId: 3, data: '2026-04-15', entrada: '06:30', saida: '17:00', empreendimentoId: 1, servicoObraId: 2, horaExtra: 0 },
    { id: 27, funcionarioId: 6, data: '2026-04-14', entrada: '07:00', saida: '17:00', empreendimentoId: 1, servicoObraId: 3, horaExtra: 0 },
    { id: 28, funcionarioId: 6, data: '2026-04-15', entrada: '07:00', saida: '18:00', empreendimentoId: 1, servicoObraId: 3, horaExtra: 1 },
    // Pontos Março
    { id: 29, funcionarioId: 13, data: '2026-03-10', entrada: '07:00', saida: '17:00', empreendimentoId: 1, servicoObraId: 5, horaExtra: 0 },
    { id: 30, funcionarioId: 13, data: '2026-03-11', entrada: '07:00', saida: '17:00', empreendimentoId: 1, servicoObraId: 5, horaExtra: 0 },
    { id: 31, funcionarioId: 13, data: '2026-03-12', entrada: '07:00', saida: '17:30', empreendimentoId: 1, servicoObraId: 5, horaExtra: 0.5 },
    { id: 32, funcionarioId: 2, data: '2026-03-25', entrada: '07:00', saida: '17:00', empreendimentoId: 2, servicoObraId: 6, horaExtra: 0 },
    { id: 33, funcionarioId: 2, data: '2026-03-26', entrada: '07:00', saida: '17:00', empreendimentoId: 2, servicoObraId: 6, horaExtra: 0 },
    { id: 34, funcionarioId: 2, data: '2026-03-27', entrada: '07:00', saida: '17:00', empreendimentoId: 2, servicoObraId: 6, horaExtra: 0 },
  ],

  // ═══════════════════════════════════════════════════════════
  // AGENDAMENTOS WHATSAPP
  // ═══════════════════════════════════════════════════════════
  agendamentosWhatsApp: [
    { id: 1, leadId: 1, data: '2026-06-05', horario: '10:00', tipo: 'visita',
      titulo: 'Visita ao Residencial Iturama',
      descricao: 'Cliente irá conhecer o apartamento 101',
      status: 'agendado', criadoEm: '2026-05-30',
      conversaPreview: 'Cliente demonstrou interesse no apartamento de 2 quartos. Precisa de financiamento.' },
    { id: 2, leadId: 3, data: '2026-06-08', horario: '14:30', tipo: 'reuniao',
      titulo: 'Apresentação de proposta',
      descricao: 'Apresentar proposta do lote S-01',
      status: 'agendado', criadoEm: '2026-06-01',
      conversaPreview: 'Cliente quer contraproposta. Valor máximo: R$ 175.000.' },
    { id: 3, leadId: 5, data: '2026-06-03', horario: '16:00', tipo: 'assinatura',
      titulo: 'Assinatura de contrato',
      descricao: 'Assinatura do contrato de financiamento',
      status: 'concluido', criadoEm: '2026-05-25',
      conversaPreview: 'Tudo certo com a documentação. Levar RG e comprovante de residência.' },
    { id: 4, leadId: 6, data: '2026-06-10', horario: '09:00', tipo: 'contato',
      titulo: 'Primeiro contato comercial',
      descricao: 'Ligar para apresentar opções de studio',
      status: 'agendado', criadoEm: '2026-06-02',
      conversaPreview: 'Lead novo. Interesse em studio até R$ 250.000.' },
  ],
};
