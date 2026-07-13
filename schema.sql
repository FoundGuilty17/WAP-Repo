CREATE DATABASE IF NOT EXISTS taylors_event;
USE taylors_event;

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    student_id VARCHAR(50) UNIQUE NULL,
    bio TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Events Table
CREATE TABLE IF NOT EXISTS events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    event_date DATE NOT NULL,
    event_time TIME NOT NULL,
    category VARCHAR(50) NOT NULL,
    location VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    capacity INT NOT NULL,
    image_url VARCHAR(255) DEFAULT 'https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg',
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 3. Event Attendees (Pivot Table for joining events)
CREATE TABLE IF NOT EXISTS event_attendees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    event_id INT NOT NULL,
    user_id INT NOT NULL,
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_user_event (event_id, user_id),
    FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Populate initial dummy event data matching your assignment design
INSERT INTO events (title, event_date, event_time, category, location, description, capacity, image_url) VALUES
('Tech Innovation Summit 2026', '2026-07-15', '09:00:00', 'academic', 'Main Auditorium, Block A', 'Annual technology summit featuring industry leaders and innovative showcases.', 500, 'https://images.pexels.com/photos/1540542/pexels-photo-1540542.jpeg'),
('Inter-Faculty Basketball Championship', '2026-07-18', '14:00:00', 'sports', 'Sports Complex', 'Watch faculties compete for the championship trophy.', 200, 'https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg');