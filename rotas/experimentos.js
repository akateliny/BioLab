// [PESSOA 2 - API]
const router = require('express').Router();
const pool = require('../db');
const seguro = require('./util');

router.get('/', seguro(async (req, res) => {
  const { rows } = await pool.query('SELECT id, nome, descricao, objetivo, materiais FROM experimentos ORDER BY nome');
  res.json(rows);
}));

// Balança: /api/experimentos/osmose/pesar?sal=5&momento=final
router.get('/:id/pesar', seguro(async (req, res) => {
  const sal = Number(req.query.sal);
  const momento = req.query.momento;
  if (momento !== 'inicial' && momento !== 'final') return res.status(400).json({ erro: 'Momento inválido' });
  const { rows } = await pool.query('SELECT inicial, final FROM massas WHERE experimento_id = $1 AND sal = $2', [req.params.id, sal]);
  if (!rows.length) return res.status(400).json({ erro: 'Valor de sal inválido' });
  res.json({ sal, momento, massa: Number(rows[0][momento]) });
}));

router.get('/:id', seguro(async (req, res) => {
  const { rows } = await pool.query('SELECT id, nome, descricao, objetivo, materiais FROM experimentos WHERE id = $1', [req.params.id]);
  if (!rows.length) return res.status(404).json({ erro: 'Experimento não encontrado' });
  res.json(rows[0]);
}));

module.exports = router;
