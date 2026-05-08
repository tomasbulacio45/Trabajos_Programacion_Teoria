// Array del carrito
let carrito = [];

// Referencias HTML
const listaProductos = document.getElementById("listaProductos");
const totalHTML = document.getElementById("total");

// =========================
// AGREGAR PRODUCTO
// =========================

function agregarProducto() {

    const nombre = document.getElementById("producto").value;
    const precio = parseFloat(document.getElementById("precio").value);

    // Validación
    if (nombre === "" || isNaN(precio)) {
        alert("Complete todos los campos");
        return;
    }

    // Buscar si ya existe
    const productoExistente = carrito.find(
        producto => producto.nombre.toLowerCase() === nombre.toLowerCase()
    );

    // Si existe → aumentar cantidad
    if (productoExistente) {

        productoExistente.cantidad++;

    } else {

        // Si no existe → crear producto nuevo
        carrito.push({
            nombre,
            precio,
            cantidad: 1
        });
    }

    mostrarProductos();

    // Limpiar inputs
    document.getElementById("producto").value = "";
    document.getElementById("precio").value = "";
}

// =========================
// MOSTRAR PRODUCTOS
// =========================

function mostrarProductos() {

    listaProductos.innerHTML = "";

    carrito.forEach((producto, indice) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <div class="producto-info">
                <strong>${producto.nombre}</strong>
                <p>$${producto.precio} c/u</p>
                <p>Cantidad: ${producto.cantidad}</p>
                <p>Subtotal: $${producto.precio * producto.cantidad}</p>
            </div>

            <div class="botones">
                <button onclick="aumentarCantidad(${indice})">+</button>
                <button onclick="disminuirCantidad(${indice})">-</button>
                <button onclick="eliminarProducto(${indice})">🗑</button>
            </div>
        `;

        listaProductos.appendChild(li);
    });

    calcularTotal();
}

// =========================
// CALCULAR TOTAL
// =========================

function calcularTotal() {

    let total = 0;

    carrito.forEach(producto => {
        total += producto.precio * producto.cantidad;
    });

    totalHTML.textContent = total;
}

// =========================
// AUMENTAR CANTIDAD
// =========================

function aumentarCantidad(indice) {

    carrito[indice].cantidad++;

    mostrarProductos();
}

// =========================
// DISMINUIR CANTIDAD
// =========================

function disminuirCantidad(indice) {

    carrito[indice].cantidad--;

    // Si llega a 0 → eliminar
    if (carrito[indice].cantidad <= 0) {
        carrito.splice(indice, 1);
    }

    mostrarProductos();
}

// =========================
// ELIMINAR PRODUCTO
// =========================

function eliminarProducto(indice) {

    carrito.splice(indice, 1);

    mostrarProductos();
}

// =========================
// PRODUCTOS DEL CATÁLOGO CARGADOS DE MANERA ESTÁTICA
// =========================

const productos = [
    {
        nombre: "Arroz Largo Fino",
        precio: 2500,
        imagen: "https://www.casa-segal.com/wp-content/uploads/2020/03/gallo-arroz-500g-largo-fino-almacen-casa-segal-mendoza.jpg"
    },
    {
        nombre: "Fideo Spaghetti",
        precio: 3000,
        imagen: "https://ardiaprod.vtexassets.com/arquivos/ids/308821/Fideos-Spaghetti-N7-Luchetti-500-Gr-_1.jpg?v=638872603209600000"
    },
    {
        nombre: "Leche Entera",
        precio: 4500,
        imagen: "https://masonlineprod.vtexassets.com/arquivos/ids/283731/Leche-La-Serenisima-Larga-Vida-Cl-sica-1-L-2-43469.jpg?v=638736082887300000"
    },
    {
        nombre: "Pan lactal",
        precio: 5000,
        imagen: "https://laprovedeampip.com.ar/wp-content/uploads/2024/11/Pan-lactal-bimbo-blanco.png"
    },
    {
        nombre: "Café Molido",
        precio: 7000,
        imagen: "https://carrefourar.vtexassets.com/arquivos/ids/849645/8445291082236_02.jpg?v=639119692013570000"
    },
    {
        nombre: "Yerba Mate",
        precio: 2700,
        imagen: "https://clickandfoods.com/cdn/shop/files/YerbaMateVerdeflorHierbasSerranas500g_YerbaArgentinaconHierbasNaturales.png?v=1756919527"
    },
    {
        nombre: "Té Negro",
        precio: 1500,
        imagen: "https://www.lavirginia.com.ar/wp-content/uploads/2022/01/Template-productos-Te-negro_Mesa-de-trabajo-1.jpg"
    },
    {
        nombre: "Galletas",
        precio: 3000,
        imagen: "https://arcorencasa.com/wp-content/uploads/2024/10/20241009-14408.webp"
    },
    {
        nombre: "Chocolatada",
        precio: 5000,
        imagen: "https://clickandfoods.com/cdn/shop/products/7791337991071_02_1.jpg?v=1596957197"
    },
    {
        nombre: "Pollo Entero",
        precio: 10000,
        imagen: "https://njglob.com/cdn/shop/files/Captura_de_pantalla_2025-07-17_114335_06e9047c-1e26-43e0-b017-941d64513a35.png?v=1752767195&width=666"
    },
    {
        nombre: "Huevos x12",
        precio: 4500,
        imagen: "https://super-uno.com.ar/wp-content/uploads/2024/03/7798044130014.jpg"
    },
    {
        nombre: "Asado de Novillo 1kg",
        precio: 16000,
        imagen: "https://arjosimarprod.vtexassets.com/arquivos/ids/168326/Asado-de-Novillito-Bandeja-800-gr-1-5993.jpg?v=638406381640100000"
    },
    {
        nombre: "Hamburguesas x4",
        precio: 6000,
        imagen: "https://dcdn-us.mitiendanube.com/stores/001/212/517/products/paty-express-x-4-un1-a35d56166e04d4be7116921519877580-640-0.webp"
    },
    {
        nombre: "Queso Crema",
        precio: 3500,
        imagen: "https://d3340tyzmtlo4u.cloudfront.net/users/864/images/detailed/9/La_Seren%C3%ADsima_Queso_Crema_Cl%C3%A1sico,_290_g.webp"
    },
    {
        nombre: "Manteca x200g",
        precio: 2500,
        imagen: "https://jumboargentina.vtexassets.com/arquivos/ids/891717/7798060850026.jpg?v=639001947303170000"
    },
    {
        nombre: "Dulce de Leche",
        precio: 4000,
        imagen: "https://www.casa-segal.com/wp-content/uploads/2019/04/dulce-de-leche-la-serenisima-clasico-400gr-ofertas-casa-segal-supermercado-mendoza-min.jpg"
    }
];

// =========================
// MOSTRAR CATÁLOGO
// =========================

function mostrarCatalogo() {

    const catalogo = document.getElementById("catalogo");

    catalogo.innerHTML = "";

    productos.forEach(producto => {

        const card = document.createElement("div");

        card.classList.add("card-producto");

        card.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">

            <div class="card-body">
                <h3>${producto.nombre}</h3>
                <p>$${producto.precio}</p>

                <button onclick="agregarDesdeCatalogo(
                    '${producto.nombre}',
                    ${producto.precio}
                )">
                    Agregar al carrito
                </button>
            </div>
        `;

        catalogo.appendChild(card);
    });
}

// =========================
// AGREGAR DESDE CATÁLOGO
// =========================

function agregarDesdeCatalogo(nombre, precio) {

    const productoExistente = carrito.find(
        producto => producto.nombre === nombre
    );

    if (productoExistente) {

        productoExistente.cantidad++;

    } else {

        carrito.push({
            nombre,
            precio,
            cantidad: 1
        });
    }

    mostrarProductos();
}

// Mostrar catálogo al iniciar
mostrarCatalogo();