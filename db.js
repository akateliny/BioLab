// [PESSOA 1 - BANCO] Conexão com o Neon. As outras pessoas só usam: const pool = require('./db')
require('dotenv').config();
const { Pool } = require('pg');
module.exports = new Pool({ connectionString: process.env.DATABASE_URL });
