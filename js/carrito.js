
document.addEventListener("DOMContentLoaded", function () {

    const abrir = document.getElementById("abrirCarrito");
    const abrirSuperior = document.getElementById("abrirCarritoSuperior");
    const cerrar = document.getElementById("cerrarCarrito");
    const panel = document.getElementById("cartDrawer");
    const overlay = document.getElementById("cartOverlay");
    const empezar = document.getElementById("empezarComprar");

    function abrirPanel() {
        panel.classList.add("active");
        overlay.classList.add("active");
    }

    function cerrarPanel() {
        panel.classList.remove("active");
        overlay.classList.remove("active");
    }

    abrir.addEventListener("click", abrirPanel);
    abrirSuperior.addEventListener("click", function(e) {
    e.preventDefault();
    abrirPanel();
});
    cerrar.addEventListener("click", cerrarPanel);
    overlay.addEventListener("click", cerrarPanel);

    empezar.addEventListener("click", function () {
        cerrarPanel();
        window.location.href = "tienda.html";
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            cerrarPanel();
        }
    });

});
