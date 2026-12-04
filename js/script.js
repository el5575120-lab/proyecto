
// MENÚ DE NAVEGACIÓN
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function() {
    navMenu.classList.toggle("open");
});

// CERRAR MENÚ AL PRESIONAR UN BOTÓN
document.querySelectorAll(".nav-link").forEach(function(link) {
    link.addEventListener("click", function() {
        navMenu.classList.remove("open");
    });
});

// CARRITO DE COMPRAS
let carrito = 0;

document.querySelectorAll(".btn-product").forEach(function(btn) {
    btn.addEventListener("click", function() {
        carrito++;

        document.getElementById("cartCount").textContent = carrito;

        btn.textContent = "¡AGREGADO!";

        setTimeout(function() {
            btn.textContent = "AÑADIR AL CARRITO";
        }, 1000);
    });
});

// BUSCADOR
const searchBtn = document.getElementById("searchBtn");
const searchPanel = document.getElementById("searchPanel");

searchBtn.addEventListener("click", function() {
    searchPanel.classList.toggle("open");
});

document.getElementById("doSearch").addEventListener("click", function() {

    let texto = document.getElementById("searchInput").value.toLowerCase();

    let productos = document.querySelectorAll(".product-card");

    let encontrado = false;

    productos.forEach(function(producto) {

        if (producto.textContent.toLowerCase().includes(texto) && texto !== "") {
            producto.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            producto.style.outline = "3px solid #78b82a";

            setTimeout(function() {
                producto.style.outline = "";
            }, 2000);

            encontrado = true;
        }

    });

    if (!encontrado) {
        alert("Producto no encontrado");
    }
});

// FORMULARIO DE CONTACTO
document.getElementById("contactForm").addEventListener("submit", function(e) {

    e.preventDefault();

    if (this.reportValidity()) {
        document.getElementById("formMessage").style.display = "block";

        this.reset();
    }

});

// SUSCRIPCIÓN
document.getElementById("subscribeForm").addEventListener("submit", function(e) {

    e.preventDefault();

    alert("¡Gracias por suscribirte!");

    this.reset();

});
const paginas = [
    "index.html",
    "tienda.html",
    "cafeteria.html",
    "tostaduria.html",
    "contactanos.html",
    "historia.html",
    "blog.html"
];

const ventana = document.getElementById("ventanaBuscador");
const abrir = document.getElementById("abrirBuscador");
const cerrar = document.getElementById("cerrarBuscador");
const campo = document.getElementById("campoBuscar");
const boton = document.getElementById("botonBuscar");
const resultados = document.getElementById("resultadosBusqueda");

abrir.addEventListener("click", () => {
    ventana.classList.add("activo");
    campo.focus();
});

cerrar.addEventListener("click", () => {
    ventana.classList.remove("activo");
});

ventana.addEventListener("click", (e) => {
    if (e.target === ventana) {
        ventana.classList.remove("activo");
    }
});

async function buscarInformacion() {

    const palabra = campo.value.trim().toLowerCase();

    resultados.innerHTML = "";

    if (palabra.length < 2) {
        resultados.textContent = "Escribe al menos 2 letras.";
        return;
    }

    resultados.textContent = "Buscando...";

    let encontrados = [];

    for (const pagina of paginas) {

        try {

            const respuesta = await fetch(pagina);

            if (!respuesta.ok) continue;

            const html = await respuesta.text();

            const documento = new DOMParser().parseFromString(
                html, "text/html"
            );

            documento.querySelectorAll(
                "script, style, nav, header, footer"
            ).forEach(e => e.remove());

            const texto = documento.body.innerText
                .replace(/\s+/g, " ");

            const posicion = texto.toLowerCase().indexOf(palabra);

            if (posicion !== -1) {

                encontrados.push({
                    pagina: pagina,
                    texto: texto.substring(
                        Math.max(0, posicion - 50),
                        posicion + palabra.length + 100
                    )
                });
            }

        } catch (error) {
            console.error(error);
        }
    }

    resultados.innerHTML = "";

    if (encontrados.length === 0) {
        resultados.textContent = "No se encontraron resultados.";
        return;
    }

    encontrados.forEach(item => {

        const div = document.createElement("div");
        div.className = "resultado-item";

        const enlace = document.createElement("a");
        enlace.href = item.pagina;
        enlace.textContent = item.pagina.replace(".html", "");

        const descripcion = document.createElement("p");
        descripcion.textContent = "..." + item.texto + "...";

        div.appendChild(enlace);
        div.appendChild(descripcion);

        resultados.appendChild(div);

    });
}

boton.addEventListener("click", buscarInformacion);

campo.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        buscarInformacion();
    }
});
