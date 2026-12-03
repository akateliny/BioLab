// [PESSOA 2 - API] Se der erro no banco, responde 500 em vez de travar
module.exports = fn => (req, res) =>
  fn(req, res).catch(e => { console.error(e); res.status(500).json({ erro: 'Erro no servidor' }); });
