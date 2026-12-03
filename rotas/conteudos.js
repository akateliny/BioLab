// [PESSOA 2 - API]
const router = require('express').Router();
const pool = require('../db');
const seguro = require('./util');

router.get('/', seguro(async (req, res) => {
  const { rows } = await pool.query('SELECT id, titulo, texto FROM conteudos ORDER BY ordem');
  res.json(rows);
}));

module.exports = router;
