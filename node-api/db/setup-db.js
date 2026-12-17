require('dotenv').config();

const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');

async function main() {
  if (!process.env.DATABASE_URL) {
    console.error('Falta DATABASE_URL. Copia .env.example a .env y configúrala.');
    process.exit(1);
  }

  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const sql = fs.readFileSync(path.join(__dirname, 'setup.sql'), 'utf8');

  await pool.query(sql);
  console.log('Base de datos configurada correctamente.');
  await pool.end();
}

main().catch((error) => {
  console.error('Error al configurar la base de datos:', error.message);
  process.exit(1);
});