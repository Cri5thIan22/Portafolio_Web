# Mejoras del portafolio (HTML/CSS/JS puro, sin dependencias nuevas)

Objetivo: corregir fallos, hacerlo legible en móvil, accesible y más profesional, conservando la identidad
(menú lateral de 270px, secciones deslizantes, esquinas rojas decorativas, modo oscuro, selector de color).

Reparto: `index.html` → Claude. `css/estilos.css` y `css/style-swicther.css` → g-front. `js/script.js` y `js/swicth.js` → g-front-2.
Prohibido para los paneles: abrir `index.html` e `imagenes/pdf` (datos personales), tocar archivos ajenos, git, instalar, borrar archivos.

## Contrato HTML (así quedará index.html)

```html
<head> ... Google Fonts "Outfit" (400..800) por <link>; css/estilos.css; css/style-swicther.css; Font Awesome 6
<body>
<div class="container-main">
  <header class="menu" id="menu">
    <div class="logo"><a href="#Presentacion"><span>C</span>risthian</a></div>
    <button type="button" class="nav-toggler" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu"><span></span></button>
    <nav><ul class="nav"><li><a href="#Presentacion" class="active" aria-current="page"><i></i> Presentación</a></li> ...×5: Personal Servicios Proyectos Contactos</ul></nav>
  </header>
  <main class="main-content">
    <section class="inicio section active" id="Presentacion"><div class="container"><div class="row">
      <div class="inicio-info padd-15">
        <h1 class="saludo">Hola, mi nombre es <span class="name">…</span></h1>
        <p class="profesion">Soy <span class="typing">Desarrollador Backend</span></p>
        <p class="resumen">…</p>
        <div class="acciones"><a class="btn" href="#Proyectos">Ver proyectos</a><a class="btn btn-borde" href="#Contactos">Contáctame</a></div>
        <div class="redes"><a aria-label="GitHub"><i class="fa-brands fa-github"></i></a> …×3</div>
      </div>
      <div class="inicio-img padd-15"><div class="marco"><img width height></div></div>
    </div></div></section>

    <section class="personal section" id="Personal"><div class="container">
      <div class="row"><div class="section-titulo padd-15"><h2>Sobre mí</h2></div></div>
      <div class="row"><div class="personal-content padd-15">
        <div class="row"><div class="personal-text padd-15"><h3>Soy … <span>Desarrollador Web</span></h3><p>…</p></div></div>
        <div class="row">
          <div class="personal-info padd-15">
            <div class="row"><div class="info-item padd-15"><p>Edad: <span>…</span></p></div> …×6, algunos con <span><a></a></span></div>
            <div class="acciones"><a class="btn">Descargar CV</a><a class="btn btn-borde">Contactar</a></div>
          </div>
          <div class="habilidades padd-15"><h3 class="titulo">Habilidades</h3>
            <ul class="lista-tech"><li><i class="fa-brands fa-html5"></i>HTML</li> …×9</ul></div>
        </div>
        <div class="row"> .educacion y .experiencia con .ltiempo / .ltiempo-item / .dot / .ltiempo-date / .ltiempo-titulo / .ltiempo-info (igual que hoy) </div>
      </div></div></div></section>

    <section class="servicios section" id="Servicios"> .servicio-item > .servicio-item-main > .icon>i + h3 + p  (×3; antes h4, ahora h3) </section>

    <section class="proyectos section" id="Proyectos"> .section-titulo, luego .row > .portafolio-item.padd-15 >
      <article class="portafolio-item-main shadow-dark">
        <div class="portafolio-img"> img.slide(.activo) ×4 (proporción ~2.25:1), button.btn-nav.prev.btn-anterior, button.btn-nav.next.btn-siguiente </div>
        <div class="proyecto-info"><h3 class="titulo-proyecto"><p class="descripcion-proyecto">
          <ul class="lista-tech"><li><i></i>Spring Boot</li>…</ul><a class="btn btn-borde">Ver repositorio</a></div>
      </article></section>

    <section class="contactos section" id="Contactos"> .section-titulo; h3.contacto-titulo; p.contacto-sub-titulo;
      .row > .contacto-info-item.padd-15 ×4 (.icon>i, h4, p>a);
      .row > form.contacto-form.padd-15 > .row > .form-item.padd-15.col-6|col-12 > .form-group > input|textarea[placeholder=" "] + label[for]
      (textarea: .form-group.form-group-texto); último: .form-item.button > button.btn[type=submit] </section>
  </main>
</div>
<div class="style-switch">
  <button type="button" class="style-switch-toggler s-icon" aria-label="Elegir color" aria-expanded="false"><i class="fa-solid fa-gear fa-spin"></i></button>
  <button type="button" class="day-nigth s-icon" aria-label="Modo oscuro" aria-pressed="false"><i class="fa-solid fa-moon"></i></button>
  <h2 class="titulo-colores">Color del tema</h2>
  <div class="colores"><button type="button" data-color="#ec1839" aria-label="Rojo" style="background:#ec1839"></button> …×5</div>
</div>
<script src="typed (CDN)" defer>  <script src="js/swicth.js" defer>  <script src="js/script.js" defer>
```

Colores: #ec1839 rojo, #c2410c naranja, #4d7c0f verde, #0369a1 azul, #9333ea morado.

## CSS (g-front)

1. Quitar el `@import` de fuentes; `font-family: "Outfit", sans-serif` en body y en todo lo que hoy usa Happy Monkey (input, textarea, button: `font-family: inherit`).
2. `--skin-color: #ec1839` en `:root`. `--skin-text: var(--skin-color)` en `body` (no en `:root`, para que recoja el color que JS pone en `<html>`), y `body.dark { --skin-text: color-mix(in srgb, var(--skin-color) 60%, white) }`. Texto e iconos de color → `--skin-text`; fondos, bordes y botones → `--skin-color`.
3. `.row` márgenes -15px a ambos lados (hoy el derecho es +15px). Sin scroll horizontal de 320px a 1920px.
4. Secciones inactivas: `visibility: hidden` (el teclado no entra en ellas); `.active` y `.back-section` visibles. Mantener la animación showSection.
5. Quitar `outline: none` de `*` y de los inputs; `:focus-visible` con outline 3px `--skin-color`, offset 3px. Los `button` (`nav-toggler`, `.s-icon`, `.colores button`, `.btn-nav`) sin estilo nativo.
6. Hero: `.saludo`, `.profesion`, `.typing` con `clamp()`; texto a la izquierda (nada de `justify` en todo el sitio). `.profesion` con min-height para que no salte al escribir. `.marco` position relative, padding 25px, con las dos esquinas decorativas en ::before (arriba izquierda) y ::after (abajo derecha); img `max-width: 100%; height: auto; display: block`. Borrar los bloques de media queries que recolocan esas esquinas por px.
7. `.acciones` flex, wrap, gap 15px. `.btn-borde`: fondo transparente, borde 2px `--skin-color`, color `--text-black-900`; hover relleno con texto blanco. `.btn:hover` scale 1.05. `.redes` círculos de 44px.
8. `.lista-tech`: sin viñetas, flex wrap gap 10px; cada `li` chip con fondo `--bg-black-100`, borde `--bg-black-50`, radio 10px, padding 10px 16px, icono en `--skin-text`. Borrar `.circle*`, `@keyframes slideIn`, `.habilidades-item`, `.herramienta*`.
9. Proyecto: tarjeta a todo el ancho; ≥ 886px imagen 55% a la izquierda e info a la derecha; debajo, apilada. `.portafolio-img` `aspect-ratio: 2.25 / 1` apilada, estirada en horizontal (min-height 300px); slides `object-fit: cover; object-position: top left`. Descripción 16px, sin `cursor: pointer` en la tarjeta. Botones nav mínimo 44px.
10. Formulario: etiqueta flotante con `:focus` o `:not(:placeholder-shown)` (hoy depende de `:valid`); texto a la izquierda; `color: var(--text-black-900)`; transiciones ≤ .3s. `textarea` 140px. z-index razonables.
11. `@media (prefers-reduced-motion: reduce)`: sin animaciones ni transiciones, incluido `.fa-spin`.
12. `.style-switch`: botones reales, `.colores button` círculo 30px; panel cerrado con `visibility: hidden` para `h2` y `.colores` (los dos iconos siguen visibles). `.titulo-colores` 20px. No debe tapar títulos en móvil. Transición .3s.
13. ≤1250px: `.menu` cerrado con `visibility: hidden` excepto `.nav-toggler` (visible siempre). Padding de `.section` 15px bajo 600px. `.info-item` a una columna bajo 480px; emails y URLs con `overflow-wrap: anywhere`.
14. Borrar las reglas que queden sin uso. Mantener los nombres de clase.

## JS (g-front-2)

`js/swicth.js` (tema):

- Abrir/cerrar panel (`.style-switch.open` + `aria-expanded`); cierra con Escape y clic fuera (el `scroll` de window nunca dispara: quitarlo).
- Color: clic en `.colores [data-color]` → `document.documentElement.style.setProperty("--skin-color", c)` y guarda `localStorage.color`. Al cargar, aplicar el guardado solo si coincide con un `data-color` existente. Eliminar setActiveStyle.
- Modo: `body.dark`, icono fa-moon/fa-sun, `aria-pressed`, guarda `localStorage.tema` = "dark" o "light". Al cargar: el guardado; si no hay, `prefers-color-scheme: dark`.
- localStorage siempre en try/catch.

`js/script.js`:

- Typed solo si `window.Typed` existe y no hay `prefers-reduced-motion`; vaciar `.typing` antes. Opción correcta `backSpeed: 60` (hoy "BlackSpeed"). Textos: "Desarrollador Backend", "Desarrollador Frontend", "Soporte Técnico".
- Navegación por hash: los enlaces `a[href^="#"]` cambian `location.hash` de forma nativa; una sola función `mostrarSeccion()` en `hashchange` y al cargar lee el hash; si no es un id de sección usa Presentacion. Pone `.back-section` a la anterior (y la quita del resto), `.active` a la nueva, `.active` + `aria-current="page"` al enlace del menú, scrollTop 0 en la nueva y scroll de ventana 0. Si el menú está abierto, lo cierra (también al pulsar la sección ya activa). Así funcionan Atrás y los enlaces directos.
- Menú: `alternarMenu()` alterna `.open` en `.menu`, `.nav-toggler` y todas las `.section`; actualiza `aria-expanded` y `aria-label` (Abrir/Cerrar menú). Escape lo cierra.
- Borrar todo el código de `.circle`.
- Carrusel: igual que hoy, con módulo `(i + n) % n`; quitar la clase `cambiando` (el CSS no la usa).
- Sin dependencias ni código para "después".

## Verificación

Capturas a 390, 768 y 1440 px en claro y oscuro; consola sin errores; sin overflow horizontal; hash, Atrás, tema guardado y carrusel probados en Chrome.
