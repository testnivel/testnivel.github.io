(function () {
  const WHATS = "5513988080943";
  const NIVEIS = ["A1", "A2", "B1", "B2", "C1"];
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
  const porNivel = {};
  NIVEIS.forEach((n) => (porNivel[n] = []));
  window.ITENS.forEach((it, k) => porNivel[it[0]].push(k));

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
  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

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

  function render() {
    const k = itemAtual();
    const [lv, sec, ref, ctx, q, opts] = window.ITENS[k];
    const total = porNivel[lv].length;
    $("count").textContent = `Nivel ${lv} · pregunta ${pos + 1} de ${total}`;
    $("lvl").textContent = SEC[sec];
    $("bar").style.width = ((nv * total + pos) / (NIVEIS.length * total)) * 100 + "%";

    const src = $("src"); src.innerHTML = "";
    if (sec === "L") {
      const t = window.TEXTOS[ref];
      src.innerHTML = `<div class="doc"><div class="tp">Lee · ${esc(t.tipo)}</div>${t.texto.split(/\n\n/).map((par) => `<p lang="pt-BR">${esc(par).replace(/\n/g, "<br>")}</p>`).join("")}</div>`;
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
    document.querySelectorAll(".opt").forEach((o) => { o.classList.remove("sel"); o.setAttribute("aria-checked", "false"); });
    if (b) { b.classList.add("sel"); b.setAttribute("aria-checked", "true"); }
    $("next").disabled = false;
  }

  function acertosNivel(n) { return porNivel[n].filter((k) => resp[k] === 0).length; }

  function avancar() {
    if (resp[itemAtual()] === undefined) return;
    if (window.speechSynthesis) speechSynthesis.cancel();
    const lv = NIVEIS[nv];
    if (pos + 1 < porNivel[lv].length) { pos++; render(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    feitos.push(lv);
    const ac = acertosNivel(lv);
    track("TestNivel_fim_" + lv + "_" + ac);
    if (ac >= PASSA && nv + 1 < NIVEIS.length) {
      $("up-h").textContent = `¡Nivel ${lv} superado!`;
      $("up-p").textContent = `Acertaste ${ac} de ${porNivel[lv].length}. Ahora vienen las preguntas del nivel ${NIVEIS[nv + 1]}: textos y audios un poco más difíciles.`;
      show("s-up");
      return;
    }
    resultado();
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
      return `<div class="sc"><b>${pct}%</b><span>${SEC[s]}</span></div>`;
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
          const fonte = sec === "L" ? `<div class="tr" lang="pt-BR">${esc(window.TEXTOS[ref].texto).replace(/\n/g, "<br>")}</div>`
            : sec === "E" ? `<div class="tr" lang="pt-BR">🎧 ${window.AUDIOS[ref].falas.map((f) => esc(f[1])).join(" — ")}</div>` : "";
          const dada = resp[k] === -1 ? `<span class="bad">No lo sabías</span>` : `<span class="bad">Tu respuesta: ${esc(opts[resp[k]])}</span>`;
          return `<div class="err"><div class="q2">${lv} · ${q}</div><div class="a">${dada} · <span class="good">Correcta: ${esc(opts[0])}</span></div><div class="x">${exp}</div>${fonte}</div>`;
        }).join("")
      : "<h3>¡Ningún error!</h3>";

    show("s-res");
    const st = $("stamp"); st.classList.remove("pop"); void st.offsetWidth; st.classList.add("pop");
    track("TestNivel_resultado_" + nivel);
  }

  function reiniciar() { nv = 0; pos = 0; resp = {}; ordem = {}; tocadas = {}; feitos = []; render(); show("s-quiz"); }

  $("go").onclick = () => { reiniciar(); track("TestNivel_inicio"); };
  $("again").onclick = reiniciar;
  $("next").onclick = avancar;
  $("idk").onclick = () => { escolher(-1, null); avancar(); };
  $("up-go").onclick = () => { nv++; pos = 0; render(); show("s-quiz"); };
  $("share").onclick = async () => {
    const d = { title: "Test de nivel de portugués", text: "Hice este test de portugués para hispanohablantes. ¿Cuál es tu nivel?", url: location.href };
    try { if (navigator.share) await navigator.share(d); else { await navigator.clipboard.writeText(location.href); $("share").textContent = "¡Enlace copiado!"; } } catch (_) {}
  };
  document.addEventListener("keydown", (e) => {
    if (!$("s-quiz").classList.contains("on")) return;
    const n = "abcd".indexOf(e.key.toLowerCase());
    if (n >= 0) { const b = document.querySelectorAll(".opt")[n]; b && b.click(); }
    if (e.key === "Enter" && !$("next").disabled) avancar();
  });
})();
