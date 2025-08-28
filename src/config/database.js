const mysql = require('mysql2');

require('dotenv').config();

const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'mvc-nodejs',
    waitForConnections: true,
    conectionLimit: 10,
    queueLimit: 0
};

const pool = mysql.createPool(dbConfig);
const promisePool = pool.promise();

async function testConection() {
    try {
        const connection = await promisePool.getConnection();
        console.log('✅ Conectado ao MySQL com sucesso!');
        connection.release();
    } catch (err) {
        console.log('❌ Erro ao conectar com MySQL:', error.message);
        process.exit(1);
    }
}
module.exports = {
    pool: promisePool,
    testConection
};