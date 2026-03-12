CREATE DATABASE IF NOT EXISTS intern_backend;
USE intern_backend;

CREATE TABLE users (
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(255),
 email VARCHAR(255) UNIQUE,
 password_hash VARCHAR(255),
 role ENUM('admin','manager','worker') DEFAULT 'worker',
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE projects (
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(255),
 description TEXT,
 start_date DATE,
 end_date DATE,
 status ENUM('planned','active','completed') DEFAULT 'planned',
 created_by INT,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (created_by) REFERENCES users(id)
);

CREATE TABLE daily_reports (
 id INT AUTO_INCREMENT PRIMARY KEY,
 project_id INT,
 user_id INT,
 date DATE,
 work_description TEXT,
 weather VARCHAR(255),
 worker_count INT,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (project_id) REFERENCES projects(id),
 FOREIGN KEY (user_id) REFERENCES users(id)
);