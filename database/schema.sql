-- Schema Cybersecurity Management System, Etapa 11
-- Rulează automat la prima pornire a containerului MariaDB
-- (montat în /docker-entrypoint-initdb.d prin docker-compose.yml).
-- Pentru a o rula din nou: docker compose down -v, apoi docker compose up -d
-- Numele bazei trebuie să fie același cu DB_NAME din .env.

-- Fără această linie, diacriticele din datele inițiale se pot salva greșit
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS cybersecurity
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
-- baza poate exista deja (creată din MARIADB_DATABASE): îi fixăm setul de caractere
ALTER DATABASE cybersecurity CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE cybersecurity;

DROP TABLE IF EXISTS amenintari;
DROP TABLE IF EXISTS departamente;
DROP TABLE IF EXISTS users;

-- Conturile de utilizator: parola se salvează doar ca hash bcrypt, niciodată ca text
CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- A doua tabelă: departamentul care se ocupă de amenințare (lista comună)
CREATE TABLE departamente (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

-- Tabela entității: o amenințare (incident) de securitate
CREATE TABLE amenintari (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  departament_id INT UNSIGNED NULL,
  titlu VARCHAR(100) NOT NULL,
  remediat BOOLEAN NOT NULL DEFAULT FALSE,
  -- aceleași valori ca SEVERITATI din backend/src/validation.js și frontend/src/constants.js
  severitate ENUM('Critical', 'High', 'Medium', 'Low') NOT NULL DEFAULT 'Medium',
  sursa VARCHAR(50) NOT NULL DEFAULT '',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  -- utilizatorul șters își ia cu el amenințările
  CONSTRAINT fk_amenintari_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  -- departamentul șters lasă amenințarea nealocată
  CONSTRAINT fk_amenintari_departament
    FOREIGN KEY (departament_id) REFERENCES departamente (id) ON DELETE SET NULL,
  INDEX idx_amenintari_user (user_id)
);

-- Date inițiale
INSERT INTO departamente (id, nume) VALUES
  (1, 'Security Operations Center'),
  (2, 'Incident Response'),
  (3, 'Network Security');

-- Utilizatori demo, parola pentru amândoi: parola123 (hash bcrypt, cost 10)
INSERT INTO users (id, nume, email, parola_hash) VALUES
  (1, 'Ana Demo', 'ana@cybersecurity.local',
   '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC'),
  (2, 'Bogdan Demo', 'bogdan@cybersecurity.local',
   '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC');

-- Aceleași cinci amenințări ca în Etapa 10, împărțite între cei doi analiști,
-- ca separarea datelor să se vadă: Ana are 1-3, Bogdan are 4-5.
-- Ultima rămâne fără departament.
INSERT INTO amenintari (user_id, departament_id, titlu, remediat, severitate, sursa) VALUES
  (1, 2, 'WannaCry.v2 Ransomware', FALSE, 'Critical', 'Detecție EDR'),
  (1, 1, 'SQL Injection in Auth Endpoint', TRUE, 'High', 'Patch aplicat'),
  (1, 3, 'Outdated SSL/TLS Protocol', FALSE, 'Medium', 'Network Scan'),
  (2, 1, 'Phishing Campaign - Departament HR', FALSE, 'High', 'Email Gateway'),
  (2, NULL, 'Brute-force SSH pe serverul de test', TRUE, 'Low', 'Firewall');
