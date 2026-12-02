/* ============ CONFIGURACIÓN: edita aquí tus datos ============ */
const CONFIG = {
  // Deja un enlace vacío ("") y no se mostrará.
  links: {
    github: "https://github.com/pueyoo0",
    linkedin: "https://www.linkedin.com/in/alex-carrascosa-pueyo-b160243b2",
    htb: "https://profile.hackthebox.com/profile/019cbf27-e3a1-71e9-b103-e435ea63c05f",
    credly: "https://www.credly.com/users/alex-carrascosa/badges/credly",
    email: "acarrascosapueyo@gmail.com"
  },
  // estado: "done" | "prog" | "next"
  roadmap: [
    { id: "ejpt",  name: "eJPT",  estado: "prog", es: "Base de pentesting (INE)",              en: "Pentesting foundations (INE)" },
    { id: "cpts",  name: "CPTS",  estado: "prog", es: "Pentesting completo y metodología (HTB)", en: "Full pentesting and methodology (HTB)" },
    { id: "crto",  name: "CRTO",  estado: "next", es: "Red team: Active Directory y C2",        en: "Red team: Active Directory and C2" },
    { id: "crtl",  name: "CRTL",  estado: "next", es: "Operaciones avanzadas y evasión",        en: "Advanced operations and evasion" },
    { id: "maldev",name: "MalDev",estado: "next", es: "Desarrollo de herramientas ofensivas",   en: "Offensive tooling development" }
  ],
  // use: lo que uso | learn: lo que estoy aprendiendo
  tools: [
    { cat: "Recon / Web",  use: ["Nmap", "Burp Suite", "SecLists"], learn: ["ffuf", "sqlmap"] },
    { cat: "Explotación",  use: ["Metasploit", "Kali / Exegol"],    learn: ["Impacket", "NetExec"] },
    { cat: "Active Directory", use: ["Windows Server", "GPO", "Kerberos (teoría)"], learn: ["BloodHound", "Mimikatz", "ADCS"] },
    { cat: "Programación", use: ["Python", "Bash", "PowerShell"],   learn: ["C", "C#", "Windows internals"] },
    { cat: "Infra / Blue", use: ["Docker", "Proxmox", "WireGuard", "nftables", "Zabbix"], learn: ["EDR", "Sigma / YARA"] }
  ],
  // pct: progreso 0-100 · file: ruta del certificado (carpeta certs/) o URL de verificación; vacío = no se muestra el enlace
  certs: [
    { name: "Aptis C1",  estado: "done", pct: 100, file: "certs/aptis-c1-redactado.pdf", es: "Inglés · nivel C1 (British Council)", en: "English · C1 level (British Council)" },
    { name: "NSE 2",     estado: "done", pct: 100, file: "certs/certificado-nse2.pdf", es: "Fortinet · Introduction to Next Generation Firewall", en: "Fortinet · Introduction to Next Generation Firewall" },
    { name: "AWS Cloud Architecting", estado: "done", pct: 100, file: "certs/aws-academy-cloud-architecting.pdf", es: "AWS Academy Graduate · 60 horas", en: "AWS Academy Graduate · 60 hours" },
    { name: "eJPT",      estado: "prog", pct: 60,  file: "", es: "Junior Penetration Tester (INE)", en: "Junior Penetration Tester (INE)" },
    { name: "CPTS",      estado: "prog", pct: 30,  file: "", es: "Penetration Testing Specialist (Hack The Box)", en: "Penetration Testing Specialist (Hack The Box)" }
  ],
  // Cuando tengas write-ups, añádelos aquí: { title:"Nombre de la máquina", platform:"Hack The Box", level:"Fácil", tags:["web","privesc"], link:"https://..." }
  writeups: [],
  projects: [
    { es: { t: "recon · reconocimiento pasivo", d: "Herramienta propia en Python que junta host, dig, whois, whatweb y crt.sh (y wafw00f o theHarvester si están instaladas) en un informe ordenado en JSON y texto. 100 % pasiva: no ataca el objetivo.", s: "Herramienta propia" },
      en: { t: "recon · passive reconnaissance", d: "My own Python tool that combines host, dig, whois, whatweb and crt.sh (plus wafw00f or theHarvester if installed) into a tidy JSON and text report. 100% passive: it does not attack the target.", s: "Own tool" }, link: "" },
    { es: { t: "Infraestructura segura para 150 usuarios", d: "Proyecto intermodular: 3 sedes unidas por WireGuard y OSPF, dominio con dos controladores, firewall con política drop, MariaDB con TLS, copias con restauración probada y monitorización con Zabbix.", s: "Terminado" },
      en: { t: "Secure infrastructure for 150 users", d: "Capstone project: 3 sites joined by WireGuard and OSPF, a two-controller domain, a drop-by-default firewall, MariaDB with TLS, tested restores and Zabbix monitoring.", s: "Finished" }, link: "" },
    { es: { t: "Pentest a Metasploitable 2", d: "Reconocimiento, explotación y post-explotación en un laboratorio aislado, con informe ejecutivo y análisis técnico.", s: "Informe" },
      en: { t: "Metasploitable 2 pentest", d: "Recon, exploitation and post-exploitation in an isolated lab, with an executive report and a technical analysis.", s: "Report" }, link: "" }
  ]
};

/* ============ TEXTOS (ES / EN) ============ */
const I18N = {
  es: { nav_ruta:"Ruta", side_p:"Proyectos", side_w:"Write-ups", side_soon:"Próximamente",
    nav_certs:"Certis", nav_arsenal:"Herramientas", nav_proyectos:"Proyectos", nav_writeups:"Write-ups", nav_contacto:"Contacto", skip:"saltar [esc]", boot_hint:"Desplaza la rueda para introducir la contraseña · Esc para saltar", boot_hint_touch:"Desliza hacia arriba para introducir la contraseña", acc_label:"Autenticación correcta", acc_sub:"root@pueyo-lab · sesión iniciada", fx_title:"Efectos visuales",
    cer_t:"Certificaciones", cer_s:"Lo que ya tengo y lo que estoy preparando.", view_cert:"Ver certificado ↗", wu_t:"Write-ups", wu_s:"Máquinas explicadas paso a paso: reconocimiento, acceso, escalada y lo que aprendí.", wu_soon:"Próximamente", wu_soon_t:"Mi primer write-up", wu_soon_d:"Aquí irán mis resoluciones de máquinas y laboratorios, con el método y los errores incluidos. Los iré publicando según avance en la ruta.", 
    eyebrow:"Estudiante de ASIR · camino al red team", h1a:"Pienso como un atacante,", h1b:"trabajo como un sysadmin.",
    lead:"Vengo de administrar sistemas y redes. Ahora aprendo a romperlos —siempre en laboratorios propios y plataformas autorizadas— para entender mejor cómo se defienden.",
    cta1:"Ver mi ruta", cta2:"Contactar",
    ruta_t:"La ruta", ruta_s:"De la base de pentesting al red team, y de ahí a la especialización en evasión y desarrollo de malware.",
    l_done:"Hecho", l_prog:"En curso", l_next:"Siguiente",
    ars_t:"Herramientas y habilidades", ars_s:"Lo que uso hoy (relleno) y lo que estoy aprendiendo (punteado).",
    mal_t:"Por qué el malware",
    mal_p1:"Me atrae porque obliga a entender el sistema operativo de verdad: procesos, memoria, la API de Windows y cómo piensa un EDR. Es la parte del red team donde más se aprende.",
    mal_p2:"Mi plan: base sólida de pentesting y Active Directory primero (CPTS, CRTO), y después evasión y desarrollo de herramientas ofensivas.",
    pro_t:"Proyectos", sob_t:"Sobre mí",
    sob_p1:"Estudio el CFGS de Administración de Sistemas Informáticos en Red (ASIR). He montado dominios, firewalls, VPN, monitorización y copias de seguridad, y eso me da la visión de quien tiene que defender.",
    f1_k:"Formación", f1_v:"CFGS ASIR (2.º curso)", f2_k:"Inglés", f2_v:"Aptis C1", f3_k:"Enfoque", f3_v:"Active Directory · red team · evasión", f4_k:"Práctica", f4_v:"Hack The Box y laboratorios propios",
    con_t:"Contacto", con_s:"Abierto a prácticas y a conversar sobre seguridad ofensiva.", con_none:"Pronto añadiré mis enlaces.",
    foot:"Todo lo que practico es en laboratorios propios o plataformas autorizadas.",
    st_done:"hecho", st_prog:"en curso", st_next:"siguiente", use:"uso", learn:"aprendiendo", go:"ver →" },
  en: { nav_ruta:"Path", side_p:"Projects", side_w:"Write-ups", side_soon:"Coming soon",
    nav_certs:"Certs", nav_arsenal:"Tools", nav_proyectos:"Projects", nav_writeups:"Write-ups", nav_contacto:"Contact", skip:"skip [esc]", boot_hint:"Scroll the wheel to enter the password · Esc to skip", boot_hint_touch:"Swipe up to enter the password", acc_label:"Authentication successful", acc_sub:"root@pueyo-lab · session opened", fx_title:"Visual effects",
    cer_t:"Certifications", cer_s:"What I already have and what I am preparing.", view_cert:"View certificate ↗", wu_t:"Write-ups", wu_s:"Machines and labs explained step by step: recon, foothold, escalation and what I learned.", wu_soon:"Coming soon", wu_soon_t:"My first write-up", wu_soon_d:"My machine and lab solutions will go here, with the method and the mistakes included. I will publish them as I move along the path.", 
    eyebrow:"ASIR student · heading to red team", h1a:"I think like an attacker,", h1b:"I work like a sysadmin.",
    lead:"I come from administering systems and networks. Now I learn to break them —always in my own labs and authorised platforms— to better understand how they are defended.",
    cta1:"See my path", cta2:"Get in touch",
    ruta_t:"The path", ruta_s:"From pentesting foundations to red team, and from there to specialising in evasion and malware development.",
    l_done:"Done", l_prog:"In progress", l_next:"Next",
    ars_t:"Tools and skills", ars_s:"What I use today (solid) and what I am learning (dashed).",
    mal_t:"Why malware",
    mal_p1:"It pulls me in because it forces you to really understand the operating system: processes, memory, the Windows API and how an EDR thinks. It is the part of red teaming where you learn the most.",
    mal_p2:"My plan: a solid base in pentesting and Active Directory first (CPTS, CRTO), then evasion and offensive tooling development.",
    pro_t:"Projects", sob_t:"About me",
    sob_p1:"I study the Higher Vocational Degree in Network Systems Administration (ASIR). I have built domains, firewalls, VPNs, monitoring and backups, which gives me the view of someone who has to defend.",
    f1_k:"Education", f1_v:"ASIR vocational degree (2nd year)", f2_k:"English", f2_v:"Aptis C1", f3_k:"Focus", f3_v:"Active Directory · red team · evasion", f4_k:"Practice", f4_v:"Hack The Box and my own labs",
    con_t:"Contact", con_s:"Open to internships and to talking about offensive security.", con_none:"I will add my links soon.",
    foot:"Everything I practise is in my own labs or authorised platforms.",
    st_done:"done", st_prog:"in progress", st_next:"next", use:"use", learn:"learning", go:"view →" }
};

/* ============ UTILIDADES ============ */
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
let lang = localStorage.getItem("lang") || (navigator.language || "es").slice(0, 2);
if (!I18N[lang]) lang = "es";
const $ = (s, r = document) => r.querySelector(s);
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ============ CONTENIDO ============ */
function render() {
  const T = I18N[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(n => { const v = T[n.dataset.i18n]; if (v !== undefined) n.textContent = v; });
  document.querySelectorAll(".lang button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  $("#fx-toggle").title = T.fx_title;

  const road = $("#road"); road.innerHTML = "";
  CONFIG.roadmap.forEach((r, i) => {
    const li = el("li", r.estado);
    li.innerHTML = `<span class="st">${String(i + 1).padStart(2, "0")} · ${T["st_" + r.estado]}</span><h3>${esc(r.name)}</h3><p>${esc(r[lang])}</p>`;
    road.appendChild(li);
  });

  const tools = $("#tools"); tools.innerHTML = "";
  CONFIG.tools.forEach(g => {
    const d = el("div", "tool", `<h3>${esc(g.cat)}</h3>`), tags = el("div", "tags");
    g.use.forEach(x => tags.appendChild(el("span", "tag", esc(x))));
    g.learn.forEach(x => tags.appendChild(el("span", "tag learn", esc(x))));
    d.appendChild(tags); tools.appendChild(d);
  });

  const cl = $("#certs-list"); cl.innerHTML = "";
  CONFIG.certs.forEach(c => {
    const card = el("article", "card " + c.estado, `<span class="st ${c.estado}">${T["st_" + c.estado]}</span><h3>${esc(c.name)}</h3><p>${esc(c[lang])}</p>
      <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${c.pct}"><i style="width:${c.pct}%"></i></div><span class="pct">${c.pct}%</span>`);
    if (c.file) { const a = el("a", "go", esc(T.view_cert)); a.href = c.file; a.target = "_blank"; a.rel = "noopener noreferrer"; card.appendChild(a); }
    cl.appendChild(card);
  });

  const wl = $("#wu-list"); wl.innerHTML = "";
  if (!CONFIG.writeups.length) wl.appendChild(el("article", "card", `<span class="st">${esc(T.wu_soon)}</span><h3>${esc(T.wu_soon_t)}</h3><p>${esc(T.wu_soon_d)}</p>`));
  CONFIG.writeups.forEach(w => {
    const c = el("article", "card", `<span class="st">${esc(w.platform || "")}${w.level ? " · " + esc(w.level) : ""}</span><h3>${esc(w.title)}</h3><p>${(w.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join(" ")}</p>`);
    if (w.link) { const a = el("a", "go", T.go); a.href = w.link; a.target = "_blank"; a.rel = "noopener noreferrer"; c.appendChild(a); }
    wl.appendChild(c);
  });

  const sp = $("#side-projects"); sp.innerHTML = "";
  CONFIG.projects.forEach(p => { const li = el("li"), a = el("a", "", esc(p[lang].t)); a.href = "#proyectos"; li.appendChild(a); sp.appendChild(li); });
  const sw = $("#side-wu"); sw.innerHTML = "";
  if (!CONFIG.writeups.length) sw.appendChild(el("li", "empty", esc(T.side_soon)));
  CONFIG.writeups.forEach(w => { const li = el("li"), a = el("a", "", esc(w.title)); a.href = w.link || "#writeups"; if (w.link) { a.target = "_blank"; a.rel = "noopener noreferrer"; } li.appendChild(a); sw.appendChild(li); });

  const pr = $("#projects"); pr.innerHTML = "";
  CONFIG.projects.forEach(p => {
    const x = p[lang], c = el("article", "card", `<span class="st">${esc(x.s)}</span><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p>`);
    if (p.link) { const a = el("a", "go", `<span>${T.go}</span>`); a.href = p.link; c.appendChild(a); }
    pr.appendChild(c);
  });

  const lk = $("#links"); lk.innerHTML = "";
  const L = CONFIG.links, items = [["GitHub", L.github], ["LinkedIn", L.linkedin], ["Hack The Box", L.htb], ["Credly", L.credly], [L.email, L.email && "mailto:" + L.email]].filter(i => i[1]);
  items.forEach(([n, u]) => { const a = el("a", "", esc(n)); a.href = u; if (!u.startsWith("mailto")) { a.target = "_blank"; a.rel = "noopener noreferrer"; } lk.appendChild(a); });
  if (!items.length) lk.appendChild(el("span", "empty", esc(T.con_none)));
  $("#year").textContent = new Date().getFullYear();
}

/* terminal del hero (prompt de consola) */
let termTimer;
function typeTerm(instant) {
  const out = $("#term-out"), es = lang === "es"; clearTimeout(termTimer);
  const lines = [["p", "whoami"], ["", "pueyo"], ["p", es ? "cat objetivo.txt" : "cat goal.txt"], ["", "red team operator"], ["p", es ? "ls ruta/" : "ls path/"], ["", "eJPT  CPTS  CRTO  CRTL  MalDev"], ["p", ""]];
  out.innerHTML = ""; let i = 0;
  const step = () => {
    if (i >= lines.length) return;
    const [c, t] = lines[i++];
    out.innerHTML += (c === "p" ? `<span class="u">pueyo@pueyo-lab</span>:<span class="p">~</span>$ ${esc(t)}${t ? "" : '<span class="cur">█</span>'}` : esc(t)) + "\n";
    termTimer = setTimeout(step, instant ? 0 : 380);
  };
  step();
}

/* ============ LLUVIA DE LETRAS (canvas ligero) ============ */
const RAIN_CH = "0123456789abcdef{}[]<>/\\|$#%&*=+-_:;.~".split("");
const RED = "255,45,70", GREEN = "77,255,166";
function startRain(canvas, o = {}) {
  const ctx = canvas.getContext("2d");
  const FS = o.size || 16, CW = Math.round(FS * .62), MS = 1000 / (o.fps || 30);
  const st = { speed: o.speed || 1, alpha: o.alpha || .09, head: o.head ?? .85, mix: o.mix || 0 };
  let W = 0, H = 0, rows = 0, drops = [], lastc = [], raf = 0, last = 0, run = true, prevTs = 0; const hist = [];
  const resize = () => {
    W = canvas.width = canvas.clientWidth; H = canvas.height = canvas.clientHeight; rows = Math.ceil(H / FS);
    drops = Array.from({ length: rows }, () => Math.random() * (W / CW) * .9); lastc = [];
    ctx.fillStyle = "#050507"; ctx.fillRect(0, 0, W, H);
  };
  const step = () => {
    ctx.fillStyle = `rgba(5,5,7,${st.alpha})`; ctx.fillRect(0, 0, W, H);
    ctx.font = FS + "px JetBrains Mono, monospace";
    for (let i = 0; i < rows; i++) {
      const cell = Math.floor(drops[i]), x = cell * CW;
      if (cell > 0 && cell !== lastc[i]) {
        ctx.fillStyle = Math.random() > .94 ? `rgba(255,255,255,${st.head * .8})` : `rgba(${Math.random() < st.mix ? GREEN : (o.color || RED)},${st.head})`;
        ctx.fillText(RAIN_CH[Math.floor(Math.random() * RAIN_CH.length)], x, i * FS + FS);
      }
      lastc[i] = cell;
      drops[i] += st.speed * (.18 + (i % 7) / 22);
      if (x > W && Math.random() > .975) drops[i] = Math.random() * -20;
    }
  };
  const stop = () => { run = false; cancelAnimationFrame(raf); removeEventListener("resize", resize); };
  const frame = ts => {
    if (!run) return; raf = requestAnimationFrame(frame);
    if (document.hidden) { prevTs = 0; return; }
    if (prevTs) { const d = ts - prevTs; if (d < 300) { hist.push(d); if (hist.length > 90) hist.shift(); } } prevTs = ts;
    /* regulador: si el equipo no puede con ello (menos de ~20 fps sostenidos), se apaga solo */
    if (o.onSlow && hist.length >= 90 && hist.reduce((a, b) => a + b, 0) / hist.length > 50) { stop(); o.onSlow(); return; }
    if (ts - last < MS) return; last = ts; step();
  };
  resize(); addEventListener("resize", resize);
  drops = drops.map(() => Math.random() * (W / CW) * .9);
  for (let k = 0; k < 90; k++) step();
  raf = requestAnimationFrame(frame);
  return { set: (k, v) => { st[k] = v; }, stop };
}

/* fondo de la web (se puede apagar con el botón FX) */
let bg = null, fxOn = localStorage.getItem("fx") !== "0";
function startFx() {
  const cv = $("#bg-rain");
  if (!fxOn || REDUCED || bg) return;
  cv.classList.remove("off");
  bg = startRain(cv, { speed: 1.1, alpha: .07, size: 18, fps: 24, head: .8, onSlow: () => { bg = null; setFx(false); } });
}
function stopFx() { if (bg) { bg.stop(); bg = null; } $("#bg-rain").classList.add("off"); }
function setFx(on) {
  fxOn = on; localStorage.setItem("fx", on ? "1" : "0");
  $("#fx-toggle").setAttribute("aria-pressed", String(on));
  on ? startFx() : stopFx();
}

/* ============ INTRO: login de root que se deshace en píxeles ============ */
function runIntro() {
  const b = $("#boot");
  if (!b || sessionStorage.getItem("booted") || /[?&]skip\b/.test(location.search) || REDUCED) { if (b) b.remove(); enterSite(); return; }

  const T = I18N[lang], coarse = matchMedia("(pointer: coarse)").matches;
  const N = 12;                                   /* vueltas de rueda que completan la contraseña */
  const PANEL = "#0f131a", EDGE = "#2a3446", TXT = "#e6edf3", ACCC = "#4dffa6";
  const FALL = ["#1d2635", "#3b4860", "#e6edf3", "#4dffa6"];   /* panel, borde, texto, verde */
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const term = $("#boot-term"), fx = $("#boot-fx"), beam = $("#boot-beam"), access = $("#boot-access"), hint = $("#boot-hint");
  $("#boot-hint-text").textContent = coarse ? T.boot_hint_touch : T.boot_hint;
  document.body.style.overflow = "hidden";
  const under = [...document.querySelectorAll(".nav, #side, main, footer")]; under.forEach(n => { n.inert = true; });
  const rn = startRain($("#boot-rain"), { speed: 1.5, alpha: .12, size: 18, fps: 30, head: .62, mix: 0 });

  /* ---- terminal dibujada en un canvas y partida en bloques ---- */
  const W = Math.min(760, innerWidth - 32), H = W < 520 ? 176 : 196, FPX = W < 520 ? 15 : 18, LH = W < 520 ? 28 : 32;
  term.width = Math.round(W * dpr); term.height = Math.round(H * dpr); term.style.width = W + "px"; term.style.height = H + "px";
  const tctx = term.getContext("2d"), off = document.createElement("canvas"); off.width = term.width; off.height = term.height;
  const octx = off.getContext("2d");
  const BS = Math.round(8 * dpr), S0 = BS / dpr, cols = Math.ceil(term.width / BS), rows = Math.ceil(term.height / BS), total = cols * rows;
  const FONT = `${FPX * dpr}px "Ubuntu Mono", ui-monospace, Menlo, monospace`;

  /* orden en que se desprenden los bloques: desde los bordes hacia dentro y el texto, el último */
  const order = Array.from({ length: total }, (_, i) => i);
  const key = new Float32Array(total);
  for (let k = 0; k < total; k++) {
    const bx = k % cols, by = (k / cols) | 0, ex = (bx + .5) / cols, ey = (by + .5) / rows;
    const edge = 1 - Math.min(1, Math.min(ex, 1 - ex, ey, 1 - ey) * 5);
    const px = (bx + .5) * S0, py = (by + .5) * S0, inText = px > 14 && px < 400 && py > 18 && py < 44 + LH + 18;
    key[k] = Math.random() - edge * .55 + (inText ? 1.2 : 0);
  }
  order.sort((a, c) => key[a] - key[c]);

  let n = 0, motd = false, curOn = true, popT = -1e9, popUntil = 0, phase = "type", cursor = 0;
  const drawOff = (now = performance.now()) => {
    octx.clearRect(0, 0, off.width, off.height);
    octx.fillStyle = PANEL; octx.fillRect(0, 0, off.width, off.height);
    const g = octx.createLinearGradient(0, 0, 0, off.height); g.addColorStop(0, "rgba(255,255,255,.05)"); g.addColorStop(1, "rgba(255,255,255,0)");
    octx.fillStyle = g; octx.fillRect(0, 0, off.width, off.height);
    octx.strokeStyle = EDGE; octx.lineWidth = dpr; octx.strokeRect(dpr / 2, dpr / 2, off.width - dpr, off.height - dpr);
    octx.font = FONT; octx.textBaseline = "alphabetic"; octx.fillStyle = TXT;
    const x = 28 * dpr, y1 = 44 * dpr, y2 = y1 + LH * dpr;
    octx.fillText("pueyo-lab login: root", x, y1);
    const pw = "Password: "; octx.fillText(pw, x, y2);
    let px = x + octx.measureText(pw).width; octx.fillStyle = ACCC;
    for (let i = 0; i < n; i++) {
      const age = i === n - 1 ? now - popT : 1e9, sc = age < 120 ? age / 120 * 1.3 : age < 240 ? 1.3 - (age - 120) / 120 * .3 : 1;
      octx.beginPath(); octx.arc(px + 5.5 * dpr, y2 - 5.5 * dpr, 4.4 * dpr * Math.max(0, sc), 0, 6.2832); octx.fill(); px += 14 * dpr;
    }
    if (!motd) { if (curOn) { octx.fillStyle = TXT; octx.fillRect(px + 1 * dpr, y2 - 15 * dpr, 9 * dpr, 18 * dpr); } return; }
    const d = new Date(), f = d.toLocaleString("en-GB", { weekday: "short", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).replace(",", "");
    const y3 = y2 + LH * 1.7 * dpr, y4 = y3 + LH * dpr; octx.fillStyle = TXT; octx.fillText(`Last login: ${f} ${d.getFullYear()} from 10.0.0.1`, x, y3);
    octx.font = "bold " + FONT; octx.fillStyle = "#8ae234"; const u = "root@pueyo-lab"; octx.fillText(u, x, y4);
    let ux = x + octx.measureText(u).width; octx.fillStyle = TXT; octx.fillText(":", ux, y4); ux += octx.measureText(":").width;
    octx.fillStyle = "#729fcf"; octx.fillText("~", ux, y4); ux += octx.measureText("~").width;
    octx.fillStyle = TXT; octx.fillText("# ", ux, y4); ux += octx.measureText("# ").width; octx.fillRect(ux, y4 - 15 * dpr, 9 * dpr, 18 * dpr);
  };
  const gone = new Int32Array(total); let ng = 0;
  const compose = () => {
    tctx.globalCompositeOperation = "source-over"; tctx.clearRect(0, 0, term.width, term.height); tctx.drawImage(off, 0, 0);
    if (!ng) return;
    tctx.globalCompositeOperation = "destination-out"; tctx.beginPath();
    for (let i = 0; i < ng; i++) { const k = gone[i]; tctx.rect((k % cols) * BS, ((k / cols) | 0) * BS, BS, BS); }
    tctx.fill(); tctx.globalCompositeOperation = "source-over";
  };

  /* ---- píxeles que caen: un solo canvas, 4 colores, física con paso variable ---- */
  const fctx = fx.getContext("2d");
  const sizeFx = () => { fx.width = Math.round(innerWidth * dpr); fx.height = Math.round(innerHeight * dpr); fctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  sizeFx(); addEventListener("resize", sizeFx);
  const PX = new Float32Array(total), PY = new Float32Array(total), VX = new Float32Array(total), VY = new Float32Array(total), PC = new Uint8Array(total);
  let np = 0, sched = [], rp = 0, img = null, raf = 0, running = false, lastNow = 0;
  const snapshot = () => { img = octx.getImageData(0, 0, off.width, off.height).data; };
  const classify = (r, g, bl) => { const l = (r * 299 + g * 587 + bl * 114) / 1000; return (g > 150 && g > r + 40) ? 3 : l > 150 ? 2 : l > 38 ? 1 : 0; };
  const schedule = (count, base, delayOf) => {
    for (let j = 0; j < count && cursor < total; j++, cursor++) {
      const k = order[cursor], bx = k % cols, by = (k / cols) | 0;
      const cx = Math.min(off.width - 1, bx * BS + (BS >> 1)), cy = Math.min(off.height - 1, by * BS + (BS >> 1)), o4 = (cy * off.width + cx) * 4;
      sched.push({ k, t: base + delayOf(bx, by), c: classify(img[o4], img[o4 + 1], img[o4 + 2]) });
    }
    const tail = sched.splice(rp); tail.sort((a, c) => a.t - c.t); for (const s of tail) sched.push(s);
  };
  const loop = now => {
    const dt = Math.min(2.5, (now - lastNow) / 16.667); lastNow = now;
    const r = term.getBoundingClientRect(); let dirty = false;
    while (rp < sched.length && sched[rp].t <= now) {
      const s = sched[rp++], i = np++, bx = s.k % cols, by = (s.k / cols) | 0, hop = Math.random() < .45;
      PX[i] = r.left + bx * S0; PY[i] = r.top + by * S0; VX[i] = (Math.random() - .5) * 1.5; VY[i] = hop ? -(.6 + Math.random() * 2.6) : Math.random() * .6;
      PC[i] = Math.random() < .09 ? 3 : s.c; gone[ng++] = s.k; dirty = true;
    }
    if (now < popUntil) { drawOff(now); dirty = true; }
    if (dirty) compose();
    fctx.clearRect(0, 0, innerWidth, innerHeight);
    const paths = [new Path2D(), new Path2D(), new Path2D(), new Path2D()], S = S0 - 1, floor = innerHeight + 12;
    for (let i = np - 1; i >= 0; i--) {
      VY[i] += .5 * dt; VX[i] += .012 * dt; PX[i] += VX[i] * dt; PY[i] += VY[i] * dt;
      if (PY[i] > floor) { np--; if (i !== np) { PX[i] = PX[np]; PY[i] = PY[np]; VX[i] = VX[np]; VY[i] = VY[np]; PC[i] = PC[np]; } continue; }
      paths[PC[i]].rect(PX[i], PY[i], S, S);
    }
    for (let c = 0; c < 4; c++) { fctx.fillStyle = FALL[c]; fctx.fill(paths[c]); }
    if (rp < sched.length || np > 0 || now < popUntil) raf = requestAnimationFrame(loop); else running = false;
  };
  const wake = () => { if (!running) { running = true; lastNow = performance.now(); raf = requestAnimationFrame(loop); } };

  /* ---- progreso: brillo de borde y lluvia que pasa de rojo a verde ---- */
  const glow = p => {
    term.style.boxShadow = `0 0 0 1px rgba(${RED},${((1 - p) * .3).toFixed(2)}), 0 0 0 1px rgba(${GREEN},${(p * .55).toFixed(2)}), 0 0 ${Math.round(18 + 62 * p)}px rgba(${RED},${((1 - p) * .16).toFixed(2)}), 0 0 ${Math.round(18 + 62 * p)}px rgba(${GREEN},${(p * .42).toFixed(2)})`;
  };

  /* ---- texto ACCESS GRANTED con efecto de descifrado ---- */
  const scramble = (node, text, dur) => {
    const pool = "!<>-_/[]{}=+*^?#0123456789", t0 = performance.now();
    const f = now => {
      const t = clamp((now - t0) / dur, 0, 1); let s = "";
      for (let i = 0; i < text.length; i++) s += (text[i] === " " || t * text.length > i + Math.random() * 3) ? text[i] : pool[(Math.random() * pool.length) | 0];
      node.textContent = t < 1 ? s : text; if (t < 1) requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  };

  /* ---- fases ---- */
  const timers = []; const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const ac = new AbortController();
  const finish = () => {
    if (phase === "done") return; phase = "done"; sessionStorage.setItem("booted", "1");
    timers.forEach(clearTimeout); ac.abort(); document.body.style.overflow = ""; under.forEach(n => { n.inert = false; });
    b.classList.add("hide"); enterSite();
    setTimeout(() => { cancelAnimationFrame(raf); rn.stop(); removeEventListener("resize", sizeFx); clearInterval(blink); b.remove(); }, 900);
  };
  const grant = () => {
    phase = "grant"; hint.classList.add("off"); motd = true; drawOff(); compose();
    rn.set("mix", 1); rn.set("speed", 3.2); glow(1);
    later(() => {                                     /* el haz recorre la terminal y esta se deshace a su paso */
      const t0 = performance.now(); snapshot();
      beam.classList.add("go"); beam.style.transform = `translateX(${W}px)`;
      schedule(total - cursor, t0, bx => (bx / cols) * 720 + Math.random() * 150); wake();
    }, 600);
    later(() => { beam.style.opacity = 0; term.style.transition = "box-shadow .6s ease"; term.style.boxShadow = "none"; access.classList.add("show"); scramble($("#acc-label"), T.acc_label.toUpperCase(), 500); scramble($("#acc-main"), "ACCESS GRANTED", 800); scramble($("#acc-sub"), T.acc_sub, 900); }, 1350);
    later(finish, 3500);
  };
  const push = d => {
    if (phase !== "type") return;
    const prev = n; n = clamp(n + d, 0, N); if (n === prev) return;
    const p = n / N, now = performance.now();
    rn.set("speed", 1.5 + 1.8 * p); rn.set("mix", p); glow(p);
    if (d > 0) { popT = now; popUntil = now + 260; }
    drawOff(now);
    if (d > 0) { snapshot(); schedule(Math.round(total * .052 * d), now, () => Math.random() * 140); }
    compose(); wake();
    if (n === N) grant();
  };

  /* ---- entradas: rueda, deslizar, teclado ---- */
  let acc = 0, ty = null; const opt = { passive: false, signal: ac.signal }, pas = { passive: true, signal: ac.signal };
  addEventListener("wheel", e => { if (phase !== "type") return; e.preventDefault(); acc += e.deltaY * (e.deltaMode === 1 ? 33 : 1); const k = Math.trunc(acc / 100); if (k) { acc -= k * 100; push(k); } }, opt);
  addEventListener("touchstart", e => { ty = e.touches[0].clientY; }, pas);
  addEventListener("touchmove", e => { if (ty === null || phase !== "type") return; const y = e.touches[0].clientY, d = ty - y; if (Math.abs(d) > 24) { push(d > 0 ? 1 : -1); ty = y; } }, pas);
  addEventListener("keydown", e => { if (e.key === "Escape") finish(); else if (e.target && e.target.id === "boot-skip") return; else if (["ArrowDown", " ", "Enter", "PageDown"].includes(e.key)) { e.preventDefault(); push(1); } else if (e.key === "ArrowUp") push(-1); }, { signal: ac.signal });
  $("#boot-skip").addEventListener("click", finish, { signal: ac.signal });

  /* ---- arranque ---- */
  const blink = setInterval(() => { if (phase === "type") { curOn = !curOn; drawOff(); compose(); } }, 530);
  glow(0); drawOff(); compose();
  if (document.fonts && document.fonts.load) document.fonts.load(FONT).then(() => { if (phase === "type") { drawOff(); compose(); } }).catch(() => {});
}

/* ============ WEB: entrada, revelado al hacer scroll, botones ============ */
function enterSite() {
  document.body.classList.add("ready");
  typeTerm();
  startFx();
}
function initReveal() {
  const secs = document.querySelectorAll("main section:not(.hero)");
  if (REDUCED || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: .05 });
  secs.forEach(s => { s.classList.add("reveal"); io.observe(s); });
}

document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("lang", lang); render(); typeTerm(true); }));
$("#fx-toggle").addEventListener("click", () => setFx(!fxOn));
$("#fx-toggle").setAttribute("aria-pressed", String(fxOn));

render();
initReveal();
runIntro();
