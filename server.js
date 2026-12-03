// [PESSOA 2 - API] Servidor principal
require('dotenv').config();
const express = require('express');
const path = require('path');
const pool = require('./db');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/projeto', (req, res) => res.json({
  nome: 'BIOlab',
  subtitulo: 'Laboratório Virtual Interativo',
  proposta: 'Explore experimentos de Biologia, manipule os materiais virtualmente e teste seus conhecimentos.'
}));

// Teste rápido: o servidor consegue falar com o Neon?
app.get('/api/saude', async (req, res) => {
  try { await pool.query('SELECT 1'); res.json({ banco: 'ok' }); }
  catch (e) { res.status(500).json({ banco: 'erro', detalhe: e.message }); }
});

app.use('/api/conteudos', require('./rotas/conteudos'));
app.use('/api/experimentos', require('./rotas/experimentos'));
app.use('/api/quiz', require('./rotas/quiz'));

const PORTA = process.env.PORT || 3000;
app.listen(PORTA, () => console.log(`BIOlab rodando em http://localhost:${PORTA}`));
