const detallesModulo = document.getElementById("detalles-modulo");
const edadInput = document.getElementById("edad");

edadInput.addEventListener("input", function () {
    const edad = parseInt(edadInput.value, 10);
    detallesModulo.innerHTML = ""; // Limpiar contenido anterior

    if (!isNaN(edad)) {
        if (edad >= 4 && edad <= 6) {
            detallesModulo.innerHTML = `
                <strong>Características:</strong>
                <ul>
                    <li>Juegos recreativos y deportivos.</li>
                    <li>Actividades adaptadas a la edad.</li>
                    <li>Pileta recreativa supervisada.</li>
                </ul>
            `;
        } else if (edad >= 7 && edad <= 10) {
            detallesModulo.innerHTML = `
                <strong>Características:</strong>
                <ul>
                    <li>Desafíos deportivos.</li>
                    <li>Eco-juegos y juegos de agua.</li>
                    <li>Aventuras temáticas y torneos relámpagos.</li>
                </ul>
            `;
        } else if (edad >= 11 && edad <= 12) {
            detallesModulo.innerHTML = `
                <strong>Características:</strong>
                <ul>
                    <li>Actividades avanzadas de deportes.</li>
                    <li>Circuitos de movimiento y competencias.</li>
                    <li>Juegos cooperativos y pileta recreativa.</li>
                </ul>
            `;
        } else {
            detallesModulo.innerHTML = `<p>Edad fuera del rango permitido (4 a 12 años).</p>`;
        }
    }
});

document.getElementById("payment-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const modulo = document.getElementById("modulo").value;

    const paymentDetails = {
        title: `Colonia Estrella de Mar - ${modulo}`,
        description: `Pago para ${nombre}`,
        price: modulo === "completo" ? 330000 : 210000,
    };

    alert(`Redirigiendo al pago de Mercado Pago:\n\nNombre: ${nombre}\nMódulo: ${modulo}\nPrecio: $${paymentDetails.price.toLocaleString()}`);
    
    // Simulación de redirección a pasarela de pago
    window.location.href = "https://www.mercadopago.com";
});
