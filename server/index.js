const express = require('express');
const cors = require('cors');
const { initDatabase } = require('./database');

const authRoutes = require('./routes/auth');
const productsRoutes = require('./routes/products');
const alertsRoutes = require('./routes/alerts');
const ordersRoutes = require('./routes/orders');
const emailsRoutes = require('./routes/emails');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes.router);
app.use('/api/products', productsRoutes);
app.use('/api/alerts', alertsRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/emails', emailsRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'SneakerMarket API está rodando!' });
});

async function startServer() {
  try {
    await initDatabase();
    console.log('✅ Banco de dados inicializado com sucesso');
    
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`);
      console.log(`📍 API disponível em http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Erro ao iniciar servidor:', error);
    process.exit(1);
  }
}

startServer();
