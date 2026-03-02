import mysql, { Pool } from 'mysql2/promise';
import 'dotenv/config';


if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_PASSWORD || !process.env.DB_DATABASE) {
    throw new Error("Missing critical Database Environment Variables");
}

const pool: Pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    port: Number(process.env.DB_PORT) || 3306,
    waitForConnections: true,
    connectionLimit: 50,
    queueLimit: 0,
    timezone: 'Z'
});

export default pool;