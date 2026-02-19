// URL base de nuestro servidor Node.js
const API_URL = "http://localhost:3000/api/usuarios";

const tabla = document.getElementById("tablaUsuarios");
const usuarioInput = document.getElementById("usuario");
const passwordInput = document.getElementById("password");
const userIdInput = document.getElementById("userId");

const usuarioActivo = localStorage.getItem("usuarioActivo");

// Protección de ruta: si no hay sesión, vuelve al login
if (!usuarioActivo) {
    window.location.href = "index.html";
}

document.getElementById("bienvenida").textContent = "Bienvenido " + usuarioActivo;

// =================== MOSTRAR LISTA (Consulta - AA2) ===================
async function renderizar() {
    try {
        const response = await fetch(API_URL);
        const usuarios = await response.json();

        tabla.innerHTML = "";
        usuarios.forEach(emp => {
            tabla.innerHTML += `
                <tr>
                    <td>${emp.usuario}</td>
                    <td>
                        <button onclick="editar('${emp.id}', '${emp.usuario}')">Editar</button>
                        <button onclick="eliminar('${emp.id}')">Eliminar</button>
                    </td>
                </tr>
            `;
        });
    } catch (error) {
        console.error("Error al cargar usuarios:", error);
    }
}

// Llamada inicial para cargar la tabla
renderizar();

// =================== GUARDAR (Inserción y Actualización - AA2) ===================
document.getElementById("guardarBtn").addEventListener("click", async () => {
    const usuario = usuarioInput.value.trim();
    const password = passwordInput.value.trim();
    const id = userIdInput.value;

    if (!usuario || !password) {
        alert("Completa los campos");
        return;
    }

    const datos = { usuario, password };

    try {
        if (id) {
            // ACTUALIZAR (PUT)
            await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            });
        } else {
            // CREAR (POST)
            await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            });
        }

        limpiar();
        renderizar();
    } catch (error) {
        alert("Error al guardar datos");
    }
});

// =================== EDITAR (Preparar campos) ===================
function editar(id, usuario) {
    // Nota: Por seguridad, la contraseña no se suele traer. 
    // El usuario deberá escribir una nueva o podemos ajustar el backend.
    userIdInput.value = id;
    usuarioInput.value = usuario;
    passwordInput.value = ""; // Se deja vacío para que el usuario ingrese la nueva
    passwordInput.focus();
}

// =================== ELIMINAR (Eliminación - AA2) ===================
async function eliminar(id) {
    if (!confirm("¿Eliminar usuario?")) return;

    try {
        await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        renderizar();
    } catch (error) {
        alert("Error al eliminar");
    }
}

// =================== LIMPIAR ===================
function limpiar() {
    userIdInput.value = "";
    usuarioInput.value = "";
    passwordInput.value = "";
}

// =================== LOGOUT ===================
function cerrarSesion() {
    localStorage.removeItem("usuarioActivo");
    window.location.href = "index.html";
}