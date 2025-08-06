require('dotenv').config();
const express = require('express');
const twilio = require('twilio');
const app = express();

// Middleware para CORS
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    next();
});

app.use(express.json());

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

// Ruta raíz para verificar que el servidor funciona
app.get('/', (req, res) => {
    res.json({ 
        message: 'Servidor Twilio funcionando correctamente',
        endpoints: {
            'POST /api/call': 'Iniciar llamada'
        }
    });
});

// Endpoint para iniciar la llamada
app.post('/api/call', async (req, res) => {
    const { to } = req.body;
    if (!to) return res.status(400).json({ error: 'Número destino requerido' });

    try {
        const call = await client.calls.create({
            to,
            from: process.env.TWILIO_PHONE_NUMBER,
            record: true,
            url: process.env.TWIML_BIN_URL
        });
        res.json({ 
            success: true, 
            sid: call.sid,
            timestamp: new Date().toISOString(),
            message: 'Llamada iniciada correctamente' 
        });
    } catch (err) {
        console.error('Error al crear llamada:', err);
        res.status(500).json({ 
            error: 'Error al iniciar llamada', 
            details: err.message 
        });
    }
});

app.listen(3000, () => console.log('Backend escuchando en http://localhost:3000'));