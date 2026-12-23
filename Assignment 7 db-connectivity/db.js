const fs = require('node:fs');
const path = require('node:path');
process.loadEnvFile && fs.existsSync(path.join(__dirname, '.env')) &&
    process.loadEnvFile(path.join(__dirname, '.env'));

const engine = process.env.DB_ENGINE || 'sqlite';
let db;

if (engine === 'mysql') {
    db = require('mysql2/promise').createPool({
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT || 3306),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME || 'assignment7',
        dateStrings: true
    });
} else if (engine === 'sqlite') {
    const { DatabaseSync } = require('node:sqlite');
    db = new DatabaseSync(process.env.SQLITE_FILE || ':memory:');
    const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    db.exec('PRAGMA foreign_keys = ON');
    db.exec(schema.replaceAll('AUTO_INCREMENT', 'AUTOINCREMENT'));
} else {
    throw new Error('DB_ENGINE must be mysql or sqlite');
}

async function select(sql, params = []) {
    if (engine === 'sqlite') return db.prepare(sql).all(...params);
    const [rows] = await db.execute(sql, params);
    return rows;
}

async function change(sql, params) {
    if (engine === 'sqlite') {
        const result = db.prepare(sql).run(...params);
        return { insertId: result.lastInsertRowid, affectedRows: result.changes };
    }
    const [result] = await db.execute(sql, params);
    return result;
}

function close() {
    return engine === 'sqlite' ? db.close() : db.end();
}

module.exports = { select, change, close, engine };
