(function () {
  const WHATS = "5513988080943";
  const NIVEIS = ["A1", "A2", "B1", "B2", "C1"];
  const POR_SECAO = { L: 3, E: 3, G: 5 }; // todas as perguntas de cada nível (11 no total)
  const PASSA = 7; // acertos mínimos (de 11) para considerar o nível dominado
  const SEC = { L: "Lectura", E: "Audio", G: "Gramática y vocabulario" };
  const NOME = {
    A0: ["Inicial", "Estás empezando", "Como hablas español, ya entiendes más de lo que crees. Con una base bien hecha desde el principio, avanzas rápido y sin vicios de «portuñol»."],
    A1: ["Básico", "Ya tienes la base", "Entiendes mensajes simples y frases del día a día. Ahora toca fijar las formas correctas antes de que el español se meta en tu portugués."],
    A2: ["Pre-intermedio", "Te defiendes bien", "Te comunicas en situaciones cotidianas y entiendes avisos y mensajes. Las trampas del español todavía te pillan en el pasado y las preposiciones."],
    B1: ["Intermedio", "Ya hablas portugués", "Entiendes noticias y conversaciones sobre temas conocidos. El siguiente salto es el subjuntivo, el infinitivo personal y el ritmo del habla brasileña."],
    B2: ["Intermedio alto", "Te manejas con soltura", "Entiendes textos formales y opiniones con matices. Ahora el trabajo es de naturalidad: expresiones, registro y velocidad real."],
    C1: ["Avanzado", "Portugués de verdad", "Entiendes textos complejos, ironía y expresiones idiomáticas. Lo que queda es pulir: acento, precisión y estilo."]
  };

  const $ = (id) => document.getElementById(id);
  let porNivel = {};
  function sortearPerguntas() {
    porNivel = {};
    NIVEIS.forEach((n) => {
      const lista = [];
      ["L", "E", "G"].forEach((sec) => {
        const its = [];
        window.ITENS.forEach((it, k) => { if (it[0] === n && it[1] === sec) its.push(k); });
        // mantém a ordem original dentro da seção (as perguntas do texto/áudio seguem a ordem do texto)
        lista.push(...embaralhar(its).slice(0, POR_SECAO[sec]).sort((a, b) => a - b));
      });
      porNivel[n] = lista;
    });
  }

  let ultimoNivel = "A0";
  let nv = 0, pos = 0, resp = {}, ordem = {}, tocadas = {}, feitos = [];

  function show(id) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.toggle("on", s.id === id));
    window.scrollTo(0, 0);
  }
  function embaralhar(a) {
    a = a.slice();
    for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; }
    return a;
  }
  function track(e) { try { window.clarity && clarity("event", e); } catch (_) {} }
  function px(tipo, nome, dados) { try { window.fbq && fbq(tipo, nome, dados || {}); } catch (_) {} }
  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

  // ---------- narração e efeitos (ElevenLabs) ----------
  let mudo = false;
  try { mudo = localStorage.getItem("tn_mudo") === "1"; } catch (_) {}
  const cacheAudio = {};
  function clip(src) { if (!cacheAudio[src]) { const a = new Audio(src); a.preload = "auto"; cacheAudio[src] = a; } return cacheAudio[src]; }
  let narrAtual = null, filaNarr = [];
  function narrar(lista) { pararNarr(); if (mudo) return; filaNarr = lista.slice(); proximaNarr(); }
  function proximaNarr() {
    const n = filaNarr.shift();
    if (!n) { narrAtual = null; return; }
    const a = clip("narr/" + n + ".mp3"); a.currentTime = 0; a.volume = 1; narrAtual = a;
    a.onended = proximaNarr; a.play().catch(() => { narrAtual = null; });
  }
  function pararNarr() { filaNarr = []; if (narrAtual) { narrAtual.onended = null; narrAtual.pause(); } narrAtual = null; }
  function efeito(n, vol) {
    if (mudo) return;
    try { const a = clip("sfx/" + n + ".mp3").cloneNode(); a.volume = vol == null ? 0.6 : vol; a.play().catch(() => {}); } catch (_) {}
  }
  function preCarregar(lv) {
    ["nivel_" + lv, "sec_L", "sec_E", "sec_G", "sube_" + lv].forEach((n) => clip("narr/" + n + ".mp3"));
  }
  function iconeSom() {
    const b = $("som"); if (!b) return;
    b.setAttribute("aria-label", mudo ? "Activar el sonido" : "Silenciar la voz y los efectos");
    b.classList.toggle("off", mudo);
  }

  // ---------- voz ----------
  let vozes = [];
  function carregarVozes() { vozes = (window.speechSynthesis && speechSynthesis.getVoices()) || []; }
  if (window.speechSynthesis) { carregarVozes(); speechSynthesis.onvoiceschanged = carregarVozes; }
  function escolherVoz(genero) {
    const br = vozes.filter((v) => /pt[-_]BR/i.test(v.lang));
    const pt = br.length ? br : vozes.filter((v) => /^pt/i.test(v.lang));
    if (!pt.length) return null;
    const fem = /francisca|luciana|maria|vit[oó]ria|thalita|female|mulher|google portugu/i;
    const mas = /ant[oô]nio|daniel|felipe|male|homem/i;
    const alvo = pt.find((v) => (genero === "F" ? fem : mas).test(v.name));
    return alvo || pt[genero === "F" ? 0 : Math.min(1, pt.length - 1)];
  }
  function tocar(ref, btn, card) {
    const a = window.AUDIOS[ref];
    pararNarr();
    tocadas[ref] = (tocadas[ref] || 0) + 1;
    track("TestNivel_audio_" + ref);
    const fim = () => { card.classList.remove("playing"); atualizarAudio(ref, btn, card); };
    card.classList.add("playing"); btn.disabled = true;
    if (a.arquivo && a.temArquivo !== false) {
      const el = new Audio(a.arquivo);
      el.onended = fim;
      el.onerror = () => { a.temArquivo = false; falar(a, ref, card, fim); };
      el.play().catch(() => { a.temArquivo = false; falar(a, ref, card, fim); });
      return;
    }
    falar(a, ref, card, fim);
  }
  function falar(a, ref, card, fim) {
    if (!window.speechSynthesis) { fim(); semVoz(card); return; }
    carregarVozes();
    if (!vozes.some((v) => /^pt/i.test(v.lang)) && vozes.length) semVoz(card);
    speechSynthesis.cancel();
    let acabou = false;
    const fimUma = () => { if (!acabou) { acabou = true; fim(); } };
    const palavras = a.falas.reduce((n, f) => n + f[1].split(" ").length, 0);
    setTimeout(fimUma, palavras * 600 + 4000); // segurança: se a voz não avisar o fim, libera o botão
    const lvl = ref.toUpperCase();
    const rate = { A1: 0.85, A2: 0.9, B1: 0.95, B2: 1, C1: 1.05 }[lvl] || 1;
    a.falas.forEach(([g, t], k) => {
      const u = new SpeechSynthesisUtterance(t);
      u.lang = "pt-BR"; u.rate = rate;
      const v = escolherVoz(g); if (v) u.voice = v;
      if (a.falas.length > 1 && (!v || vozes.filter((x) => /^pt/i.test(x.lang)).length < 2)) u.pitch = g === "M" ? 0.8 : 1.15;
      if (k === a.falas.length - 1) { u.onend = fimUma; u.onerror = fimUma; }
      speechSynthesis.speak(u);
    });
  }
  function semVoz(card) {
    if (card.querySelector(".nv")) return;
    const p = document.createElement("p");
    p.className = "nv"; p.style.cssText = "font-size:13px;color:#ffe98a;margin-top:6px";
    p.textContent = "Tu navegador no tiene voz en portugués. Prueba en Chrome o en otro celular.";
    card.querySelector(".info").appendChild(p);
  }
  function atualizarAudio(ref, btn, card) {
    const n = tocadas[ref] || 0;
    btn.disabled = n >= 2;
    card.querySelector(".info span").textContent = n === 0 ? "Puedes escucharlo hasta 2 veces" : n === 1 ? "Te queda 1 escucha" : "Ya no quedan escuchas";
  }

  // ---------- fluxo ----------
  function itemAtual() { return porNivel[NIVEIS[nv]][pos]; }

  function caminho() {
    $("path").innerHTML = NIVEIS.map((n, i) => `<span class="${i < nv ? "done" : i === nv ? "now" : ""}">${i < nv ? "✓ " : ""}${n}</span>`).join("<i></i>");
  }
  function render(falar) {
    const k = itemAtual();
    const [lv, sec, ref, ctx, q, opts] = window.ITENS[k];
    const ant = pos > 0 ? window.ITENS[porNivel[lv][pos - 1]] : null;
    if (falar !== false) {
      if (pos === 0) narrar(["nivel_" + lv, "sec_" + sec]);
      else if (!ant || ant[1] !== sec) narrar(["sec_" + sec]);
    }
    caminho();
    ["src", "qcard"].forEach((id) => { const el = $(id); el.classList.remove("in"); void el.offsetWidth; el.classList.add("in"); });
    const total = porNivel[lv].length;
    $("count").textContent = `Nivel ${lv} · pregunta ${pos + 1} de ${total}`;
    $("lvl").textContent = SEC[sec];
    $("bar").style.width = ((nv * total + pos) / (NIVEIS.length * total)) * 100 + "%";

    const src = $("src"); src.innerHTML = "";
    if (sec === "L") {
      const t = window.TEXTOS[ref];
      const corpo = t.texto.split(/\n\n/).map((par) => `<p lang="pt-BR">${esc(par).replace(/\n/g, "<br>")}</p>`).join("");
      const repetido = ant && ant[1] === "L" && ant[2] === ref;
      src.innerHTML = repetido
        ? `<details class="doc doc-mini"><summary><span class="tp">Mismo texto · ${esc(t.tipo)}</span><b>Ver el texto otra vez</b></summary>${corpo}</details>`
        : `<div class="doc"><div class="tp">Lee · ${esc(t.tipo)}</div>${corpo}</div>`;
    } else if (sec === "E") {
      const a = window.AUDIOS[ref];
      src.innerHTML = `<div class="aud"><button class="play" aria-label="Escuchar el audio"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></button><div class="info"><div class="tp">Escucha · ${esc(a.tipo)}</div><b>Toca para escuchar</b><span></span></div></div>`;
      const card = src.querySelector(".aud"), btn = card.querySelector(".play");
      btn.onclick = () => tocar(ref, btn, card);
      atualizarAudio(ref, btn, card);
    }

    $("ctx").textContent = ctx || (sec === "L" ? "Según el texto:" : sec === "E" ? "Según el audio:" : "");
    $("q").innerHTML = q;
    const box = $("opts"); box.innerHTML = "";
    ordem[k] = ordem[k] || embaralhar(opts.map((_, j) => j));
    ordem[k].forEach((j, p) => {
      const b = document.createElement("button");
      b.className = "opt"; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", "false");
      b.innerHTML = `<kbd>${"ABCD"[p]}</kbd><span></span>`;
      b.querySelector("span").textContent = opts[j];
      b.onclick = () => escolher(j, b);
      box.appendChild(b);
    });
    $("next").disabled = true;
    $("next").textContent = pos + 1 < total ? "Siguiente" : "Terminar nivel " + lv;
  }

  function escolher(j, b) {
    resp[itemAtual()] = j;
    if (b) efeito("tap", 0.45);
    document.querySelectorAll(".opt").forEach((o) => { o.classList.remove("sel"); o.setAttribute("aria-checked", "false"); });
    if (b) { b.classList.add("sel"); b.setAttribute("aria-checked", "true"); }
    $("next").disabled = false;
  }

  function acertosNivel(n) { return porNivel[n].filter((k) => resp[k] === 0).length; }

  function avancar() {
    if (resp[itemAtual()] === undefined) return;
    if (window.speechSynthesis) speechSynthesis.cancel();
    const lv = NIVEIS[nv];
    if (pos + 1 < porNivel[lv].length) { pos++; efeito("whoosh", 0.3); render(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    feitos.push(lv);
    const ac = acertosNivel(lv);
    track("TestNivel_fim_" + lv + "_" + ac);
    if (ac >= PASSA && nv + 1 < NIVEIS.length) {
      $("up-badge").textContent = lv;
      $("up-h").textContent = `¡Nivel ${lv} superado!`;
      $("up-p").textContent = `Acertaste ${ac} de ${porNivel[lv].length}. Ahora vienen las preguntas del nivel ${NIVEIS[nv + 1]}: textos y audios un poco más difíciles.`;
      $("up-path").innerHTML = NIVEIS.map((n, i) => `<span class="${i <= nv ? "done" : i === nv + 1 ? "now" : ""}">${i <= nv ? "✓ " : ""}${n}</span>`).join("<i></i>");
      show("s-up");
      const up = $("s-up").querySelector(".stop"); up.classList.remove("pop"); void up.offsetWidth; up.classList.add("pop");
      efeito("levelup", 0.6); confete(); narrar(["sube_" + lv]); preCarregar(NIVEIS[nv + 1]);
      return;
    }
    calcular();
  }

  function calcular() {
    show("s-calc");
    efeito("drumroll", 0.55); narrar(["calc"]);
    setTimeout(resultado, 2700);
  }

  function resultado() {
    let nivel = "A0";
    for (const n of feitos) { if (acertosNivel(n) >= PASSA) nivel = n; else break; }
    const [nm, h, p] = NOME[nivel];
    $("r-lvl").textContent = nivel; $("r-name").textContent = nm;
    $("r-h").textContent = h; $("r-p").textContent = p;

    $("r-levels").innerHTML = NIVEIS.map((n) => {
      const fez = feitos.includes(n);
      const ac = acertosNivel(n);
      const dots = porNivel[n].map((k) => `<i class="${fez && resp[k] === 0 ? "ok" : ""}"></i>`).join("");
      return `<div class="lv${n === nivel ? " me" : ""}"><b>${n}</b><div class="dots">${dots}</div><span>${fez ? ac + "/" + porNivel[n].length : "—"}</span></div>`;
    }).join("");

    const feitosIdx = feitos.flatMap((n) => porNivel[n]);
    $("r-secs").innerHTML = ["L", "E", "G"].map((s) => {
      const its = feitosIdx.filter((k) => window.ITENS[k][1] === s);
      const ok = its.filter((k) => resp[k] === 0).length;
      const pct = its.length ? Math.round((ok / its.length) * 100) : 0;
      return `<div class="sc"><b data-n="${pct}">0%</b><span>${SEC[s]}</span></div>`;
    }).join("");

    const total = feitosIdx.filter((k) => resp[k] === 0).length;
    $("cta-h").textContent = nivel === "C1" ? "¿Quieres sonar como un brasileño?" : "¿Quieres subir de nivel?";
    $("cta-p").textContent = "En el curso Portugués Sin Trampa sigues un camino del básico al avanzado, hecho para hispanohablantes. Escríbeme con tu resultado y te digo por dónde empezar.";
    const nivelTxt = nivel === "A0" ? "principiante (A0)" : nivel;
    $("wa").href = `https://wa.me/${WHATS}?text=${encodeURIComponent(`¡Hola, profe Diego! Hice el test de nivel y mi resultado fue ${nivelTxt} (${total} aciertos). Quiero saber más sobre el curso Portugués Sin Trampa.`)}`;

    const erros = feitosIdx.filter((k) => resp[k] !== 0);
    $("errs").innerHTML = erros.length
      ? `<h3>Tus errores, explicados (${erros.length})</h3>` + erros.map((k) => {
          const [lv, sec, ref, , q, opts, exp] = window.ITENS[k];
          const fonte = sec === "L" ? `<details class="tr"><summary>Ver el texto</summary><div lang="pt-BR">${esc(window.TEXTOS[ref].texto).replace(/\n/g, "<br>")}</div></details>`
            : sec === "E" ? `<details class="tr"><summary>Ver lo que dice el audio</summary><div lang="pt-BR">${window.AUDIOS[ref].falas.map((f) => esc(f[1])).join(" — ")}</div></details>` : "";
          const dada = resp[k] === -1 ? `<span class="bad">No lo sabías</span>` : `<span class="bad">Tu respuesta: ${esc(opts[resp[k]])}</span>`;
          return `<div class="err"><div class="q2">${lv} · ${q}</div><div class="a">${dada} · <span class="good">Correcta: ${esc(opts[0])}</span></div><div class="x">${exp}</div>${fonte}</div>`;
        }).join("")
      : "<h3>¡Ningún error!</h3>";

    show("s-res");
    const st = $("stamp"); st.classList.remove("pop"); void st.offsetWidth; st.classList.add("pop");
    setTimeout(() => efeito("stamp", 0.8), 300);
    setTimeout(() => { efeito("tada", 0.5); confete(); }, 650);
    narrar(["res_" + nivel]);
    document.querySelectorAll("#r-secs b[data-n]").forEach((b) => {
      const alvo = +b.dataset.n, t0 = performance.now();
      const passo = (t) => { const k = Math.min(1, (t - t0) / 1200); b.textContent = Math.round(alvo * (1 - Math.pow(1 - k, 3))) + "%"; if (k < 1) requestAnimationFrame(passo); };
      requestAnimationFrame(passo);
    });
    track("TestNivel_resultado_" + nivel);
    px("track", "CompleteRegistration", { content_name: "Test de nivel", status: nivel });
    px("trackCustom", "TestNivelResultado", { nivel: nivel });
    ultimoNivel = nivel;
  }

  function reiniciar(falar) { sortearPerguntas(); nv = 0; pos = 0; resp = {}; ordem = {}; tocadas = {}; feitos = []; preCarregar("A1"); render(falar); show("s-quiz"); }

  // ---------- confete ----------
  function confete() {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = $("confete"), g = c.getContext("2d");
    const W = (c.width = innerWidth), H = (c.height = innerHeight);
    const cores = ["#FFD21F", "#19C26B", "#ffffff", "#0d2a85", "#ff6b6b"];
    const ps = Array.from({ length: 120 }, () => ({ x: W / 2 + (Math.random() - 0.5) * 120, y: H * 0.35, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 14 - 4, r: Math.random() * 6 + 4, c: cores[(Math.random() * cores.length) | 0], a: Math.random() * 6, va: (Math.random() - 0.5) * 0.4 }));
    const t0 = performance.now();
    c.style.display = "block";
    (function loop(t) {
      g.clearRect(0, 0, W, H);
      ps.forEach((p) => { p.vy += 0.35; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.a += p.va; g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.fillStyle = p.c; g.fillRect(-p.r / 2, -p.r / 3, p.r, p.r * 0.66); g.restore(); });
      if (t - t0 < 2600) requestAnimationFrame(loop); else { g.clearRect(0, 0, W, H); c.style.display = "none"; }
    })(t0);
  }

  $("go").onclick = () => { reiniciar(false); narrar(["intro", "nivel_A1", "sec_L"]); track("TestNivel_inicio"); px("trackCustom", "TestNivelInicio"); };
  $("again").onclick = () => reiniciar();
  $("som").onclick = () => { mudo = !mudo; try { localStorage.setItem("tn_mudo", mudo ? "1" : "0"); } catch (_) {} if (mudo) pararNarr(); iconeSom(); };
  iconeSom();
  $("next").onclick = avancar;
  $("idk").onclick = () => { escolher(-1, null); avancar(); };
  $("up-go").onclick = () => { nv++; pos = 0; efeito("whoosh", 0.3); render(); show("s-quiz"); };
  $("wa").addEventListener("click", () => { track("TestNivel_whatsapp"); px("track", "Contact", { content_name: "Test de nivel", status: ultimoNivel }); });
  $("img").onclick = () => imagemNivel(ultimoNivel);
  $("share").onclick = async () => {
    const d = { title: "Test de nivel de portugués", text: "Hice este test de portugués para hispanohablantes. ¿Cuál es tu nivel?", url: location.href };
    try { if (navigator.share) await navigator.share(d); else { await navigator.clipboard.writeText(location.href); $("share").textContent = "¡Enlace copiado!"; } } catch (_) {}
  };
  // ---------- imagem para stories ----------
  function imagemNivel(nivel) {
    const W = 1080, H = 1920, c = document.createElement("canvas"); c.width = W; c.height = H;
    const g = c.getContext("2d");
    g.fillStyle = "#0A1E63"; g.fillRect(0, 0, W, H);
    g.strokeStyle = "#19C26B"; g.lineWidth = 90; g.beginPath(); g.arc(W + 40, 120, 330, 0, Math.PI * 2); g.stroke();
    g.fillStyle = "#FFD21F"; g.beginPath(); g.arc(150, H - 260, 70, 0, Math.PI * 2); g.fill();
    g.textAlign = "center"; g.fillStyle = "#d7defa"; g.font = "600 46px Poppins, sans-serif";
    g.fillText("Hice el test de portugués", W / 2, 560);
    g.fillStyle = "#fff"; g.font = "120px Anton, Impact, sans-serif"; g.fillText("MI NIVEL ES", W / 2, 720);
    g.save(); g.translate(W / 2, 1050); g.rotate(-0.12);
    g.fillStyle = "#fff"; g.beginPath(); g.arc(0, 0, 270, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "#0A1E63"; g.lineWidth = 14; g.beginPath(); g.arc(0, 0, 240, 0, Math.PI * 2); g.stroke();
    g.fillStyle = "#0A1E63"; g.font = "260px Anton, Impact, sans-serif"; g.textBaseline = "middle"; g.fillText(nivel, 0, -10);
    g.font = "700 40px Poppins, sans-serif"; g.fillText(NOME[nivel][0], 0, 150); g.restore();
    g.textBaseline = "alphabetic"; g.fillStyle = "#FFD21F"; g.font = "800 58px Poppins, sans-serif";
    g.fillText("¿Y tú? Haz el test gratis", W / 2, 1480);
    g.fillStyle = "#fff"; g.font = "600 44px Poppins, sans-serif"; g.fillText("testnivel.github.io", W / 2, 1560);
    const logo = new Image(); logo.crossOrigin = "anonymous";
    const fim = () => c.toBlob(async (blob) => {
      const file = new File([blob], "mi-nivel-portugues.png", { type: "image/png" });
      track("TestNivel_imagen"); px("trackCustom", "TestNivelImagen", { nivel: nivel });
      try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text: "Mi nivel de portugués es " + nivel + ". ¿Y el tuyo? " + location.href }); return; } } catch (_) { return; }
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = file.name; a.click();
    }, "image/png");
    logo.onload = () => { g.drawImage(logo, W / 2 - 110, 150, 220, 220); fim(); };
    logo.onerror = fim; logo.src = "logo.webp";
  }

  document.addEventListener("keydown", (e) => {
    if (!$("s-quiz").classList.contains("on")) return;
    const n = "abcd".indexOf(e.key.toLowerCase());
    if (n >= 0) { const b = document.querySelectorAll(".opt")[n]; b && b.click(); }
    if (e.key === "Enter" && !$("next").disabled) avancar();
  });
})();
