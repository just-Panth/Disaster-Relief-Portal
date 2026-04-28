-- =============================================================
-- Disaster Relief Portal — Database Migration Script
-- =============================================================
-- Run this script ONCE in your PostgreSQL database using:
--   psql -U <your_user> -d <your_db_name> -f schema.sql
-- OR paste it into pgAdmin's Query Tool and execute.
--
-- This script is SAFE to run on an existing database.
-- All statements use IF NOT EXISTS / ADD COLUMN IF NOT EXISTS.
-- =============================================================

-- -------------------------------------------------------------
-- EXISTING TABLES (for reference on a fresh install)
-- -------------------------------------------------------------

CREATE TABLE IF NOT EXISTS disaster (
  disaster_id   SERIAL PRIMARY KEY,
  disaster_name VARCHAR(255) NOT NULL,
  disaster_type VARCHAR(100),
  location      VARCHAR(255),
  severity      VARCHAR(50),
  status        VARCHAR(50) DEFAULT 'Active',
  disaster_date DATE
);

CREATE TABLE IF NOT EXISTS relief_camp (
  camp_id     SERIAL PRIMARY KEY,
  camp_name   VARCHAR(255),
  location    VARCHAR(255),
  capacity    INTEGER DEFAULT 0,
  occupied    INTEGER DEFAULT 0,
  disaster_id INTEGER REFERENCES disaster(disaster_id)
);

CREATE TABLE IF NOT EXISTS resource (
  resource_id        SERIAL PRIMARY KEY,
  resource_type      VARCHAR(100) UNIQUE NOT NULL,
  total_quantity     INTEGER DEFAULT 0,
  available_quantity INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS volunteer (
  volunteer_id   SERIAL PRIMARY KEY,
  volunteer_name VARCHAR(255),
  skill          VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS resource_request (
  request_id         SERIAL PRIMARY KEY,
  resource_id        INTEGER REFERENCES resource(resource_id),
  requested_quantity INTEGER,
  camp_id            INTEGER REFERENCES relief_camp(camp_id)
);

CREATE TABLE IF NOT EXISTS resource_allocation (
  allocation_id    SERIAL PRIMARY KEY,
  request_id       INTEGER,
  allocated_quantity INTEGER,
  allocation_date  DATE DEFAULT CURRENT_DATE
);

-- -------------------------------------------------------------
-- NEW: Add camp_code column to relief_camp
-- This is the human-readable ID (e.g. KL01, MH02)
-- used when camp members log in.
-- -------------------------------------------------------------

ALTER TABLE relief_camp
  ADD COLUMN IF NOT EXISTS camp_code VARCHAR(20) UNIQUE;

-- -------------------------------------------------------------
-- NEW: Users table — stores credentials for all roles
-- username  = what they type at login (admin id, volunteer id, member id)
-- entity_id = FK reference to their entity (camp_code or volunteer_id)
-- role      = 'admin' | 'volunteer' | 'reliefcamp'
-- -------------------------------------------------------------

CREATE TABLE IF NOT EXISTS users (
  user_id       SERIAL PRIMARY KEY,
  username      VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role          VARCHAR(50)  NOT NULL,
  entity_id     VARCHAR(100),
  created_at    TIMESTAMP DEFAULT NOW()
);

-- -------------------------------------------------------------
-- NEW: Pending volunteer registration requests
-- Volunteers register → stored here → Admin approves →
-- inserted into volunteer table + users table
-- -------------------------------------------------------------

CREATE TABLE IF NOT EXISTS volunteer_registration_request (
  request_id          SERIAL PRIMARY KEY,
  volunteer_name      VARCHAR(255) NOT NULL,
  skill               VARCHAR(255),
  disaster_id         INTEGER,
  proposed_username   VARCHAR(100) NOT NULL,
  password_hash       VARCHAR(255) NOT NULL,
  submitted_at        TIMESTAMP DEFAULT NOW()
);

-- -------------------------------------------------------------
-- NEW: Pending new relief camp registration requests
-- New camps register → stored here → Admin approves →
-- inserted into relief_camp table with auto-generated camp_code
-- -------------------------------------------------------------

CREATE TABLE IF NOT EXISTS camp_registration_request (
  request_id   SERIAL PRIMARY KEY,
  camp_name    VARCHAR(255) NOT NULL,
  state        VARCHAR(100) NOT NULL,
  disaster_id  INTEGER,
  capacity     INTEGER DEFAULT 0,
  submitted_at TIMESTAMP DEFAULT NOW()
);

-- =============================================================
-- DONE. After running this script:
--
-- 1. Make sure backend dependencies are installed:
--      cd backend && npm install
--
-- 2. Start the backend:
--      npm start
--
-- 3. On FIRST startup the server will auto-create a default
--    admin account and print the credentials to the console.
--    CHANGE THE PASSWORD AFTER FIRST LOGIN.
-- =============================================================
