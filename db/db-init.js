import { readFileSync } from 'fs';
import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const { Client } = pg;

const client = new Client({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

async function init() {
  try {
    await client.connect();
    console.log('✔ Conectado a PostgreSQL...');
   const sql = readFileSync('./db/init.sql', 'utf16le');
    await client.query(sql);
    console.log('✔ Base de datos inicializada correctamente.');
  } catch (err) {
    console.error('✘ Error:', err.message);
    process.exit(1);
  } finally {
    await client.end();
  }
}

init();