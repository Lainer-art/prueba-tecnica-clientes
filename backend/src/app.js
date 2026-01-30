
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const clienteRoutes = require('./routes/clienteRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares obligatorios
app.use(cors()); // Habilitar CORS para React [cite: 48]
app.use(express.json()); // Parsear JSON

// Rutas
app.use('/api/clientes', clienteRoutes);

// Servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

// Al final de src/app.js, añade esto:
const pool = require('./config/db');

async function testConnection() {
    try {
        const [rows] = await pool.query('SELECT 1 + 1 AS result');
        console.log('✅ ¡Conexión exitosa a MySQL!');
        
        const [tableCheck] = await pool.query("SHOW TABLES LIKE 'clientes'");
        if (tableCheck.length > 0) {
            console.log('✅ La tabla "clientes" existe y está lista.');
        } else {
            console.log('⚠️ Conexión OK, pero la tabla "clientes" no se encontró.');
        }
    } catch (err) {
        console.error('❌ Error conectando a la base de datos:', err.message);
    }
}

testConnection();