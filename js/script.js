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

// Inclinación 3D solo con ratón; en táctil estorba al desplazarse
if (window.VanillaTilt && matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
    VanillaTilt.init(document.querySelectorAll(".ventana, .hud"), { max: 8, speed: 600, glare: true, "max-glare": 0.15 });
}

// Desplazamiento suave con inercia; las anclas respetan el scroll-padding-top del CSS
if (window.Lenis && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    new Lenis({ autoRaf: true, anchors: true, allowNestedScroll: true });
}

// Envío del formulario por AJAX (FormSubmit) sin salir de la página
const formulario = document.querySelector(".contacto-form"),
    estadoForm = formulario.querySelector(".form-estado"),
    botonEnviar = formulario.querySelector('button[type="submit"]');

function mostrarEstado(texto, tipo = "") {
    estadoForm.textContent = texto;
    estadoForm.className = "form-estado " + tipo;
}

formulario.addEventListener("submit", async (e) => {
    e.preventDefault();
    botonEnviar.disabled = true;
    formulario.classList.add("enviando");
    mostrarEstado("Enviando mensaje...");
    try {
        const respuesta = await fetch(formulario.action.replace("formsubmit.co/", "formsubmit.co/ajax/"), {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(Object.fromEntries(new FormData(formulario))),
            signal: AbortSignal.timeout(20000), // sin esto el botón queda "Enviando..." para siempre si FormSubmit no responde
        });
        const datos = await respuesta.json();
        if (/activat/i.test(datos.message || "")) {
            mostrarEstado("Formulario pendiente de activación: revisa el correo de FormSubmit.", "error");
            return;
        }
        if (!respuesta.ok || String(datos.success) !== "true") throw new Error(datos.message);
        formulario.reset();
        mostrarEstado("¡Mensaje enviado! Te responderé pronto.", "ok");
    } catch {
        mostrarEstado("No se pudo enviar. Escríbeme a cristhiansistemas0@gmail.com", "error");
    } finally {
        botonEnviar.disabled = false;
        formulario.classList.remove("enviando");
    }
});
