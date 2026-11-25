// Si el CDN de Typed falla, queda el texto fijo del HTML
if (window.Typed && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelector(".typing").textContent = "";
    new Typed(".typing", {
        strings: ["Desarrollador Backend", "Desarrollador Frontend", "Soporte Técnico"],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true,
    });
}

// Menú en pantallas pequeñas
const menu = document.querySelector(".menu"),
    navToggler = document.querySelector(".nav-toggler"),
    navLinks = document.querySelectorAll(".nav a");

function alternarMenu(abrir) {
    menu.classList.toggle("open", abrir);
    navToggler.setAttribute("aria-expanded", abrir);
    navToggler.setAttribute("aria-label", abrir ? "Cerrar menú" : "Abrir menú");
    navToggler.querySelector("i").classList.toggle("fa-bars", !abrir);
    navToggler.querySelector("i").classList.toggle("fa-xmark", abrir);
}

navToggler.addEventListener("click", () => alternarMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) alternarMenu(false);
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") alternarMenu(false);
});

// Marca en el menú la sección que cruza el centro de la pantalla
const observador = new IntersectionObserver((entradas) => {
    const visible = entradas.find((e) => e.isIntersecting);
    if (!visible) return;
    navLinks.forEach((a) => {
        if (a.hash === "#" + visible.target.id) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
    });
}, { rootMargin: "-50% 0px -50% 0px" });
document.querySelectorAll("main > section").forEach((s) => observador.observe(s));

// Carrusel de cada proyecto
document.querySelectorAll(".portafolio-img").forEach((contenedor) => {
    const slides = contenedor.querySelectorAll(".slide");
    let actual = 0;

    function cambiarSlide(direccion) {
        slides[actual].classList.remove("activo");
        actual = (actual + direccion + slides.length) % slides.length;
        slides[actual].classList.add("activo");
    }

    contenedor.querySelector(".btn-anterior").addEventListener("click", () => cambiarSlide(-1));
    contenedor.querySelector(".btn-siguiente").addEventListener("click", () => cambiarSlide(1));
});

// Inclinación 3D solo con ratón; en táctil estorba al desplazarse
if (window.VanillaTilt && matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
    VanillaTilt.init(document.querySelectorAll(".ventana, .hud"), { max: 8, speed: 600, glare: true, "max-glare": 0.15 });
}
