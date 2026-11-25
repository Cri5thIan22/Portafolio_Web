const styleSwitch = document.querySelector(".style-switch");
const styleSwitchToggler = styleSwitch.querySelector(".style-switch-toggler");
const colorButtons = [...styleSwitch.querySelectorAll("[data-color]")];
const dayNight = styleSwitch.querySelector(".day-nigth");

// localStorage puede estar bloqueado por el navegador: en ese caso solo no se recuerda la preferencia
function leer(clave) {
    try { return localStorage.getItem(clave); } catch { return null; }
}
function guardar(clave, valor) {
    try { localStorage.setItem(clave, valor); } catch { }
}

// Panel de colores
function alternarPanel(abrir) {
    styleSwitch.classList.toggle("open", abrir);
    styleSwitchToggler.setAttribute("aria-expanded", abrir);
}

styleSwitchToggler.addEventListener("click", () => {
    alternarPanel(!styleSwitch.classList.contains("open"));
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") alternarPanel(false);
});
document.addEventListener("click", (e) => {
    if (!styleSwitch.contains(e.target)) alternarPanel(false);
});

function aplicarColor(color) {
    document.documentElement.style.setProperty("--skin-color", color);
}

colorButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        aplicarColor(btn.dataset.color);
        guardar("color", btn.dataset.color);
    });
});

const colorGuardado = leer("color");
if (colorButtons.some((btn) => btn.dataset.color === colorGuardado)) {
    aplicarColor(colorGuardado);
}

// Modo claro / oscuro
function aplicarTema(oscuro) {
    document.body.classList.toggle("dark", oscuro);
    dayNight.setAttribute("aria-pressed", oscuro);
    const icono = dayNight.querySelector("i");
    icono.classList.toggle("fa-sun", oscuro);
    icono.classList.toggle("fa-moon", !oscuro);
}

dayNight.addEventListener("click", () => {
    const oscuro = !document.body.classList.contains("dark");
    aplicarTema(oscuro);
    guardar("tema", oscuro ? "dark" : "light");
});

const temaGuardado = leer("tema");
aplicarTema(temaGuardado ? temaGuardado === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
