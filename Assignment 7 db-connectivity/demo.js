const assert = require('node:assert/strict');
const cms = require('./index');
const { engine } = require('./db');
const { randomUUID } = require('node:crypto');

async function run() {
    console.log('Database:', engine);
    const email = randomUUID() + '@example.com';
    let user, course, mod;
    try {
        user = await cms.createUser('Riya', email, 'Demo-only', '9876543210', 'Tutor', 'faculty');
        assert.ok(user > 0);
        assert.ok((await cms.getAllUsers()).some(row => row.user_id === user));
        assert.equal((await cms.getUserByEmail(email)).user_id, user);
        assert.equal(await cms.updateUser(user, 'Riya Patil', '9876543211', 'Trainer'), 1);
        assert.equal(await cms.updateUserStatus(user, 'inactive'), 1);
        const person = await cms.getUserById(user);
        assert.equal(person.name, 'Riya Patil');
        assert.equal(person.status, 'inactive');
        assert.ok(!('password_hash' in person));
        console.table([person]);

        course = await cms.createCourse('MERN', 'Web development', '2027-01-01', '2027-02-01', 60);
        assert.ok(course > 0);
        assert.ok((await cms.getAllCourses()).some(row => row.course_id === course));
        assert.equal(await cms.updateCourse(course, 'MERN Stack', 'Full stack', '2027-01-02', '2027-02-10', 75), 1);
        assert.equal(await cms.updateCourseStatus(course, 'planned'), 1);
        const details = await cms.getCourseById(course);
        assert.equal(details.total_planned_hours, 75);
        assert.ok((await cms.getCoursesByStatus('planned')).some(row => row.course_id === course));
        console.table([details]);

        mod = await cms.createModule(course, 'Node', 'Introduction', 10);
        assert.ok(mod > 0);
        assert.ok((await cms.getAllModules()).some(row => row.module_id === mod));
        assert.equal(await cms.updateModule(mod, 'Node.js', 'Database connectivity', 15), 1);
        assert.equal(await cms.updateModuleStatus(mod, 'completed'), 1);
        const lesson = await cms.getModuleById(mod);
        assert.equal(lesson.status, 'completed');
        assert.equal(lesson.planned_hours, 15);
        assert.ok((await cms.getModulesByCourse(course)).some(row => row.module_id === mod));
        console.table([lesson]);

        assert.equal(await cms.deleteModule(mod), 1);
        assert.equal(await cms.getModuleById(mod), null);
        mod = null;
        assert.equal(await cms.deleteCourse(course), 1);
        assert.equal(await cms.getCourseById(course), null);
        course = null;
        assert.equal(await cms.deleteUser(user), 1);
        assert.equal(await cms.getUserById(user), null);
        assert.equal(await cms.getUserByEmail(email), null);
        user = null;
        console.log('All 21 functions passed. Demo rows removed.');
    } finally {
        if (mod) await cms.deleteModule(mod);
        if (course) await cms.deleteCourse(course);
        if (user) await cms.deleteUser(user);
    }
}

run().finally(cms.close).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
});
