CREATE DATABASE sistema_usuarios;

CREATE TABLE sistema_usuarios.usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

-- Insertamos un usuario inicial para probar el login
INSERT INTO sistema_usuarios.usuarios (usuario, password) VALUES ('admin', '1234');

ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY '39674113Luna*';
FLUSH PRIVILEGES;

ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'tu_password';

FLUSH PRIVILEGES;

ALTER USER 'root'@'localhost' IDENTIFIED WITH caching_sha2_password BY '39674113Luna*';
FLUSH PRIVILEGES;