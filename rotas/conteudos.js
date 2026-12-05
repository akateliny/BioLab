const router = require('express').Router();
const pool = require('../db');
const seguro = require('./util');

router.get('/', seguro(async (req, res) => {
  const { rows } = await pool.query('SELECT slug, titulo, texto FROM conteudos ORDER BY id');
  res.json(rows.map(r => ({ id: r.slug, titulo: r.titulo, texto: r.texto})));
}));

module.exports = router;
