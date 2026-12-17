require('dotenv').config();

const express = require('express');
const { query } = require('./db');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({ mensaje: 'Hola desde Docker' });
});

app.get('/health', (req, res) => {
  res.json({ estado: 'ok' });
});

app.get('/db', async (req, res) => {
  try {
    const result = await query('SELECT id, texto FROM messages ORDER BY id DESC LIMIT 10');
    res.json({ conectado: true, mensajes: result.rows });
  } catch (error) {
    res.status(503).json({ conectado: false, detalle: 'BD no configurada o inaccesible' });
  }
});

app.post('/db', async (req, res) => {
  try {
    const texto = req.body.texto || 'sin texto';
    const result = await query(
      'INSERT INTO messages (texto) VALUES ($1) RETURNING id, texto',
      [texto]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(503).json({ conectado: false, detalle: 'BD no configurada o inaccesible' });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor escuchando en http://0.0.0.0:${PORT}`);
});