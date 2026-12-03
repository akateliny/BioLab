// [PESSOA 1 - BANCO] Cria as tabelas e coloca os dados no Neon: npm run banco
const fs = require('fs');
const path = require('path');
const pool = require('../db');

(async () => {
  for (const arquivo of ['schema.sql', 'seed.sql']) {
    await pool.query(fs.readFileSync(path.join(__dirname, arquivo), 'utf8'));
    console.log('OK:', arquivo);
  }
  await pool.end();
})().catch(e => { console.error('Erro:', e.message); process.exit(1); });
