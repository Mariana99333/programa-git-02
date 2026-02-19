EVIDENCIAS GA7-220501096: AA2-EV01 y AA5-EV01
-----------------------------------------------------------
APRENDIZ: Luna Mariana Cagua Clavijo
FECHA: 19 de Febrero de 2026
ADSO FICHA: 3070129

1. ENLACE DEL REPOSITORIO (GitHub/GitLab):
https://github.com/Mariana99333/LUNA_CAGUA_AA5_EV01_DISE-O-DESARROLLO-SERVICIO-WEB.git
https://github.com/Mariana99333/LUNA_CAGUA_AA2_EV01_CODMODULOS.git

2. REQUISITOS PARA LA EJECUCIÓN:
- Node.js (Versión LTS recomendada).
- MySQL Server (XAMPP, WAMP o Instalación independiente).
- Navegador web moderno.

3. INSTRUCCIONES DE DESPLIEGUE:
A. Base de Datos:
   - Importar el archivo 'script_db.sql' incluido en la carpeta o ejecutar 
     el script de creación de tabla en su gestor (DBeaver/MySQL Workbench).

B. Backend:
   - Abrir una terminal en la carpeta 'back-end'.
   - Ejecutar el comando: npm install (para descargar dependencias).
   - Ejecutar el comando: node server.js (para iniciar el servicio web).

C. Frontend:
   - Abrir el archivo 'index.html' en el navegador.

4. NOTAS TÉCNICAS:
- El servicio web de autenticación (AA5) responde con mensajes JSON 
  de éxito o error según las credenciales ingresadas.
- El módulo de gestión (AA2) realiza operaciones CRUD completas 
  conectadas directamente a la base de datos MySQL.