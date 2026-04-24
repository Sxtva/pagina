
let carrito = [];
let total = 0;
let productoActual = null;

// SECCIONES
function mostrar(id) {
    document.querySelectorAll('.seccion').forEach(s => s.classList.add('d-none'));
    document.getElementById(id).classList.remove('d-none');
}

// MODAL
function verProducto(nombre, img, desc, precio) {
    productoActual = { nombre, precio };

    tituloModal.textContent = nombre;
    imgModal.src = img;
    descModal.textContent = desc;
    precioModal.textContent = "S/ " + precio;

    new bootstrap.Modal(modalProducto).show();
}

function agregarDesdeModal() {
    actualizarCarrito();
    actualizarContador();
    carrito.push(productoActual);
    total += productoActual.precio;
    actualizarCarrito();
}

// AGREGAR
document.querySelectorAll('.agregar').forEach(btn => {
    btn.onclick = function () {
        actualizarCarrito();
        actualizarContador();
        let card = this.closest('.card');
        let nombre = card.querySelector('.nombre').textContent;
        let precio = parseFloat(card.querySelector('.precio').textContent.replace("S/ ", ""));

        carrito.push({ nombre, precio });
        total += precio;

        this.textContent = "✔";
        setTimeout(() => this.textContent = "Agregar", 1000);

        actualizarCarrito();
    }
});

// CARRITO

function actualizarCarrito() {
    let lista = document.getElementById('listaCarrito');
    let totalHTML = document.getElementById('total');

    lista.innerHTML = "";

    carrito.forEach((p, i) => {
        let li = document.createElement('li');
        li.className = "d-flex justify-content-between align-items-center mb-2";

        li.innerHTML = `
      <span>${p.nombre} - S/ ${p.precio}</span>
      <button class="btn btn-sm btn-danger rounded-circle" onclick="eliminar(${i})">✕</button>
    `;

        lista.appendChild(li);
    });

    totalHTML.textContent = total.toFixed(2);

    localStorage.setItem("carrito", JSON.stringify(carrito));
    localStorage.setItem("total", total);
    actualizarContador();
}

function eliminar(i) {
    actualizarCarrito();
    actualizarContador();
    total -= carrito[i].precio;
    carrito.splice(i, 1);
    actualizarCarrito();
}

function pagar() {
    if (carrito.length === 0) return alert("No hay productos");

    document.getElementById("checkout").classList.add("active");
    document.getElementById("totalCheckout").textContent = total.toFixed(2);
}

function finalizarCompra() {
    let n = nombreCompra.value;
    let d = direccionCompra.value;
    let t = tarjeta.value;

    if (n == "" || d == "" || t == "") {
        alert("Completa todos los datos");
        return;
    }

    let checkout = document.getElementById("checkout");

    checkout.innerHTML = `
    <h4 class="text-success text-center">✅ Compra exitosa</h4>
    <p class="text-center">Gracias por tu compra</p>
  `;

    carrito = [];
    total = 0;
    localStorage.clear();

    actualizarCarrito();
    actualizarContador();

    // se oculta solo después de 2 segundos
    setTimeout(() => {
        checkout.classList.remove("active");
        checkout.classList.remove("active");
        toggleCarrito(); // cierra carrito también

        // 🔁 restaura el formulario
        checkout.innerHTML = `
      <h5>Finalizar compra</h5>
      <input id="nombreCompra" class="form-control mb-2" placeholder="Nombre">
      <input id="direccionCompra" class="form-control mb-2" placeholder="Dirección">
      <input id="tarjeta" class="form-control mb-2" placeholder="Tarjeta">
      <p>Total: S/ <span id="totalCheckout">0</span></p>
      <button class="btn btn-success w-100" onclick="finalizarCompra()">Pagar</button>
    `;
    }, 2000);
}

function cerrarCheckout(){
  document.getElementById("checkout").classList.remove("active");
}

// FILTRO
const buscador = document.getElementById('buscador');
const categoria = document.getElementById('categoria');
const productos = document.querySelectorAll('.producto');

function filtrar() {
    let texto = buscador.value.toLowerCase();
    let cat = categoria.value;

    productos.forEach(p => {
        let nombre = p.querySelector('.nombre').textContent.toLowerCase();
        let c = p.getAttribute('data-categoria');

        p.style.display = (nombre.includes(texto) && (cat === "todas" || c === cat)) ? "block" : "none";
    });
}

buscador.addEventListener('input', filtrar);
categoria.addEventListener('change', filtrar);

function limpiar() {
    buscador.value = "";
    categoria.value = "todas";
    filtrar();
}

// FORM
function validarForm() {
    if (nombre.value == "" || correo.value == "" || mensaje.value == "") {
        alert("Completa todo");
        return false;
    }
    msg.textContent = "Mensaje enviado ✔";
    return false;
}

// ABRIR / CERRAR CARRITO
function toggleCarrito() {
    document.getElementById('panelCarrito').classList.toggle('active');
}

// CONTADOR
function actualizarContador() {
    document.getElementById('contador').textContent = carrito.length;
}

//cel
function toggleMenu(){
  document.getElementById("menu").classList.toggle("active");
}

function cerrarMenu(){
  document.getElementById("menu").classList.remove("active");
}