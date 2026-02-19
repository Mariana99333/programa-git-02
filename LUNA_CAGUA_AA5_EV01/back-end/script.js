document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("empleadosform");
    const mensaje = document.getElementById("mensaje");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        
        // Limpiar mensaje previo
        mensaje.textContent = "Cargando..."; 
        
        const usuario = document.getElementById("usuario").value.trim();
        const password = document.getElementById("password").value.trim();

        try {
            console.log("Enviando datos a la API..."); // Depuración en consola

            const response = await fetch('http://localhost:3000/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ usuario, password })
            });

            const result = await response.json();

            if (response.ok) {
                // ÉXITO (AA5)
                mensaje.textContent = "✅ " + result.message;
                mensaje.style.color = "green";
                localStorage.setItem("usuarioActivo", usuario);
                
                setTimeout(() => {
                    window.location.href = "home.html";
                }, 1500);
            } else {
                // ERROR DE CREDENCIALES (AA5)
                mensaje.textContent = "❌ " + (result.message || "Credenciales inválidas");
                mensaje.style.color = "red";
            }
        } catch (error) {
            // ERROR DE CONEXIÓN
            console.error("Error de Fetch:", error);
            mensaje.textContent = "⚠️ No se pudo conectar con el servidor (¿Está node server.js corriendo?)";
            mensaje.style.color = "orange";
        }
    });
});
