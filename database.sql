CREATE DATABASE IF NOT EXISTS api_sql
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE api_sql;

CREATE TABLE IF NOT EXISTS usuarios (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(120) NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_usuarios_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS productos (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  descripcion TEXT NULL,
  precio DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  stock INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT chk_productos_precio CHECK (precio >= 0),
  CONSTRAINT chk_productos_stock CHECK (stock >= 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_productos_nombre ON productos (nombre);

INSERT INTO usuarios (nombre, email, password)
SELECT 'Admin Demo', 'admin@demo.com', '$2b$10$PTLa5.FZFjaHS2OfbmNsm.Ew1PX1oIw0XmkIeUVmfQH8/qo6Uh6fO'
WHERE NOT EXISTS (
  SELECT 1 FROM usuarios WHERE email = 'admin@demo.com'
);

INSERT INTO productos (nombre, descripcion, precio, stock)
SELECT 'Teclado', 'Teclado mecanico para pruebas del CRUD', 120000.00, 10
WHERE NOT EXISTS (
  SELECT 1 FROM productos WHERE nombre = 'Teclado'
);

INSERT INTO productos (nombre, descripcion, precio, stock)
SELECT 'Mouse', 'Mouse inalambrico', 80000.00, 15
WHERE NOT EXISTS (
  SELECT 1 FROM productos WHERE nombre = 'Mouse'
);

INSERT INTO productos (nombre, descripcion, precio, stock)
SELECT 'Monitor', 'Monitor Full HD de 24 pulgadas', 650000.00, 6
WHERE NOT EXISTS (
  SELECT 1 FROM productos WHERE nombre = 'Monitor'
);
