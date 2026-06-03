# 🏢 Tigrão Pro - Demo Sistema Imobiliário

Sistema completo para gestão imobiliária com integração WhatsApp e Caixa Econômica Federal.

## 🚀 Como Rodar

### Pré-requisitos
- Docker Desktop instalado
- Docker Compose instalado

### Iniciar o Sistema

```bash
# Navegar até a pasta do projeto
cd tigrao-demo

# Subir o sistema completo
docker compose up -d

# Verificar status
docker compose ps
```

### Acessar o Sistema

| Serviço | URL |
|---------|-----|
| **Frontend** | http://localhost:3001 |
| **Backend API** | http://localhost:3000/api/health |
| **Nginx (Proxy)** | http://localhost:3002 |

## 📊 Funcionalidades

### 1. Dashboard Executivo
- KPIs de vendas
- Gráficos de performance
- Pipeline de vendas
- Fontes de leads

### 2. CRM Imobiliário
- Gestão de leads
- Pipeline Kanban
- Contato e follow-up
- Histórico de interações

### 3. Gestão de Vendas
- Propostas comerciais
- Financiamentos Caixa
- Empreendimentos
- Acompanhamento de vendas

### 4. Simulador Caixa
- Simulação de financiamento
- Cálculo de parcelas
- Comparativo de taxas
- Geração de propostas

### 5. Sistema Financeiro
- Fluxo de caixa
- Contas a receber
- Contas a pagar
- DRE e Balanço

### 6. Sistema Contábil
- Lançamentos automáticos
- DRE completa
- Balanço Patrimonial
- Gestão de impostos

### 7. WhatsApp Business
- Chat integrado
- Templates de mensagens
- Automações
- Histórico de conversas

### 8. RH - Funcionários
- Gestão de funcionários de obra e escritório
- Pedreiros, serventes, eletricistas, encanadores, pintores, etc.
- Vendedores, atendentes, administrativo, financeiro
- Regimes: por dia, por semana, mensal
- Controle de pagamentos com descontos
- Histórico de holerites

### 9. Empresas Terceirizadas
- Cadastro de fornecedores e prestadores
- Controle de serviços contratados
- Entrada/saída de serviços
- Acompanhamento por status (contratado, andamento, concluído)

### 10. Controle de Estoque
- Itens de construção (cimento, areia, brita, ferro, tijolos, etc.)
- 10 categorias de materiais
- Movimentação de entrada e saída
- Controle de estoque mínimo com alertas
- Valor total por categoria

## 🛠 Tecnologias

### Backend
- **Node.js** 22
- **Express.js** 4
- **Dados mock** (sem banco de dados)

### Frontend
- **React** 18
- **Recharts** (gráficos)
- **CSS** puro (leve)

### Infraestrutura
- **Docker** Compose
- **Nginx** (reverse proxy)

## 📁 Estrutura do Projeto

```
tigrao-demo/
├── backend/
│   ├── data/
│   │   └── mockData.js        # Dados de teste
│   ├── routes/
│   │   ├── dashboard.js
│   │   ├── crm.js
│   │   ├── vendas.js
│   │   ├── financeiro.js
│   │   ├── contabilidade.js
│   │   ├── whatsapp.js
│   │   ├── caixa.js
│   │   ├── funcionarios.js
│   │   ├── terceirizados.js
│   │   └── estoque.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── pages/               # 10 módulos
│   │   │   ├── Dashboard/
│   │   │   ├── CRM/
│   │   │   ├── Vendas/
│   │   │   ├── Financeiro/
│   │   │   ├── Contabilidade/
│   │   │   ├── WhatsApp/
│   │   │   ├── Caixa/
│   │   │   ├── Funcionarios/
│   │   │   ├── Terceirizados/
│   │   │   └── Estoque/
│   │   ├── components/
│   │   │   └── UI.js            # Design system (ThemeProvider, Avatar, KpiCard, ModalForm, etc.)
│   │   ├── services/
│   │   │   └── api.js           # Centralizador fetch com .env
│   │   ├── hooks/
│   │   │   └── useApi.js        # Hook useState + useEffect + refetch
│   │   ├── App.js
│   │   ├── App.css              # Design system completo, tema dark/light, animações
│   │   └── .env                 # REACT_APP_API_URL
│   └── package.json
├── nginx/
│   └── nginx.conf
├── docker-compose.yml
└── README.md
```

## 🔧 Comandos Úteis

```bash
# Ver logs do backend
docker-compose logs -f backend

# Ver logs do frontend
docker-compose logs -f frontend

# Parar sistema
docker-compose down

# Rebuild completo
docker-compose up -d --build

# Acessar container do backend
docker-compose exec backend sh
```

## 📊 Dados de Teste

O sistema já vem com dados pré-cadastrados:

- **6 Leads** em diferentes estágios
- **5 Imóveis** disponíveis
- **2 Propostas** enviadas
- **1 Financiamento** aprovado
- **6 Lançamentos** contábeis
- **20 Funcionários** (14 obra, 6 escritório)
- **16 Pagamentos** registrados
- **6 Empresas** terceirizadas
- **8 Serviços** contratados
- **15 Itens** em estoque
- **10 Movimentações** de estoque
- **4 Temas** claro/escuro com search palette

## 📈 Próximos Passos

Para evoluir para produção:

1. **Banco de dados**: Adicionar PostgreSQL/MongoDB
2. **Autenticação**: Implementar JWT/OAuth (dados de usuário já existem no mock)
3. **API Real**: Integrar com WhatsApp Business API
4. **Caixa**: Conectar com API real da Caixa
5. **Deploy**: Configurar AWS/Azure
6. **Drag & Drop**: Pipeline Kanban do CRM com arrastar

## 🐛 Problemas Conhecidos

- Dados são resetados ao reiniciar o container
- WhatsApp é simulado (não envia mensagens reais)
- Simulação Caixa é local (não consulta API real)

## 📞 Suporte

Para dúvidas ou problemas, entre em contato:
- **Email**: suporte@tigrao.com.br
- **WhatsApp**: (11) 99999-0000

---

**Versão**: 1.0.0-demo  
**Última atualização**: Maio 2026
