// Escena 3D tecnológica con Three.js para la cabecera
(async function () {
  const canvas = document.querySelector('canvas.escena');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let THREE, renderer;
  try {
    THREE = await import('https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.min.js');
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch {
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.z = 9;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  // Textura radial de punto para partículas suaves
  const texCanvas = document.createElement('canvas');
  texCanvas.width = 64;
  texCanvas.height = 64;
  const ctx = texCanvas.getContext('2d');
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.3, 'rgba(255,255,255,0.8)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const texturaPunto = new THREE.CanvasTexture(texCanvas);

  // Materiales aditivos y transparentes
  const matPuntos = new THREE.PointsMaterial({ size: 0.05, map: texturaPunto, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.7 });
  const matRed = new THREE.LineBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.25 });
  const matAnillos = new THREE.LineBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.35 });
  const matPulsos = new THREE.PointsMaterial({ size: 0.14, map: texturaPunto, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.9 });
  const matFondo = new THREE.PointsMaterial({ size: 0.04, map: texturaPunto, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.15 });

  const materiales = [
    { m: matPuntos, base: 0.7 },
    { m: matRed, base: 0.25 },
    { m: matAnillos, base: 0.35 },
    { m: matPulsos, base: 0.9 },
    { m: matFondo, base: 0.15 }
  ];

  // Actualización de color según --skin-color aclarado 35%
  const colorBlanco = new THREE.Color(0xffffff);
  const colorTema = new THREE.Color();
  function actualizarColor() {
    const raw = getComputedStyle(document.documentElement).getPropertyValue('--skin-color').trim();
    colorTema.set(raw).lerp(colorBlanco, 0.35);
    for (let i = 0; i < materiales.length; i++) {
      materiales[i].m.color.copy(colorTema);
    }
  }
  actualizarColor();
  const obsColor = new MutationObserver(actualizarColor);
  obsColor.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });

  const globo = new THREE.Group();
  scene.add(globo);

  // (a) ~1400 puntos en espiral de Fibonacci sobre esfera de radio 2.4
  const N_PUNTOS = 1400;
  const posPuntos = new Float32Array(N_PUNTOS * 3);
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N_PUNTOS; i++) {
    const y = 1 - (i / (N_PUNTOS - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = phi * i;
    posPuntos[i * 3] = Math.cos(theta) * r * 2.4;
    posPuntos[i * 3 + 1] = y * 2.4;
    posPuntos[i * 3 + 2] = Math.sin(theta) * r * 2.4;
  }
  const geoPuntos = new THREE.BufferGeometry();
  geoPuntos.setAttribute('position', new THREE.Float32BufferAttribute(posPuntos, 3));
  globo.add(new THREE.Points(geoPuntos, matPuntos));

  // (b) Red: 60 nodos con aristas a sus vecinos más cercanos
  const N_NODOS = 60;
  const nodos = [];
  for (let i = 0; i < N_NODOS; i++) {
    const y = 1 - (i / (N_NODOS - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = phi * i;
    nodos.push(new THREE.Vector3(
      Math.cos(theta) * r * 2.4,
      y * 2.4,
      Math.sin(theta) * r * 2.4
    ));
  }

  const aristas = [];
  const paresVistos = new Set();
  for (let i = 0; i < N_NODOS; i++) {
    const dists = [];
    for (let j = 0; j < N_NODOS; j++) {
      if (i !== j) dists.push({ j, d: nodos[i].distanceToSquared(nodos[j]) });
    }
    dists.sort((a, b) => a.d - b.d);
    for (let k = 0; k < 3; k++) {
      const j = dists[k].j;
      const clave = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (!paresVistos.has(clave)) {
        paresVistos.add(clave);
        aristas.push({ a: nodos[i], b: nodos[j] });
      }
    }
  }

  const posLineas = new Float32Array(aristas.length * 6);
  aristas.forEach((ar, idx) => {
    posLineas[idx * 6] = ar.a.x;
    posLineas[idx * 6 + 1] = ar.a.y;
    posLineas[idx * 6 + 2] = ar.a.z;
    posLineas[idx * 6 + 3] = ar.b.x;
    posLineas[idx * 6 + 4] = ar.b.y;
    posLineas[idx * 6 + 5] = ar.b.z;
  });
  const geoLineas = new THREE.BufferGeometry();
  geoLineas.setAttribute('position', new THREE.Float32BufferAttribute(posLineas, 3));
  globo.add(new THREE.LineSegments(geoLineas, matRed));

  // (c) 2 anillos orbitales finos inclinados
  function crearAnillo(radio, rotX, rotZ) {
    const pts = [];
    const segs = 80;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * radio, 0, Math.sin(a) * radio));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const loop = new THREE.LineLoop(geo, matAnillos);
    loop.rotation.x = rotX;
    loop.rotation.z = rotZ;
    return loop;
  }
  globo.add(crearAnillo(2.65, 0.5, 0.3));
  globo.add(crearAnillo(2.85, -0.6, -0.4));

  // (d) 24 pulsos que viajan por las aristas
  const N_PULSOS = 24;
  const pulsos = [];
  for (let i = 0; i < N_PULSOS; i++) {
    pulsos.push({
      arista: aristas[Math.floor(Math.random() * aristas.length)],
      t: Math.random(),
      v: 0.25 + Math.random() * 0.35,
      dir: Math.random() > 0.5 ? 1 : -1
    });
  }
  const posPulsos = new Float32Array(N_PULSOS * 3);
  const geoPulsos = new THREE.BufferGeometry();
  // BufferAttribute y no Float32BufferAttribute: este copia el array y los pulsos no se moverían
  const attrPulsos = new THREE.BufferAttribute(posPulsos, 3);
  geoPulsos.setAttribute('position', attrPulsos);
  const puntosPulsos = new THREE.Points(geoPulsos, matPulsos);
  puntosPulsos.frustumCulled = false;
  globo.add(puntosPulsos);

  // (e) 300 partículas dispersas al fondo
  const N_FONDO = 300;
  const posFondo = new Float32Array(N_FONDO * 3);
  for (let i = 0; i < N_FONDO; i++) {
    posFondo[i * 3] = (Math.random() - 0.5) * 26;
    posFondo[i * 3 + 1] = (Math.random() - 0.5) * 16;
    posFondo[i * 3 + 2] = -3 - Math.random() * 8;
  }
  const geoFondo = new THREE.BufferGeometry();
  geoFondo.setAttribute('position', new THREE.Float32BufferAttribute(posFondo, 3));
  scene.add(new THREE.Points(geoFondo, matFondo));

  // Adaptación responsive según punto 4
  function aplicarLayout(ancho) {
    const desktop = ancho >= 900;
    globo.position.x = desktop ? 2.6 : 0;
    globo.position.y = desktop ? 0 : -1.2;
    globo.scale.setScalar(desktop ? 1 : 0.8);
    const factor = desktop ? 1 : 0.5;
    for (let i = 0; i < materiales.length; i++) {
      materiales[i].m.opacity = materiales[i].base * factor;
    }
  }

  const resizeObs = new ResizeObserver(entries => {
    for (const entry of entries) {
      const w = entry.contentRect.width;
      const h = entry.contentRect.height;
      if (w && h) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        aplicarLayout(w);
      }
    }
  });
  resizeObs.observe(canvas);

  // Interacción con puntero e interpolación
  let targetRotX = 0;
  let targetRotY = 0;
  let currentTiltX = 0;
  let currentTiltY = 0;
  let rotBaseY = 0;

  window.addEventListener('pointermove', (e) => {
    targetRotX = (e.clientY / window.innerHeight - 0.5) * 0.35;
    targetRotY = (e.clientX / window.innerWidth - 0.5) * 0.35;
  }, { passive: true });

  let prevTime = performance.now();

  function animar() {
    const now = performance.now();
    const dt = Math.min((now - prevTime) * 0.001, 0.05);
    prevTime = now;

    rotBaseY += 0.12 * dt;
    currentTiltX += (targetRotX - currentTiltX) * Math.min(1, dt * 3);
    currentTiltY += (targetRotY - currentTiltY) * Math.min(1, dt * 3);

    globo.rotation.x = currentTiltX;
    globo.rotation.y = rotBaseY + currentTiltY;

    // Actualización de pulsos sin crear nuevos objetos
    for (let i = 0; i < N_PULSOS; i++) {
      const p = pulsos[i];
      p.t += p.v * dt;
      if (p.t >= 1) {
        p.t = 0;
        p.arista = aristas[Math.floor(Math.random() * aristas.length)];
      }
      const a = p.dir === 1 ? p.arista.a : p.arista.b;
      const b = p.dir === 1 ? p.arista.b : p.arista.a;
      posPulsos[i * 3] = a.x + (b.x - a.x) * p.t;
      posPulsos[i * 3 + 1] = a.y + (b.y - a.y) * p.t;
      posPulsos[i * 3 + 2] = a.z + (b.z - a.z) * p.t;
    }
    attrPulsos.needsUpdate = true;

    renderer.render(scene, camera);
  }

  // Pausa cuando el canvas sale de pantalla
  const io = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        prevTime = performance.now();
        renderer.setAnimationLoop(animar);
      } else {
        renderer.setAnimationLoop(null);
      }
    }
  }, { threshold: 0.05 });
  io.observe(canvas);
})();
