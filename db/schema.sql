-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS gestor_clientes;
USE gestor_clientes;

-- Crear la tabla clientes con todos los campos obligatorios
CREATE TABLE IF NOT EXISTS clientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    documento VARCHAR(20) NOT NULL UNIQUE, -- El documento debe ser único [cite: 30, 43]
    correo VARCHAR(100) NOT NULL,
    estado ENUM('ACTIVO', 'INACTIVO') DEFAULT 'ACTIVO', -- Estados obligatorios [cite: 25]
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);