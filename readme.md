

Proyecto desarrollado para la asignatura **Taller de plataformas Web** (Semana 6 - AIEP).

Funcionalidades
- **Autenticación con Auth0:** Inicio de sesión seguro que muestra un mensaje de bienvenida personalizado con el nombre del usuario.
- **Gestión de Carrito:** Selección de productos de tres categorías (Camisetas, Pantalones, Accesorios).
- **Session Storage:** Los datos del carrito persisten durante la navegación y se eliminan automáticamente al cerrar sesión para garantizar la seguridad.
- **Validación de Formularios:** Control de formatos para correo electrónico y campos numéricos en el proceso de pago.

Tecnologías utilizadas
- HTML5, CSS3 y JavaScript (ES6+).
- Auth0 SPA SDK.
- Web Storage API.

Cómo ejecutarlo
1. Clonar el repositorio.
2. Configurar un servidor local (ej. Live Server en VS Code) en el puerto `5500`.
3. Configurar las credenciales de Auth0 en `app.js`.