const { select, change } = require('./db');
const { randomBytes, scrypt } = require('node:crypto');
const deriveKey = require('node:util').promisify(scrypt);

async function getAllUsers() {
    const rows = await select(
        `SELECT user_id, name, email, phone, designation, role, status FROM users ORDER BY user_id`
    );
    return rows;
}

async function getUserById(userId) {
    const rows = await select(
        `SELECT user_id, name, email, phone, designation, role, status FROM users
         WHERE user_id = ?`,
        [userId]
    );
    return rows[0] ?? null;
}

async function getUserByEmail(email) {
    const rows = await select(
        `SELECT user_id, name, email, phone, designation, role, status FROM users
         WHERE email = ? ORDER BY user_id`,
        [email]
    );
    return rows[0] ?? null;
}

async function createUser(name, email, password, phone, designation, role) {
    const salt = randomBytes(16).toString('hex');
    const hash = await deriveKey(password, salt, 64);
    const passwordHash = salt + ':' + hash.toString('hex');
    const result = await change(
        `INSERT INTO users (name, email, password_hash, phone, designation, role)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [name, email, passwordHash, phone, designation, role]
    );
    return result.insertId;
}

async function updateUser(userId, name, phone, designation) {
    const result = await change(
        `UPDATE users
         SET name = ?, phone = ?, designation = ?
         WHERE user_id = ?`,
        [name, phone, designation, userId]
    );
    return result.affectedRows;
}

async function updateUserStatus(userId, status) {
    const result = await change(
        `UPDATE users
         SET status = ?
         WHERE user_id = ?`,
        [status, userId]
    );
    return result.affectedRows;
}

async function deleteUser(userId) {
    const result = await change(
        `DELETE FROM users
         WHERE user_id = ?`,
        [userId]
    );
    return result.affectedRows;
}

module.exports = {
    getAllUsers,
    getUserById,
    getUserByEmail,
    createUser,
    updateUser,
    updateUserStatus,
    deleteUser
};
