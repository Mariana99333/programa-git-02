const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

// Conexión a MySQL (AA2)
const db = mysql.createPool({
    host: 'localhost',
    user: 'root', 
    password: '39674113Luna*',     
    database: 'sistema_usuarios',
    port: 3306,
}).promise();

// ==========================================
// SERVICIO DE LOGIN (AA5 - Diseño Servicios Web)
// ==========================================
// REEMPLAZO PARA LOGIN (Con depuración detallada)
app.post('/api/login', async (req, res) => {
    try {
        const { usuario, password } = req.body;
        console.log(`>>> Intento de login: Usuario[${usuario}]`);

        // Validamos conexión antes de la consulta
        const [rows] = await db.query('SELECT * FROM usuarios WHERE usuario = ? AND password = ?', [usuario, password]);

        if (rows.length > 0) {
            console.log("✅ Login exitoso");
            res.json({ success: true, message: "Autenticación satisfactoria" });
        } else {
            console.log("❌ Credenciales incorrectas");
            res.status(401).json({ success: false, message: "Error en la autenticación" });
        }
    } catch (error) {
        // AQUÍ VERÁS EL ERROR REAL EN TU TERMINAL DE VS CODE
        console.error("!!! ERROR INTERNO DEL SERVIDOR:");
        console.error("Código de error:", error.code);
        console.error("Mensaje:", error.message);

        res.status(500).json({ 
            success: false, 
            message: "Error interno: " + error.code 
        });
    }
});
// ==========================================
// CRUD DE USUARIOS (AA2 - Codificación de Módulos)
// ==========================================

// CONSULTA (Read)
app.get('/api/usuarios', async (req, res) => {
    const [rows] = await db.query('SELECT id, usuario FROM usuarios');
    res.json(rows);
});

// INSERCIÓN (Create)
app.post('/api/usuarios', async (req, res) => {
    const { usuario, password } = req.body;
    await db.query('INSERT INTO usuarios (usuario, password) VALUES (?, ?)', [usuario, password]);
    res.json({ message: "Usuario creado" });
});

// ACTUALIZACIÓN (Update)
app.put('/api/usuarios/:id', async (req, res) => {
    const { id } = req.params;
    const { usuario, password } = req.body;
    await db.query('UPDATE usuarios SET usuario = ?, password = ? WHERE id = ?', [usuario, password, id]);
    res.json({ message: "Usuario actualizado" });
});

// ELIMINACIÓN (Delete)
app.delete('/api/usuarios/:id', async (req, res) => {
    const { id } = req.params;
    await db.query('DELETE FROM usuarios WHERE id = ?', [id]);
    res.json({ message: "Usuario eliminado" });
});

app.listen(3000, () => console.log("Servidor corriendo en el puerto 3000"));