# Rediseño del portafolio: una sola página con scroll

Sustituye la estructura de `2026-11-25-mejoras-portafolio.md` (menú lateral y secciones fijas). HTML/CSS/JS puro, sin dependencias nuevas.

Reparto: `index.html` y `js/script.js` → Claude. `css/estilos.css` (reescritura completa, único CSS) → g-front.
Prohibido para g-front: abrir `index.html` e `imagenes/pdf` (datos personales), tocar otros archivos, git, instalar, borrar.

## Contrato HTML

```html
<body>
<header class="cabecera"><div class="container">
  <a class="logo"><span>C</span>risthian</a>
  <nav class="menu"><ul class="nav"><li><a href="#Personal" aria-current="true">…</a></li> ×7</ul></nav>
  <div class="style-switch">  <!-- + .open -->
    <button class="day-nigth s-icon"><i></i></button>
    <button class="style-switch-toggler s-icon"><i></i></button>
    <div class="panel-colores"><p>Color del tema</p><div class="colores"><button data-color style="background:#…"></button> ×5</div></div>
  </div>
  <button class="nav-toggler s-icon"><i></i></button>
</div></header>
<main>
<section class="inicio" id="Presentacion"><div class="container">
  <div class="inicio-info">
    <p class="estado"><span class="punto"></span>Actualmente en …</p>
    <h1>Hola, soy <span class="name">…</span></h1>
    <p class="profesion"><span class="typing">…</span></p>   <!-- Typed.js añade span.typed-cursor -->
    <p class="resumen">…</p>
    <div class="acciones"><a class="btn">… <i></i></a><a class="btn btn-borde"><i></i> …</a></div>
    <div class="redes"><a><i></i></a> ×3</div>
  </div>
  <div class="ventana"><div class="ventana-barra"><span></span><span></span><span></span><b>cristhian.js</b></div>
    <pre><code><i>const</i> x = { a: [<em>"texto"</em>] };</code></pre></div>
</div></section>

<section class="section" id="Personal"><div class="container">
  <div class="section-titulo"><p class="etiqueta">Conóceme</p><h2>Sobre mí</h2></div>
  <div class="personal">
    <div class="personal-text"><h3>… <span>…</span></h3><p>…</p><p>…</p><div class="acciones">…</div></div>
    <dl class="datos"><div><dt><i></i> Edad</dt><dd>… o <a></a></dd></div> ×6</dl>
  </div></div></section>

<section class="section section-alt" id="Experiencia"> .section-titulo +
  <div class="trayectoria"><div><h3 class="columna-titulo"><i></i> Experiencia</h3>
    <ol class="linea"><li class="hito actual"><p class="hito-fecha"><i></i> 09/2026 - Actualidad</p><h4>…</h4><p>… <span>EMPRESA</span></p>
      <ul class="lista-tech"><li><i></i>Java</li>…</ul></li> <li class="hito">…</li></ol></div>
    <div>… igual para Educación (3 hitos)</div></div></section>

<section class="section" id="Habilidades"> .section-titulo + <div class="rejilla rejilla-4">
  <article class="tarjeta"><span class="icono"><i></i></span><h3>Frontend</h3><ul class="lista-tech">…</ul></article> ×4</div></section>
<section class="section section-alt" id="Servicios"> … <div class="rejilla rejilla-3"><article class="tarjeta"> span.icono, h3, p </article> ×3</div></section>

<section class="section" id="Proyectos"> .section-titulo + <article class="proyecto">
  <div class="portafolio-img"> img.slide(.activo) ×4 (proporción ~2.17:1), button.btn-nav.prev.btn-anterior, button.btn-nav.next.btn-siguiente </div>
  <div class="proyecto-info"><h3 class="titulo-proyecto"><p><ul class="lista-tech"><a class="btn btn-borde"></div></article></section>

<section class="section contactos" id="Contactos"> .section-titulo + <div class="contacto">
  <div class="contacto-datos"><h3><p><ul class="contacto-lista"><li><span class="icono"><i></i></span><div><h4>…</h4><a> o <p></div></li> ×4</ul></div>
  <form class="contacto-form">
    <div class="form-item"><div class="form-group"><input placeholder=" "><label><i></i>Nombre</label></div></div> ×4 (dos columnas)
    <div class="form-item ancho">…asunto</div> <div class="form-item ancho"><div class="form-group form-group-texto"><textarea placeholder=" "></textarea><label></label></div></div>
    <button class="btn"><i></i> Enviar</button></form></div></section>
</main>
<footer class="pie"><div class="container"><p>©…</p><a>Volver arriba <i></i></a></div></footer>
```

## CSS

1. Reset breve, `font-family: "Outfit"`, `html { scroll-behavior: smooth; scroll-padding-top: 72px }`. `.container` ancho máx. 1180px, centrado, padding lateral 20px. Nada de floats ni `.row`/`.padd-15`: grid y flex.
2. Variables: `:root { --skin-color: #ec1839; --fondo; --fondo-alt; --tarjeta; --borde; --texto; --texto-suave; --radio: 16px }`, y `body.dark` redefine los neutros (oscuro tipo #0b0f19 / #111827, no negro puro). Las de tema van en `body`, no en `:root`. `--skin-text: var(--skin-color)` en `body`; en `body.dark` `color-mix(in srgb, var(--skin-color) 60%, white)`. Texto e iconos de color → `--skin-text`; fondos y botones → `--skin-color`. JS cambia `--skin-color` en `<html>`.
3. Cabecera fija arriba (`position: sticky; top: 0; z-index: 100`), 72px, fondo translúcido con `backdrop-filter: blur`, borde inferior. Enlaces con subrayado animado; activo = `[aria-current]`. Orden: logo, menú (margin-left auto), style-switch, nav-toggler. `.s-icon` círculo de 42px. `.nav-toggler` oculto en escritorio.
4. ≤ 1024px: `.nav-toggler` visible, style-switch con margin-left auto, `.menu` panel desplegable bajo la cabecera a todo el ancho (position absolute, top 72px), cerrado con `visibility: hidden; opacity: 0; transform`; `.menu.open` visible.
5. `.panel-colores`: desplegable absoluto bajo los iconos, alineado a la derecha, oculto con `visibility: hidden` salvo `.style-switch.open`. Colores: 5 círculos de 30px en una fila.
6. `.inicio`: SIEMPRE oscura en ambos temas. Fondo `url("../imagenes/fondo.jpg")` cover con degradado encima `linear-gradient(90deg, rgba(8,12,24,.95), rgba(8,12,24,.75))` más un resplandor radial tenue con `--skin-color` (color-mix). `min-height: calc(100svh - 72px)`, contenido centrado en vertical, dos columnas (1.15fr .85fr), padding 60px. Texto blanco, `.name` en bloque, h1 con `clamp(2.2rem, 5vw, 3.8rem)` peso 800, acento `color-mix(in srgb, var(--skin-color) 60%, white)`. `.estado` píldora translúcida con `.punto` verde que late. `.profesion` min-height 1.6em para no saltar. `.redes` círculos de 44px. `.btn-borde` blanco sobre oscuro en inicio.
7. `.ventana`: tarjeta tipo editor, fondo rgba(13,17,23,.85) con blur, borde sutil, sombra, radio 16px, tres puntos (rojo, amarillo, verde), `pre` con `overflow-x: auto`, fuente monoespaciada 15px, `i` (sin cursiva) morado claro y `em` (sin cursiva) verde claro. ≤ 900px una columna, ventana debajo.
8. `.section` padding 96px (64px en móvil). `.section-alt` usa `--fondo-alt` con trama de puntos tenue (`radial-gradient` 1px cada 24px, color `--borde`). `.section-titulo`: `.etiqueta` en mayúsculas pequeñas con letter-spacing y `--skin-text`; h2 `clamp(1.9rem, 4vw, 2.6rem)`; margen inferior 48px.
9. `.tarjeta`, `.hito`, `.datos > div`, `.proyecto`, `.contacto-form`: fondo `--tarjeta`, borde 1px `--borde`, radio. Hover de `.tarjeta`: sube 6px, borde `--skin-color`, sombra. `.icono`: cuadro de 52px con radio 14px, fondo `color-mix(in srgb, var(--skin-color) 14%, transparent)`, icono `--skin-text`.
10. `.personal` dos columnas (texto 1fr, datos 1fr); `.datos` rejilla de 2 columnas (1 bajo 480px), `dt` pequeño y suave, `dd` peso 600, margin 0, `overflow-wrap: anywhere`.
11. `.trayectoria` dos columnas (una ≤ 900px). `.linea` sin viñetas con línea vertical a la izquierda y punto por hito. `.hito.actual`: borde `--skin-color` y punto relleno con anillo. `.hito span` en `--skin-text` peso 700.
12. `.rejilla` grid con gap 24px: rejilla-4 = 4/2/1 columnas, rejilla-3 = 3/1. `.lista-tech` chips: flex wrap gap 8px, píldoras de 14px con icono `--skin-text`.
13. `.proyecto` grid 1.3fr 1fr (una columna ≤ 900px), overflow hidden. `.portafolio-img` position relative; en ambas `aspect-ratio: 2.17/1`, `align-self: center`; slides `position: absolute; inset: 0; width/height 100%; object-fit: contain`, opacity 0 / `.activo` 1, transición .4s. Botones 44px centrados en vertical a los lados, fondo oscuro translúcido. `.proyecto-info .btn` no se estira.
14. `.contactos` fondo `fondo.jpg` con degradado oscuro (.92) y texto blanco fuera del formulario, siempre oscura. `.contacto` dos columnas (.8fr 1.2fr; una ≤ 900px). `.contacto-form` grid de 2 columnas (1 bajo 600px), `.ancho` y `button` ocupan toda la fila, el botón no se estira. Dentro del formulario se usan las variables del tema. Etiqueta flotante con `:focus` o `:not(:placeholder-shown)`; no debe solaparse con el texto escrito. Textarea 140px, `resize: vertical`.
15. `.pie`: fondo oscuro, flex con espacio entre, texto claro.
16. `:focus-visible` outline 3px `--skin-color` offset 3px; nunca `outline: none` suelto. Botones mínimo 44px de alto.
17. Aparición al hacer scroll solo con CSS: `@supports (animation-timeline: view())` dentro de `@media (prefers-reduced-motion: no-preference)`, en `.tarjeta, .hito, .proyecto, .datos > div`, con `animation-range: entry 0% entry 60%`, translateY(30px)+opacity. La animación no debe romper el hover (usar `translate` en la animación y `transform` en el hover). `@media (prefers-reduced-motion: reduce)` sin animaciones ni scroll suave.
18. Sin scroll horizontal de 320 a 1920px. Contraste AA en claro y oscuro. Sin reglas sin uso; menos de 700 líneas. Comentarios en español, solo los necesarios.

## Verificación

Chrome headless a 320–1920 px, claro y oscuro: sin overflow ni errores de consola, menú móvil, sección activa, carrusel, tema y color guardados.
