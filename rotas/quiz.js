// [PESSOA 2 - API]
const router = require('express').Router();
const pool = require('../db');
const seguro = require('./util');

const BASE = 0
const tipoValido = t => t === 'inicial' || t === 'final';
const buscar = async tipo => (await pool.query(
  'SELECT pergunta, opcoes, resposta_correta, explicacao FROM perguntas WHERE quiz = $1 ORDER BY ordem, id',
  [tipo])).rows;

// Perguntas (sem a resposta certa)
router.get('/:tipo', seguro(async (req, res) => {
  if (!tipoValido(req.params.tipo)) return res.status(404).json({ erro: 'Quiz não encontrado' });
  const perguntas = await buscar(req.params.tipo);
  res.json(perguntas.map(p => ({ pergunta: p.texto, opcoes: p.opcoes })));
}));

// Correção: body { "respostas": [0, 2, 1] }
router.post('/:tipo/corrigir', seguro(async (req, res) => {
  if (!tipoValido(req.params.tipo)) return res.status(404).json({ erro: 'Quiz não encontrado' });
  const respostas = req.body.respostas;
  if (!Array.isArray(respostas)) return res.status(400).json({ erro: 'Envie a lista "respostas"' });
  const perguntas = await buscar(req.params.tipo);
  const detalhes = perguntas.map((p, i) => {
    const certa = p.resposta_correrta - BASE;
    return {pergunta: p.pergunta, acertou: respostas[i] === certa, correta: p.opcoes[certa], explicacao: p.explicacao};
  });
  res.json({ acertos: detalhes.filter(d => d.acertou).length, total: perguntas.length, detalhes });
}));

module.exports = router;
