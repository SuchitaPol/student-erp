CREATE DATABASE IF NOT EXISTS student_erp;
USE student_erp;

-- Drop tables if they exist to ensure a clean state
DROP TABLE IF EXISTS notifications;
DROP TABLE IF EXISTS progress;
DROP TABLE IF EXISTS feedback;
DROP TABLE IF EXISTS attendance;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL,
    class_name VARCHAR(100),
    status VARCHAR(50),
    subject VARCHAR(100)
);

CREATE TABLE attendance (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    date DATE NOT NULL,
    status VARCHAR(50) NOT NULL
);

CREATE TABLE feedback (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    student_name VARCHAR(255),
    teacher_name VARCHAR(255),
    subject VARCHAR(255),
    message TEXT,
    date DATE
);

CREATE TABLE progress (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    subject VARCHAR(255) NOT NULL,
    marks INT,
    grade VARCHAR(10)
);

CREATE TABLE notifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT,
    class_name VARCHAR(100),
    title VARCHAR(255),
    message TEXT,
    type VARCHAR(50),
    date DATE
);

CREATE TABLE classes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description VARCHAR(255),
    teacher_id BIGINT,
    FOREIGN KEY (teacher_id) REFERENCES users(id)
);

-- SEED DATA
-- Password for all is 'password123' (encoded as $2a$10$8.UnVuG9HHgffUDAlk8qfOuVGkqRzgVymGe07xd00DMp9G9R1SXM.)
INSERT INTO users (name, email, password, role, class_name, status, subject) VALUES
('Admin User', 'admin@example.com', '$2a$10$8.UnVuG9HHgffUDAlk8qfOuVGkqRzgVymGe07xd00DMp9G9R1SXM.', 'admin', NULL, 'Active', NULL),
('Teacher One', 'teacher1@example.com', '$2a$10$8.UnVuG9HHgffUDAlk8qfOuVGkqRzgVymGe07xd00DMp9G9R1SXM.', 'teacher', 'Class A', 'Active', 'Mathematics'),
('Student One', 'student1@example.com', '$2a$10$8.UnVuG9HHgffUDAlk8qfOuVGkqRzgVymGe07xd00DMp9G9R1SXM.', 'student', 'Class A', 'Active', NULL),
('Student Two', 'student2@example.com', '$2a$10$8.UnVuG9HHgffUDAlk8qfOuVGkqRzgVymGe07xd00DMp9G9R1SXM.', 'student', 'Class A', 'Active', NULL),
('Student Three', 'student3@example.com', '$2a$10$8.UnVuG9HHgffUDAlk8qfOuVGkqRzgVymGe07xd00DMp9G9R1SXM.', 'student', 'Class B', 'Active', NULL);

INSERT INTO classes (name, description, teacher_id) VALUES
('Class A', 'Mathematics Advanced Class', 2),
('Class B', 'Physics Basic Class', NULL);


