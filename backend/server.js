const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Dados mock em memória (leve, sem banco)
const dados = require('./data/mockData');

// Rotas
const dashboardRoutes = require('./routes/dashboard');
const crmRoutes = require('./routes/crm');
const vendasRoutes = require('./routes/vendas');
const financeiroRoutes = require('./routes/financeiro');
const contabilidadeRoutes = require('./routes/contabilidade');
const whatsappRoutes = require('./routes/whatsapp');
const caixaRoutes = require('./routes/caixa');
const funcionariosRoutes = require('./routes/funcionarios');
const terceirizadosRoutes = require('./routes/terceirizados');
const estoqueRoutes = require('./routes/estoque');
const mapaRoutes = require('./routes/mapa');
const servicosObraRoutes = require('./routes/servicosObra');
const contratosRoutes = require('./routes/contratos');
const fiscalRoutes = require('./routes/fiscal');
const documentosRoutes = require('./routes/documentos');

// Usar rotas
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/crm', crmRoutes);
app.use('/api/vendas', vendasRoutes);
app.use('/api/financeiro', financeiroRoutes);
app.use('/api/contabilidade', contabilidadeRoutes);
app.use('/api/whatsapp', whatsappRoutes);
app.use('/api/caixa', caixaRoutes);
app.use('/api/funcionarios', funcionariosRoutes);
app.use('/api/terceirizados', terceirizadosRoutes);
app.use('/api/estoque', estoqueRoutes);
app.use('/api/mapa', mapaRoutes);
app.use('/api/servicos-obra', servicosObraRoutes);
app.use('/api/contratos', contratosRoutes);
app.use('/api/fiscal', fiscalRoutes);
app.use('/api/documentos', documentosRoutes);

// Rota de saúde
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'online', 
    timestamp: new Date().toISOString(),
    version: '1.0.0-demo'
  });
});

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Tigrão Pro Demo Backend rodando na porta ${PORT}`);
  console.log(`📊 Acesse: http://localhost:${PORT}/api/health`);
});
