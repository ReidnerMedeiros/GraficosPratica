const express = require('express');
const path = require('path');
const cors = require('cors');
const rotasDados = require('../infra/rotas/dados');

const app = express();
app.use(cors());
app.use(express.json());

// API
app.use('/api/dados', rotasDados);

// Servir arquivos estáticos do build do frontend (Vite)
const clienteDist = path.join(__dirname, '..', '..', 'frontend', 'dist');
app.use(express.static(clienteDist));

// Rota catch-all para SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(clienteDist, 'index.html'));
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
