
document.addEventListener("DOMContentLoaded", function () {

    const botonBuscar = document.querySelector(".search-toggle");
    const panel = document.getElementById("searchPanel");
    const cerrar = document.getElementById("closeSearch");
    const formulario = document.getElementById("searchForm");
    const input = document.getElementById("searchInput");

    const productos = document.querySelectorAll(".producto");
    const grid = document.querySelector(".productos-grid");

    // ABRIR BUSCADOR
    if (botonBuscar && panel) {
        botonBuscar.addEventListener("click", function () {
            panel.classList.add("active");
            input.focus();
        });
    }

    // CERRAR BUSCADOR
    if (cerrar && panel) {
        cerrar.addEventListener("click", function () {
            panel.classList.remove("active");
            input.value = "";

            productos.forEach(function (producto) {
                producto.style.display = "";
            });

            const mensaje = document.querySelector(".sin-resultados");
            if (mensaje) mensaje.remove();
        });
    }

    // CERRAR CON ESCAPE
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && panel) {
            panel.classList.remove("active");
        }
    });

    // FUNCIÓN PARA BUSCAR PRODUCTOS
    function buscarProductos(texto) {

        const busqueda = texto
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();

        let encontrados = 0;

        const mensajeAnterior = document.querySelector(".sin-resultados");

        if (mensajeAnterior) {
            mensajeAnterior.remove();
        }

        productos.forEach(function (producto) {

            const nombre = producto.textContent.toLowerCase();

            const imagen = producto.querySelector("img");

            const alt = imagen
                ? imagen.alt.toLowerCase()
                : "";

            const contenido = (nombre + " " + alt)
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "");

            if (contenido.includes(busqueda)) {
                producto.style.display = "";
                encontrados++;
            } else {
                producto.style.display = "none";
            }

        });

        // MOSTRAR MENSAJE SI NO EXISTE EL PRODUCTO
        if (encontrados === 0 && grid) {

            const mensaje = document.createElement("p");

            mensaje.className = "sin-resultados";

            mensaje.textContent = "No se encontraron productos.";

            grid.appendChild(mensaje);
        }
    }

    // BUSCAR AL ESCRIBIR
    if (input && productos.length > 0) {

        input.addEventListener("input", function () {
            buscarProductos(input.value);
        });

    }

    // BUSCAR AL PRESIONAR LA LUPA
    if (formulario) {

        formulario.addEventListener("submit", function (e) {

            e.preventDefault();

            const busqueda = input.value.trim();

            if (busqueda === "") {
                input.focus();
                return;
            }

            // SI HAY PRODUCTOS EN LA PÁGINA ACTUAL
            if (productos.length > 0) {

                buscarProductos(busqueda);

                panel.classList.remove("active");

                document.getElementById("productos").scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            } else {

                // SI ESTÁ EN OTRA PÁGINA, IR A TIENDA
                window.location.href =
                    "tienda.html?buscar=" + encodeURIComponent(busqueda);

            }

        });
    }

    // RECUPERAR BÚSQUEDA AL ENTRAR A OTRA PÁGINA
    const parametros = new URLSearchParams(window.location.search);

    const consulta = parametros.get("buscar");

    if (consulta && productos.length > 0) {

        input.value = consulta;

        buscarProductos(consulta);

    }

});
