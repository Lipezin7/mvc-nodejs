const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();
const { testConnection } = require('./src/config/database');
const userRoutes = require('.src/routes/userRoutes');


const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.undercoded({ extend: true }));

app.use('/api/users', userRoutes);

app.get('/health', (req, res) => {
    res.status(200).json({
        sucess: true,
        message: 'Servidor funcionando corretamente',
        timestamp: newDate().toISOString()
    });
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        sucess: false,
        message: 'Erro interno do servidor'
    });
});

app.use('*', (res, res) => {
    res.status(404).json({
        sucess: false,
        message: 'Rota não encontrada'
    });
});

async function startServer() {
    try {
        await testConnection();

        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}`);
            console.log(`Ambiente: ${process.env.NODE_ENV || 'development'}`);
        });
    } catch (err) {
        console.log('Erro ao iniciar servidor:', error);
        process.exit(1);
    }
}

startServer();

module.exports = app;

