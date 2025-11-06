const express = require('express');
const router = express.Router();
const graficoAplicacao = require('../../aplicacao/graficoAplicacao');

router.get('/mock', async (req, res) => {
  try {
    const dados = graficoAplicacao.obterDadosMock();
    res.json(dados);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const tipo = req.query.tipo || 'mensal';
    const dados = graficoAplicacao.obterDadosPorTipo(tipo);
    res.json(dados);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

module.exports = router;
