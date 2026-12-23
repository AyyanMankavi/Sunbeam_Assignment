const { select, change } = require('./db');

async function getAllModules() {
    const rows = await select(
        `SELECT * FROM modules ORDER BY module_id`
    );
    return rows;
}

async function getModuleById(moduleId) {
    const rows = await select(
        `SELECT * FROM modules
         WHERE module_id = ?`,
        [moduleId]
    );
    return rows[0] ?? null;
}

async function getModulesByCourse(courseId) {
    const rows = await select(
        `SELECT * FROM modules
         WHERE course_id = ? ORDER BY module_id`,
        [courseId]
    );
    return rows;
}

async function createModule(courseId, moduleName, description, plannedHours) {
    const result = await change(
        `INSERT INTO modules (course_id, module_name, description, planned_hours)
         VALUES (?, ?, ?, ?)`,
        [courseId, moduleName, description, plannedHours]
    );
    return result.insertId;
}

async function updateModule(moduleId, moduleName, description, plannedHours) {
    const result = await change(
        `UPDATE modules
         SET module_name = ?, description = ?, planned_hours = ?
         WHERE module_id = ?`,
        [moduleName, description, plannedHours, moduleId]
    );
    return result.affectedRows;
}

async function updateModuleStatus(moduleId, status) {
    const result = await change(
        `UPDATE modules
         SET status = ?
         WHERE module_id = ?`,
        [status, moduleId]
    );
    return result.affectedRows;
}

async function deleteModule(moduleId) {
    const result = await change(
        `DELETE FROM modules
         WHERE module_id = ?`,
        [moduleId]
    );
    return result.affectedRows;
}

module.exports = {
    getAllModules,
    getModuleById,
    getModulesByCourse,
    createModule,
    updateModule,
    updateModuleStatus,
    deleteModule
};
