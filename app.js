let auth0Client = null;

// Configuración de Auth0 (REEMPLAZA CON TUS DATOS)
const configureClient = async () => {
    auth0Client = await createAuth0Client({
        domain: "dev-48egysq57qxjd65v.us.auth0.com",
        client_id: "u32V4yuq4Y7ev2X2UN3tGVdIw2l23Lfu"
    });
};

// Manejo de Carrito con Session Storage
function agregarAlCarrito(nombre, precio) {
    let carrito = JSON.parse(sessionStorage.getItem('carrito')) || [];
    carrito.push({ nombre, precio });
    sessionStorage.setItem('carrito', JSON.stringify(carrito));
    renderizarCarrito();
}

function renderizarCarrito() {
    const lista = document.getElementById('lista-carrito');
    const totalElem = document.getElementById('total-precio');
    let carrito = JSON.parse(sessionStorage.getItem('carrito')) || [];
    
    lista.innerHTML = carrito.map(item => `<li>${item.nombre} - $${item.precio}</li>`).join('');
    const total = carrito.reduce((sum, item) => sum + item.precio, 0);
    totalElem.innerText = total;
}

// Validación de Formulario y Pago
document.getElementById('form-pago').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const telefono = document.getElementById('telefono').value;
    
    // Validación: Formato de correo y teléfono numérico [cite: 56, 57]
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const telfRegex = /^[0-9]+$/;

    if (!emailRegex.test(email)) {
        alert("Por favor, ingresa un correo válido.");
        return;
    }
    if (!telfRegex.test(telefono)) {
        alert("El teléfono debe contener solo números.");
        return;
    }

    // Mostrar confirmación [cite: 60, 105]
    document.getElementById('pago-seccion').classList.add('hidden');
    document.getElementById('confirmacion').classList.remove('hidden');
    const carrito = JSON.parse(sessionStorage.getItem('carrito')) || [];
    document.getElementById('detalle-pedido').innerHTML = `
        <p>Total pagado: $${document.getElementById('total-precio').innerText}</p>
        <p>Enviaremos tus productos a la dirección indicada.</p>
    `;
});

// Inicialización de Auth0 y Cierre de Sesión
window.onload = async () => {
    await configureClient();
    
    const query = window.location.search;
    if (query.includes("code=") && query.includes("state=")) {
        await auth0Client.handleRedirectCallback();
        window.history.replaceState({}, document.title, "/");
    }

    const isAuthenticated = await auth0Client.isAuthenticated();
    if (isAuthenticated) {
        const user = await auth0Client.getUser();
        document.getElementById('btn-login').classList.add('hidden');
        document.getElementById('user-info').classList.remove('hidden');
        document.getElementById('welcome-msg').innerText = `¡Bienvenido, ${user.name}!`; // [cite: 35]
    }

    document.getElementById('btn-login').onclick = () => auth0Client.loginWithRedirect();
    
    document.getElementById('btn-logout').onclick = () => {
        sessionStorage.clear(); // Limpiar Session Storage al cerrar sesión [cite: 83]
        auth0Client.logout({ returnTo: window.location.origin });
    };

    renderizarCarrito();
};