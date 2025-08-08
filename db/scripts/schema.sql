CREATE DATABASE productividad_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE productividad_db;






-- Tabla de usuarios
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(80) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de tareas académicas
CREATE TABLE tareas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    titulo VARCHAR(120) NOT NULL,
    descripcion TEXT,
    materia VARCHAR(50),
    fecha_entrega DATE,
    prioridad ENUM('baja', 'media', 'alta') DEFAULT 'media',
    estado ENUM('pendiente', 'completada') DEFAULT 'pendiente',
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- Tabla de sesiones de estudio (Pomodoro)
CREATE TABLE sesiones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    tarea_id INT,
    inicio DATETIME NOT NULL,
    fin DATETIME,
    ciclos_pomodoro INT DEFAULT 0,
    duracion INT, -- en minutos
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    FOREIGN KEY (tarea_id) REFERENCES tareas(id) ON DELETE SET NULL
);

-- Tabla de sitios bloqueados por usuario
CREATE TABLE sitios_bloqueados (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    url VARCHAR(255) NOT NULL,
    descripcion VARCHAR(120),
    fecha_agregado DATETIME DEFAULT CURRENT_TIMESTAMP,
    activo BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- Historial de bloqueo de sitios durante sesiones
CREATE TABLE historial_bloqueo (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    sesion_id INT NOT NULL,
    sitio_id INT NOT NULL,
    fecha_bloqueo DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    FOREIGN KEY (sesion_id) REFERENCES sesiones(id) ON DELETE CASCADE,
    FOREIGN KEY (sitio_id) REFERENCES sitios_bloqueados(id) ON DELETE CASCADE
);

-- Tabla de estadísticas por usuario (opcional, si querés guardar resumenes)
CREATE TABLE estadisticas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    fecha DATE NOT NULL,
    tiempo_estudio_total INT DEFAULT 0,  -- minutos
    tareas_completadas INT DEFAULT 0,
    ciclos_pomodoro INT DEFAULT 0,
    sitios_bloqueados INT DEFAULT 0,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

