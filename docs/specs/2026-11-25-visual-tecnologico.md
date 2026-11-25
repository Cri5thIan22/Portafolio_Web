# Aspecto tecnológico: fotos, escena 3D y efectos

Continúa `2026-11-25-rediseno-portafolio.md`. Reparto, sin solaparse:

- Claude: `index.html`, `js/script.js`, `css/estilos.css`, `imagenes/`.
- g-front: crear `css/tecnologia.css` (se carga después de estilos.css).
- g-front-2: crear `js/escena.js`.

Prohibido para los paneles: abrir `index.html` e `imagenes/pdf` (datos personales), tocar otros archivos, git, instalar, borrar, comandos de shell. Leer solo este documento y, si hace falta, las primeras 80 líneas de `css/estilos.css`. Comentarios en español, pocos. Una sola escritura del archivo.

## Contrato HTML nuevo

```html
<section class="inicio" id="Presentacion">
  <canvas class="escena" aria-hidden="true"></canvas>
  <div class="container">
    <div class="inicio-info">…</div>
    <div class="inicio-visual">
      <div class="ventana" data-tilt>…</div>
      <img class="flotante" src="…svg" alt="" width="34" height="34"> ×4
    </div>
  </div>
</section>
<div class="cinta" aria-hidden="true"><div class="cinta-pista"><span><img src="…svg" alt="" width="30" height="30"> Java</span> ×9, lista repetida 2 veces</div></div>

<!-- Sobre mí -->
<figure class="hud"><img src="imagenes/fotos/codigo.webp" alt="…" width="1000" height="720"><figcaption><span class="punto"></span> dev@lima:~$ npm run build</figcaption></figure>

<!-- Servicios: tarjeta con foto -->
<article class="tarjeta tarjeta-foto"><div class="foto"><img …></div><span class="icono"><i></i></span><h3>…</h3><p>…</p></article>

<!-- Proyecto: marco de navegador (dentro de .proyecto, columna izquierda) -->
<div class="navegador"><div class="navegador-barra"><span></span><span></span><span></span><b>Tienda de Juguetes</b></div><div class="portafolio-img">…</div></div>

<!-- chips con logo -->
<ul class="lista-tech"><li><img src="imagenes/tech/java.svg" alt="" width="20" height="20">Java</li></ul>
```

## css/tecnologia.css (g-front)

Variables ya existentes: `--skin-color`, `--skin-text`, `--fondo`, `--fondo-alt`, `--tarjeta`, `--borde`, `--texto`, `--texto-suave`, `--radio`; `body.dark`. `.punto` ya existe (verde que late).

1. Fotos teñidas con el color del tema: en `.inicio`, `.contactos` y `#Experiencia` usar un pseudo-elemento `::before` (position absolute, inset 0, z-index 0, pointer-events none) con la foto en `background-size: cover`, `background-color: var(--skin-color)` y `background-blend-mode: luminosity`. La sección: `position: relative; isolation: isolate; overflow: clip`; su `.container`: `position: relative; z-index: 2`.
   - `.inicio::before`: `../imagenes/fotos/ciber.webp`, opacity .3, `mask-image: linear-gradient(90deg, transparent, #000 75%)`. La sección redefine `background-image` solo con `radial-gradient(circle at 75% 40%, color-mix(in srgb, var(--skin-color) 26%, transparent), transparent 60%)`.
   - `.inicio::after`: suelo de rejilla en perspectiva abajo (alto 38%, líneas de 1px con dos linear-gradient de `color-mix(in srgb, var(--skin-color) 45%, transparent)` cada 60px, `transform: perspective(400px) rotateX(60deg)`, `transform-origin: bottom`, máscara que se desvanece hacia arriba, animación lenta de `background-position-y` 0→60px en 4s), opacity .35, z-index 0. No debe provocar scroll horizontal ni estorbar al texto.
   - `.contactos::before`: `../imagenes/fotos/tierra.webp`, opacity .55, posición `center top`; `.contactos` redefine `background-image: none`.
   - `#Experiencia::before`: `../imagenes/fotos/circuito.webp`, opacity .07 en claro y .16 en oscuro.
2. `.escena`: absolute, inset 0, width/height 100%, z-index 1, pointer-events none.
3. `.inicio-visual`: relative. `.flotante`: absolute, 62px con padding 14px, fondo rgba(13,17,23,.8), borde claro sutil, radio 16px, blur, sombra, animación `flotar` (translateY ±12px, 5s, retardos distintos). Colocarlos en las cuatro esquinas exteriores de la ventana sin tapar el código: (top -36px, left -20px), (top -44px, right 40px), (bottom -40px, left 50px), (bottom -34px, right -16px). Bajo 900px left/right nunca negativos.
4. `.ventana`: borde animado luminoso: anillo con `conic-gradient` girando (usar `@property --angulo`), de `--skin-color` a transparente; sombra con resplandor de `--skin-color`. El contenido debe seguir legible y el anillo no debe tapar el texto (máscara con `mask-composite: exclude`, o doble background padding-box/border-box).
5. `.cinta`: franja con fondo `--tarjeta`, bordes arriba y abajo, overflow hidden, padding 22px 0, máscara de desvanecido a los lados. `.cinta-pista`: flex, `width: max-content`, animación translateX(0 → -50%) 32s lineal infinita, pausa en hover. Cada `span`: flex, gap 10px, `margin-right: 56px` (no usar gap en la pista, para que el -50% sea exacto), peso 600, color `--texto-suave`.
6. `.hud`: relative, radio, overflow hidden, borde. La imagen 100% de ancho, `aspect-ratio: 1000/720`, object-fit cover. Encima: velo de `--skin-color` (mix-blend-mode color, opacity .35), esquinas tipo visor (4 ángulos de 26px, 3px, `--skin-color`, hechos con gradientes en un solo pseudo-elemento, separados 14px del borde) y línea de escaneo horizontal que baja (4s, usar transform). Solo hay `::before` y `::after` en figure: combinar velo y esquinas en uno. `figcaption`: absoluta abajo, izquierda 28px, abajo 28px, píldora oscura translúcida, texto blanco monoespaciado 14px, flex con gap 8px.
7. `.tarjeta-foto`: padding 0 0 24px, overflow hidden; `h3` y `p` con padding lateral 24px; `.foto` `aspect-ratio: 16/9`, overflow hidden, con velo degradado hacia `--tarjeta` abajo y velo de `--skin-color` (mix-blend-mode color, opacity .5) que desaparece en hover; la imagen hace zoom 1.08 en hover (.5s). `.icono` margen `-26px 0 12px 24px`, position relative, z-index 1, fondo sólido `--tarjeta` y borde `--borde`.
8. `.navegador`: fondo #0b0f19, `align-self: center`, margen 24px (16px bajo 900px), radio 14px, overflow hidden, borde, sombra con resplandor de `--skin-color`. `.navegador-barra`: igual que una barra de ventana (tres puntos rojo/amarillo/verde de 11px, texto centrado gris claro 13px).
9. `.tarjeta:hover`, `.hito:hover`: resplandor `0 0 0 1px` + `0 18px 40px -12px` de `--skin-color` con color-mix. `.lista-tech img` 20px.
10. Barra de progreso de lectura: `.cabecera::after` (absolute, bottom -1px, left 0, width 100%, height 3px, degradado de `--skin-color` a su mezcla 60% con blanco, `transform-origin: left`) con `animation-timeline: scroll(root)` dentro de `@supports`; sin soporte no se muestra.
11. `.section-titulo h2`: degradado de texto de `--texto` a `--skin-text` (background-clip text). En `.contactos`, de blanco a `color-mix(in srgb, var(--skin-color) 60%, white)`.
12. `@media (prefers-reduced-motion: reduce)`: ninguna animación de este archivo. Sin scroll horizontal de 320 a 1920px. Prefijos `-webkit-` en mask y background-clip.

## js/escena.js (g-front-2)

Script clásico con `defer` (no módulo: la página también se abre con file://). Todo dentro de una función async autoejecutada.

1. Salir si no hay `canvas.escena` o si `matchMedia("(prefers-reduced-motion: reduce)").matches`. `await import("https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.min.js")` y creación de `WebGLRenderer({ canvas, alpha: true, antialias: true })` dentro de try/catch: si fallan, `return` sin error (queda la foto de fondo).
2. `setPixelRatio(Math.min(devicePixelRatio, 2))`. Cámara perspectiva 45°, z 9. Tamaño según `canvas.clientWidth/Height` con `ResizeObserver` (`setSize(w, h, false)`).
3. Grupo `globo`, radio 2.4: (a) ~1400 puntos en espiral de Fibonacci, pequeños; (b) red: 60 nodos sobre la esfera unidos con líneas a sus vecinos más cercanos (2–3 cada uno), opacidad .25; (c) 2 anillos orbitales finos inclinados; (d) 24 pulsos (puntos más grandes y brillantes) que viajan por las aristas de la red en bucle; (e) aparte, 300 partículas dispersas al fondo, muy tenues. Transparentes, `depthWrite: false`, mezcla aditiva. Puntos redondos: textura de degradado radial en un canvas 2D de 64px.
4. Posición: ancho ≥ 900px → globo en x = +2.6 (detrás de la ventana de código); menor → x = 0, y = -1.2, escala .8 y opacidades a la mitad.
5. Color: `--skin-color` leído con `getComputedStyle(document.documentElement)`, aclarado un 35% hacia blanco. Se actualiza con `MutationObserver` sobre `style` de `document.documentElement`.
6. Movimiento: giro lento continuo (0.12 rad/s, con delta de tiempo con tope de 0.05 s) más inclinación suave hacia el puntero (`pointermove` en window, `passive`, interpolado). Bucle con `renderer.setAnimationLoop`; detenerlo (`null`) cuando el hero no está en pantalla (`IntersectionObserver` sobre el canvas) y reanudarlo al volver.
7. Reutilizar vectores en el bucle (nada de `new` por fotograma). Menos de 200 líneas.

## Verificación

Claude: Chrome headless de 320 a 1920px en claro y oscuro, sin overflow ni errores, con y sin WebGL, cambio de color reflejado.
