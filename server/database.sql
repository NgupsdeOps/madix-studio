-- ==========================================================================
-- MADIX STUDIO — MYSQL DATABASE SCHEMA
-- ==========================================================================

CREATE DATABASE IF NOT EXISTS madix_studio_db;
USE madix_studio_db;

-- 1. Contact Form Enquiries Table
CREATE TABLE IF NOT EXISTS contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    privacy_consent BOOLEAN NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Project Quotation Enquiries Table
CREATE TABLE IF NOT EXISTS project_quotes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    country VARCHAR(100) DEFAULT 'South Africa',
    business_name VARCHAR(150),
    project_type VARCHAR(100) NOT NULL,
    has_existing_website VARCHAR(10),
    existing_url VARCHAR(255),
    features TEXT,
    page_count VARCHAR(50),
    budget_range VARCHAR(100),
    currency VARCHAR(20),
    target_timeline VARCHAR(100),
    description TEXT NOT NULL,
    reference_sites VARCHAR(255),
    privacy_consent BOOLEAN NOT NULL,
    status VARCHAR(50) DEFAULT 'Pending Review',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Payment Transactions Table (Paystack Integration)
CREATE TABLE IF NOT EXISTS payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    reference VARCHAR(150) UNIQUE NOT NULL,
    email VARCHAR(150) NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'ZAR',
    status VARCHAR(50) DEFAULT 'Initialized',
    gateway_response TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);