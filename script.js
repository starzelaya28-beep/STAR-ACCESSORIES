// ==========================================
// STAR ACCESSORIES - CARRITO DE COMPRAS
// ==========================================

let carrito = [];


// ==========================================
// AGREGAR PRODUCTO AL CARRITO
// ==========================================

function agregarCarrito(nombre, precio) {

    const productoExistente = carrito.find(
        producto => producto.nombre === nombre
    );

    if (productoExistente) {

        productoExistente.cantidad++;

    } else {

        carrito.push({
            nombre: nombre,
            precio: precio,
            cantidad: 1
        });

    }

    actualizarContador();

    mostrarMensaje(
        "✨ " + nombre + " fue agregado al carrito"
    );
}


// ==========================================
// ACTUALIZAR NÚMERO DEL CARRITO
// ==========================================

function actualizarContador() {

    const contador = document.getElementById("contador");

    const cantidadTotal = carrito.reduce(
        (total, producto) => total + producto.cantidad,
        0
    );

    contador.textContent = cantidadTotal;
}


// ==========================================
// MOSTRAR MENSAJE
// ==========================================

function mostrarMensaje(texto) {

    const mensaje = document.createElement("div");

    mensaje.className = "mensaje-carrito";

    mensaje.textContent = texto;

    document.body.appendChild(mensaje);

    setTimeout(() => {

        mensaje.remove();

    }, 2500);
}


// ==========================================
// MOSTRAR CARRITO
// ==========================================

function mostrarCarrito() {

    let modal = document.getElementById("modalCarrito");

    if (!modal) {

        modal = document.createElement("div");

        modal.id = "modalCarrito";

        modal.innerHTML = `
            <div class="carrito-contenido">

                <button class="cerrar-carrito"
                    onclick="cerrarCarrito()">
                    ×
                </button>

                <h2>🛍️ Tu carrito</h2>

                <div id="listaCarrito"></div>

                <div class="total-carrito">
                    <span>Total:</span>
                    <strong id="totalCarrito">L 0.00</strong>
                </div>

                <button
                    class="finalizar-compra"
                    onclick="finalizarCompra()">

                    Finalizar compra ✨

                </button>

                <button
                    class="seguir-comprando"
                    onclick="cerrarCarrito()">

                    Seguir comprando

                </button>

            </div>
        `;

        document.body.appendChild(modal);
    }

    actualizarCarrito();

    modal.classList.add("mostrar");
}


// ==========================================
// ACTUALIZAR CONTENIDO DEL CARRITO
// ==========================================

function actualizarCarrito() {

    const lista = document.getElementById("listaCarrito");

    const totalElemento = document.getElementById("totalCarrito");

    if (!lista) return;

    if (carrito.length === 0) {

        lista.innerHTML = `
            <div class="carrito-vacio">
                <div>🛍️</div>
                <p>Tu carrito está vacío.</p>
                <small>¡Agrega algo que te haga brillar! ✨</small>
            </div>
        `;

        totalElemento.textContent = "L 0.00";

        return;
    }


    lista.innerHTML = "";

    let total = 0;


    carrito.forEach((producto, indice) => {

        const subtotal =
            producto.precio * producto.cantidad;

        total += subtotal;


        const elemento = document.createElement("div");

        elemento.className = "producto-carrito";

        elemento.innerHTML = `

            <div class="producto-carrito-info">

                <h3>${producto.nombre}</h3>

                <p>
                    L ${producto.precio.toFixed(2)}
                    × ${producto.cantidad}
                </p>

            </div>


            <div class="producto-carrito-controles">

                <button onclick="cambiarCantidad(${indice}, -1)">
                    −
                </button>

                <span>${producto.cantidad}</span>

                <button onclick="cambiarCantidad(${indice}, 1)">
                    +
                </button>

                <button
                    class="eliminar-producto"
                    onclick="eliminarProducto(${indice})">

                    🗑️

                </button>

            </div>

        `;

        lista.appendChild(elemento);

    });


    totalElemento.textContent =
        "L " + total.toFixed(2);
}


// ==========================================
// CAMBIAR CANTIDAD
// ==========================================

function cambiarCantidad(indice, cambio) {

    carrito[indice].cantidad += cambio;


    if (carrito[indice].cantidad <= 0) {

        carrito.splice(indice, 1);

    }


    actualizarContador();

    actualizarCarrito();
}


// ==========================================
// ELIMINAR PRODUCTO
// ==========================================

function eliminarProducto(indice) {

    carrito.splice(indice, 1);

    actualizarContador();

    actualizarCarrito();
}


// ==========================================
// CERRAR CARRITO
// ==========================================

function cerrarCarrito() {

    const modal = document.getElementById("modalCarrito");

    if (modal) {

        modal.classList.remove("mostrar");

    }
}


// ==========================================
// FINALIZAR COMPRA POR WHATSAPP
// ==========================================

function finalizarCompra() {

    if (carrito.length === 0) {

        mostrarMensaje(
            "🛍️ Primero agrega un producto al carrito"
        );

        return;
    }


    let mensaje =
        "✨ *NUEVO PEDIDO - STAR ACCESSORIES* ✨\n\n";


    mensaje += "*Productos:*\n";


    let total = 0;


    carrito.forEach(producto => {

        const subtotal =
            producto.precio * producto.cantidad;

        total += subtotal;


        mensaje +=
            "• " +
            producto.nombre +
            " x" +
            producto.cantidad +
            " — L " +
            subtotal.toFixed(2) +
            "\n";

    });


    mensaje +=
        "\n💰 *TOTAL: L " +
        total.toFixed(2) +
        "*";


    mensaje +=
        "\n\nHola, quiero realizar este pedido. ✨";


    // Número de WhatsApp de Star Accessories
    const numeroWhatsApp = "50492745098";


    const url =
        "https://wa.me/" +
        numeroWhatsApp +
        "?text=" +
        encodeURIComponent(mensaje);


    // Abrir WhatsApp
    window.open(url, "_blank");


    // ======================================
    // REINICIAR EL CARRITO
    // ======================================

    carrito = [];

    actualizarContador();

    actualizarCarrito();

    cerrarCarrito();


    mostrarMensaje(
        "✨ ¡Gracias por tu compra!"
    );
}


// ==========================================
// FORMULARIO DE CONTACTO
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const formulario =
        document.querySelector(".contact-form");


    if (formulario) {

        formulario.addEventListener("submit", function (evento) {

            evento.preventDefault();

            mostrarMensaje(
                "✨ ¡Gracias! Tu mensaje fue preparado."
            );

            formulario.reset();

        });

    }

});