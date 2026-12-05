const router = require('express').Router();
const pool = require('../db');
const seguro = require('./util');

const CAMPOS = 'id, nome, descricao, objetivo, materiais';

router.get('/', seguro(async (req, res) => {
  const { rows } = await pool.query('SELECT id, nome, descricao, objetivo, materiais FROM experimentos ORDER BY id');
  res.json(rows);
}));

// Balança: /api/experimentos/osmose/pesar?sal=5&momento=final
router.get('/:id/pesar', seguro(async (req, res) => {
  const sal = Number(req.query.sal);
  const momento = req.query.momento;
  if (momento !== 'inicial' && momento !== 'final') return res.status(400).json({ erro: 'Momento inválido' });
  const { rows } = await pool.query('SELECT massa_inicial, massa_final FROM massas WHERE sal= $1', [sal]);
  if (!rows.length) return res.status(400).json({ erro: 'Valor de sal inválido' });
  const massa = momento === 'inicial'? rows[0].massa_inicial : rows[0].massa_final;
  res.json({ sal, momento, massa: Number(massa) });
}));

router.get('/:id', seguro(async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(404).json({ erro: 'Experimento não encontrado'});
  const { rows } = await pool.query('SELECT id, nome, descricao, objetivo, materiais FROM experimentos WHERE id = $1', [id]);
  if (!rows.length) return res.status(404).json({ erro: 'Experimento não encontrado' });
  res.json(rows[0]);
}));

module.exports = router;
