-- Medicine Management System - Database Schema
-- You do NOT have to run this manually: Spring Boot (spring.jpa.hibernate.ddl-auto=update)
-- will create the database/table automatically on first run.
-- This script is provided in case you want to set it up manually or seed sample data.

CREATE DATABASE IF NOT EXISTS medicine_management_db;
USE medicine_management_db;

CREATE TABLE IF NOT EXISTS medicines (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    generic_name VARCHAR(255),
    manufacturer VARCHAR(255),
    category VARCHAR(100),
    batch_number VARCHAR(100) UNIQUE,
    quantity INT NOT NULL DEFAULT 0,
    unit_price DOUBLE NOT NULL DEFAULT 0.0,
    expiry_date DATE NOT NULL,
    manufacture_date DATE,
    description VARCHAR(500)
);

-- Sample data
INSERT INTO medicines (name, generic_name, manufacturer, category, batch_number, quantity, unit_price, expiry_date, manufacture_date, description)
VALUES
('Paracetamol 500mg', 'Paracetamol', 'Cipla Ltd', 'Tablet', 'BATCH-P500-01', 200, 0.50, '2027-06-30', '2025-06-01', 'Pain reliever and fever reducer'),
('Amoxicillin 250mg', 'Amoxicillin', 'Sun Pharma', 'Capsule', 'BATCH-AMX-02', 120, 1.20, '2027-01-15', '2025-08-10', 'Antibiotic for bacterial infections'),
('Cetirizine 10mg', 'Cetirizine Hydrochloride', 'Dr. Reddy''s', 'Tablet', 'BATCH-CTZ-03', 300, 0.30, '2027-09-20', '2025-09-01', 'Antihistamine for allergy relief'),
('Cough Syrup', 'Dextromethorphan', 'GSK', 'Syrup', 'BATCH-CGH-04', 60, 3.50, '2026-12-01', '2025-05-15', 'Relieves cough and cold symptoms'),
('Insulin Glargine', 'Insulin Glargine', 'Novo Nordisk', 'Injection', 'BATCH-INS-05', 40, 15.00, '2026-11-10', '2025-10-01', 'Long-acting insulin for diabetes management');
