const { select, change } = require('./db');

async function getAllCourses() {
    const rows = await select(
        `SELECT * FROM courses ORDER BY course_id`
    );
    return rows;
}

async function getCourseById(courseId) {
    const rows = await select(
        `SELECT * FROM courses
         WHERE course_id = ?`,
        [courseId]
    );
    return rows[0] ?? null;
}

async function getCoursesByStatus(status) {
    const rows = await select(
        `SELECT * FROM courses
         WHERE status = ? ORDER BY course_id`,
        [status]
    );
    return rows;
}

async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    const result = await change(
        `INSERT INTO courses (course_name, description, start_date, end_date, total_planned_hours)
         VALUES (?, ?, ?, ?, ?)`,
        [courseName, description, startDate, endDate, totalPlannedHours]
    );
    return result.insertId;
}

async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    const result = await change(
        `UPDATE courses
         SET course_name = ?, description = ?, start_date = ?, end_date = ?, total_planned_hours = ?
         WHERE course_id = ?`,
        [courseName, description, startDate, endDate, totalPlannedHours, courseId]
    );
    return result.affectedRows;
}

async function updateCourseStatus(courseId, status) {
    const result = await change(
        `UPDATE courses
         SET status = ?
         WHERE course_id = ?`,
        [status, courseId]
    );
    return result.affectedRows;
}

async function deleteCourse(courseId) {
    const result = await change(
        `DELETE FROM courses
         WHERE course_id = ?`,
        [courseId]
    );
    return result.affectedRows;
}

module.exports = {
    getAllCourses,
    getCourseById,
    getCoursesByStatus,
    createCourse,
    updateCourse,
    updateCourseStatus,
    deleteCourse
};
