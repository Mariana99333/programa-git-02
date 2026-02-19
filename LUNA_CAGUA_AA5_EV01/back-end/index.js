document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("empleadosform");
    const mensaje = document.getElementById("mensaje");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const usuario = document.getElementById("usuario").value.trim();
        const password = document.getElementById("password").value.trim();

        try {
            // Llamada al servicio web (AA5)
            const response = await fetch('http://localhost:3000/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ usuario, password })
            });

            const result = await response.json();

            if (response.ok) {
                mensaje.textContent = result.message + " ✅";
                mensaje.style.color = "green";
                localStorage.setItem("usuarioActivo", usuario);
                setTimeout(() => window.location.href = "home.html", 1000);
            } else {
                mensaje.textContent = result.message + " ❌";
                mensaje.style.color = "red";
            }
        } catch (error) {
            mensaje.textContent = "Servidor no disponible ⚠️";
        }
    });
});