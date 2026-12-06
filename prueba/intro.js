// Introducción animada «Así funciona cada clase», sincronizada con la voz (intro.mp3).
// Se abre sola con ?wa en la URL (solo la primera vez) y con el botón «Cómo funciona».
(function () {
  // Tiempos de cada frase, medidos en las pausas del audio (segundos).
  const FRASES = [
    [0.0, 3.4, "¡Hola! Soy Diego, profesor de Portugués Sin Trampa."],
    [3.4, 6.2, "Te explico rápido cómo funciona cada clase."],
    [6.2, 11.1, "Primero, lees la guía: la clase explicada paso a paso, con audio."],
    [11.1, 14.2, "Después, miras la clase en video conmigo."],
    [14.2, 21.0, "Luego practicas con ejercicios de audio: escuchas, completas y ordenas frases, y vas ganando estrellas."],
    [21.0, 25.6, "Aprendes vocabulario y expresiones que los brasileños usan todos los días."],
    [25.6, 29.6, "Y terminas leyendo y escuchando una historia real en portugués."],
    [29.6, 33.0, "Así, sin trampas, aprendes portugués de verdad."],
    [33.0, 99, "Empieza ahora tu clase gratis."]
  ];
  // Escenas: inicio, chip de la ruta que se enciende (-1 = ninguno) y contenido.
  const ESCENAS = [
    { t: 0.0, chip: -1, html: `<img class="i-logo" src="../logo.webp" alt=""><h2>Así funciona<br><em>cada clase</em></h2>` },
    { t: 6.2, chip: 0, html: `<div class="i-ic">📖</div><small>PASO 1</small><h2>Lee la <em>guía</em></h2><p>Paso a paso, con audio</p>` },
    { t: 11.1, chip: 1, html: `<div class="i-ic">🎬</div><small>PASO 2</small><h2>Mira la <em>clase</em></h2><p>En video, con el profe Diego</p>` },
    { t: 14.2, chip: 2, html: `<div class="i-ic">✏️</div><small>PASO 3</small><h2><em>Practica</em> con audio</h2><p>Escucha · completa · ordena</p><div class="i-stars"><span>★</span><span>★</span><span>★</span></div>` },
    { t: 21.0, chip: 3, html: `<div class="i-ic">💬</div><small>PASOS 4 Y 5</small><h2>Vocabulario y <em>expresiones</em></h2><div class="i-words"><span>família</span><span>Que legal!</span><span>saudade</span><span>Que bacana!</span></div>` },
    { t: 25.6, chip: 5, html: `<div class="i-ic">🎧</div><small>PASO 6</small><h2>Una historia <em>real</em></h2><p>Lee y escucha en portugués</p>` },
    { t: 29.6, chip: 6, html: `<img class="i-logo" src="../logo.webp" alt=""><h2>Sin trampas,<br><em>portugués de verdad</em></h2>` },
    { t: 33.0, chip: 6, html: `<h2>Tu clase<br><em>gratis</em></h2><button class="i-go" type="button" data-i-go>Empezar ▶</button>`, fin: true }
  ];
  const CHIPS = ["Guía", "Video", "Ejercicios", "Vocabulario", "Expresiones", "Biografía"];

  const css = `
  .i-ov{position:fixed;inset:0;z-index:50;background:#0A1E63;color:#fff;display:flex;flex-direction:column;font-family:Poppins,system-ui,sans-serif;overflow:hidden}
  .i-ov[hidden]{display:none}
  .i-ov::before{content:"";position:absolute;left:-150px;bottom:-110px;width:300px;height:300px;border-radius:50%;border:46px solid #19C26B;opacity:.9}
  .i-top{position:relative;display:flex;justify-content:flex-end;padding:14px}
  .i-skip{font:700 14px Poppins,system-ui,sans-serif;background:rgba(255,255,255,.14);color:#fff;border:0;border-radius:999px;padding:9px 16px;cursor:pointer}
  .i-chips{position:relative;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;padding:4px 14px 0}
  .i-chips span{font-size:12px;font-weight:700;padding:5px 10px;border-radius:999px;background:rgba(255,255,255,.1);color:#b9c4ee;transition:background .4s,color .4s,transform .4s}
  .i-chips span.on{background:#FFD21F;color:#0A1E63;transform:scale(1.08)}
  .i-chips span.done{background:#19C26B;color:#fff}
  .i-stage{position:relative;flex:1;display:grid;place-items:center;padding:10px 22px;text-align:center}
  .i-scene{animation:iIn .55s cubic-bezier(.2,.8,.2,1) both}
  .i-scene h2{font-family:Anton,Impact,sans-serif;font-weight:400;text-transform:uppercase;font-size:clamp(40px,12vw,64px);line-height:1;margin:6px 0 0}
  .i-scene h2 em{font-style:normal;color:#FFD21F}
  .i-scene small{display:block;color:#19C26B;font-weight:800;font-size:14px;letter-spacing:.5px;margin-top:14px}
  .i-scene p{color:#d7defa;font-size:17px;margin-top:10px}
  .i-ic{font-size:72px;line-height:1;animation:iPop .6s .15s cubic-bezier(.3,1.6,.5,1) both}
  .i-logo{width:120px;height:120px;border-radius:24px;box-shadow:0 0 0 6px #FFD21F;margin-bottom:22px;animation:iPop .6s cubic-bezier(.3,1.6,.5,1) both}
  .i-stars{margin-top:16px;font-size:40px;color:#FFD21F;letter-spacing:6px}
  .i-stars span{display:inline-block;animation:iPop .5s cubic-bezier(.3,1.6,.5,1) both}
  .i-stars span:nth-child(1){animation-delay:1.2s}.i-stars span:nth-child(2){animation-delay:2.4s}.i-stars span:nth-child(3){animation-delay:3.6s}
  .i-words{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:18px;max-width:320px}
  .i-words span{background:#fff;color:#0A1E63;font-weight:800;border-radius:12px;padding:8px 14px;animation:iPop .5s cubic-bezier(.3,1.6,.5,1) both}
  .i-words span:nth-child(2){animation-delay:.8s}.i-words span:nth-child(3){animation-delay:1.6s}.i-words span:nth-child(4){animation-delay:2.4s}
  .i-go{margin-top:26px;font:800 19px Poppins,system-ui,sans-serif;background:#19C26B;color:#fff;border:0;border-radius:999px;padding:17px 34px;cursor:pointer;animation:iPop .5s .3s cubic-bezier(.3,1.6,.5,1) both}
  .i-start{display:flex;flex-direction:column;align-items:center}
  .i-play{margin-top:26px;font:800 18px Poppins,system-ui,sans-serif;background:#FFD21F;color:#0A1E63;border:0;border-radius:999px;padding:16px 28px;cursor:pointer}
  .i-cap{position:relative;min-height:84px;padding:0 20px 14px;text-align:center;font-size:16px;font-weight:600;color:#fff;line-height:1.4}
  .i-cap span{background:rgba(0,0,0,.28);border-radius:10px;padding:4px 10px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
  .i-bar{position:relative;height:5px;background:rgba(255,255,255,.15)}
  .i-bar i{position:absolute;left:0;top:0;bottom:0;width:0;background:#FFD21F}
  .i-ov button:focus-visible{outline:3px solid #FFD21F;outline-offset:3px}
  @keyframes iIn{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
  @keyframes iPop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
  @media (prefers-reduced-motion:reduce){.i-ov *{animation:none!important;transition:none!important}}
  `;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  const ov = document.createElement("div");
  ov.className = "i-ov"; ov.hidden = true;
  ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "Así funciona cada clase");
  ov.innerHTML = `<div class="i-top"><button class="i-skip" type="button" data-i-skip>Saltar ✕</button></div>
  <div class="i-chips" aria-hidden="true">${CHIPS.map(c => `<span>${c}</span>`).join("")}</div>
  <div class="i-stage" id="iStage"></div>
  <div class="i-cap" id="iCap" aria-live="polite"></div>
  <div class="i-bar"><i id="iBar"></i></div>`;
  document.body.appendChild(ov);

  const audio = new Audio("intro.mp3"); audio.preload = "auto";
  const stage = ov.querySelector("#iStage"), cap = ov.querySelector("#iCap"), bar = ov.querySelector("#iBar");
  const chips = [...ov.querySelectorAll(".i-chips span")];
  let escena = -2, frase = -2, raf = 0;

  function mostrarInicio() {
    stage.innerHTML = `<div class="i-scene i-start"><img class="i-logo" src="../logo.webp" alt=""><h2>Así funciona<br><em>cada clase</em></h2><p>35 segundos, con el profe Diego</p><button class="i-play" type="button" data-i-play>▶ Ver cómo funciona</button></div>`;
    cap.innerHTML = ""; bar.style.width = "0";
    chips.forEach(c => c.className = "");
    escena = -2; frase = -2;
  }
  function pintar(t) {
    let e = 0; ESCENAS.forEach((s, k) => { if (t >= s.t) e = k; });
    if (e !== escena) {
      escena = e;
      stage.innerHTML = `<div class="i-scene">${ESCENAS[e].html}</div>`;
      const c = ESCENAS[e].chip;
      chips.forEach((el, k) => { el.className = c === 6 ? "done" : k < c ? "done" : (k === c || (c === 3 && k === 4)) ? "on" : ""; });
    }
    let f = 0; FRASES.forEach((x, k) => { if (t >= x[0]) f = k; });
    if (f !== frase) { frase = f; cap.innerHTML = `<span>${FRASES[f][2]}</span>`; }
    bar.style.width = Math.min(100, t / (audio.duration || 35.3) * 100) + "%";
  }
  function loop() { pintar(audio.currentTime); if (!audio.paused) raf = requestAnimationFrame(loop); }
  audio.addEventListener("ended", () => { pintar(99); bar.style.width = "100%"; });

  function abrir(origen) {
    try { localStorage.setItem("pst_intro", "1"); } catch (e) {}
    ov.hidden = false; mostrarInicio(); document.body.style.overflow = "hidden";
    window.track && track("Prueba_intro_abre_" + origen);
    setTimeout(() => { const b = ov.querySelector("[data-i-play]"); b && b.focus(); }, 50);
  }
  function cerrar(destino) {
    audio.pause(); cancelAnimationFrame(raf);
    ov.hidden = true; document.body.style.overflow = "";
    if (destino) location.href = destino;
  }
  ov.addEventListener("click", e => {
    if (e.target.closest("[data-i-play]")) {
      audio.currentTime = 0;
      audio.play().then(() => { window.track && track("Prueba_intro_play"); loop(); }).catch(() => { pintar(0); });
    } else if (e.target.closest("[data-i-skip]")) {
      window.track && track(escena >= 0 ? "Prueba_intro_salta" : "Prueba_intro_cierra");
      cerrar();
    } else if (e.target.closest("[data-i-go]")) {
      window.track && track("Prueba_intro_empezar");
      const sig = window.PASOS ? Math.max(0, PASOS.findIndex(p => !(window.progreso && progreso.leer().includes(p.id)))) : 0;
      cerrar("paso.html?n=" + sig);
    }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !ov.hidden) cerrar(); });

  window.abrirIntro = abrir;
  let visto = false; try { visto = !!localStorage.getItem("pst_intro"); } catch (e) {}
  if (/[?&]wa\b/.test(location.search) && !visto) abrir("wa");
})();
