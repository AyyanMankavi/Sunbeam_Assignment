CREATE TABLE IF NOT EXISTS users (
    user_id INTEGER PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    phone VARCHAR(25),
    designation VARCHAR(100),
    role VARCHAR(50) NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'active'
);

CREATE TABLE IF NOT EXISTS courses (
    course_id INTEGER PRIMARY KEY AUTO_INCREMENT,
    course_name VARCHAR(150) NOT NULL,
    description TEXT,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    total_planned_hours INTEGER NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'active',
    CHECK (end_date >= start_date),
    CHECK (total_planned_hours >= 0)
);

CREATE TABLE IF NOT EXISTS modules (
    module_id INTEGER PRIMARY KEY AUTO_INCREMENT,
    course_id INTEGER NOT NULL,
    module_name VARCHAR(150) NOT NULL,
    description TEXT,
    planned_hours INTEGER NOT NULL CHECK (planned_hours >= 0),
    status VARCHAR(30) NOT NULL DEFAULT 'active',
    FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE RESTRICT
);
