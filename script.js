const botonPedido = document.getElementById("pedidoBtn");

botonPedido.addEventListener("click", () => {
    alert("¡Gracias por tu interés! Los pedidos online estarán disponibles próximamente.");
});

const formulario = document.getElementById("contactForm");

formulario.addEventListener("submit", (evento) => {

    evento.preventDefault();

    const nombre = document.getElementById("nombre").value;

    alert(`Gracias ${nombre}, hemos recibido tu mensaje.`);

    formulario.reset();
});