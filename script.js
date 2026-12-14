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
    { id: "cpts",  name: "CPTS",  estado: "next", es: "Pentesting completo y metodología (HTB)", en: "Full pentesting and methodology (HTB)" },
    { id: "cwpe",  name: "CWPE",  estado: "next", es: "Wi-Fi · mi especialidad",                    en: "Wi-Fi · my specialty" },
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
  // pct: progreso 0-100 · img: imagen del certificado (carpeta certs/img/), solo para verlo en pantalla; vacío = no se muestra el botón
  certs: [
    { name: "Aptis C1",  estado: "done", pct: 100, img: "certs/img/aptis-c1.jpg", es: "Inglés · nivel C1 (British Council)", en: "English · C1 level (British Council)" },
    { name: "NSE 2",     estado: "done", pct: 100, img: "certs/img/nse2.jpg", es: "Fortinet · Introduction to Next Generation Firewall", en: "Fortinet · Introduction to Next Generation Firewall" },
    { name: "AWS Cloud Architecting", estado: "done", pct: 100, img: "certs/img/aws-cloud-architecting.jpg", es: "AWS Academy Graduate · 60 horas", en: "AWS Academy Graduate · 60 hours" },
    { name: "eJPT",      estado: "prog", pct: 90,  img: "", es: "Junior Penetration Tester (INE)", en: "Junior Penetration Tester (INE)" },
    { name: "CPTS",      estado: "next", pct: 30,  img: "", es: "Penetration Testing Specialist (Hack The Box)", en: "Penetration Testing Specialist (Hack The Box)" }
  ],
  // Cuando tengas write-ups, añádelos aquí: { title:"Nombre de la máquina", platform:"Hack The Box", level:"Fácil", tags:["web","privesc"], link:"https://..." }
  writeups: [
    { title: "Blue · EternalBlue (MS17-010)", platform: "TryHackMe", level: "Fácil", tags: ["Windows", "SMB", "Metasploit", "MS17-010"], link: "writeups/thm-blue.html" },
    { title: "Mini NorteLog · Kubernetes con k3d", platform: "Proyecto propio", level: "Terminado", tags: ["Kubernetes", "k3d", "Traefik", "CI"], link: "writeups/k8s-mini-nortelog.html" },
    { title: "El WiFi trampa · portal cautivo", platform: "Reto de concienciación", level: "Implementado", tags: ["Redes", "DHCP", "DNS", "Hotspot"], link: "writeups/wifi-trampa.html" }
  ],
  projects: [
    { es: { t: "recon · reconocimiento pasivo", d: "Herramienta propia en Python que junta host, dig, whois, whatweb y crt.sh (y wafw00f o theHarvester si están instaladas) en un informe ordenado en JSON y texto. 100 % pasiva: no ataca el objetivo.", s: "Herramienta propia" },
      en: { t: "recon · passive reconnaissance", d: "My own Python tool that combines host, dig, whois, whatweb and crt.sh (plus wafw00f or theHarvester if installed) into a tidy JSON and text report. 100% passive: it does not attack the target.", s: "Own tool" }, link: "" },
    { es: { t: "mini-nortelog-k8s · Kubernetes con k3d", d: "Clúster local con k3d (1 server y 2 agents) que despliega web, seguimiento de envíos, PostgreSQL con datos persistentes y Adminer detrás de Traefik. Todo como código, con Makefile, siete pruebas documentadas y CI en GitHub Actions.", s: "Terminado" },
      en: { t: "mini-nortelog-k8s · Kubernetes with k3d", d: "Local k3d cluster (1 server, 2 agents) running a web site, shipment tracking, PostgreSQL with persistent data and Adminer behind Traefik. Everything as code, with a Makefile, seven documented tests and CI on GitHub Actions.", s: "Finished" }, link: "https://github.com/pueyoo0/mini-nortelog-k8s" }
  ]
};

/* ============ TEXTOS (ES / EN) ============ */
const I18N = {
  es: { nav_ruta:"Ruta", side_p:"Proyectos", side_w:"Write-ups", side_soon:"Próximamente",
    nav_certs:"Certis", nav_arsenal:"Herramientas", nav_proyectos:"Proyectos", nav_writeups:"Write-ups", nav_contacto:"Contacto", skip:"saltar [esc]", boot_hint:"Escribe cualquier contraseña y pulsa Enter · Esc para saltar", acc_label:"Autenticación correcta", acc_sub:"root@pueyoo0 · sesión iniciada", fx_title:"Efectos visuales",
    cer_t:"Certificaciones", cer_s:"Lo que ya tengo y lo que estoy preparando.", view_cert:"Ver certificado", cv_t:"CV", cv_s:"Mi currículum, listo para consultar.", cv_soon:"Próximamente", cv_soon_d:"Estoy preparando mi CV. En cuanto esté, lo podrás ver aquí.", close:"Cerrar", nav_cv:"CV", wu_t:"Write-ups", wu_s:"Máquinas explicadas paso a paso: reconocimiento, acceso, escalada y lo que aprendí.", wu_soon:"Próximamente", wu_soon_t:"Mi primer write-up", wu_soon_d:"Aquí irán mis resoluciones de máquinas y laboratorios, con el método y los errores incluidos. Los iré publicando según avance en la ruta.", 
    eyebrow:"Estudiante de ASIR · camino al red team", h1a:"Pienso como un atacante,", h1b:"trabajo como un sysadmin.",
    lead:"Vengo de administrar sistemas y redes. Ahora aprendo a romperlos —siempre en laboratorios propios y plataformas autorizadas— para entender mejor cómo se defienden.",
    cta1:"Ver mi ruta", cta2:"Contactar",
    ruta_t:"La ruta", ruta_s:"De la base de pentesting al red team, con especialización en Wi-Fi.",
    l_done:"Hecho", l_prog:"En curso", l_next:"Siguiente",
    ars_t:"Herramientas y habilidades", ars_s:"Lo que uso hoy (relleno) y lo que estoy aprendiendo (punteado).",
    mal_t:"Por qué el malware",
    mal_p1:"Me atrae porque obliga a entender el sistema operativo de verdad: procesos, memoria, la API de Windows y cómo piensa un EDR. Es la parte del red team donde más se aprende.",
    mal_p2:"Mi plan: base sólida de pentesting y Active Directory primero (CPTS, CWPE, CRTO), y después evasión y desarrollo de herramientas ofensivas.",
    pro_t:"Proyectos", sob_t:"Sobre mí",
    sob_p1:"Estudio el CFGS de Administración de Sistemas Informáticos en Red (ASIR). He montado dominios, firewalls, VPN, monitorización y copias de seguridad, y eso me da la visión de quien tiene que defender.",
    f1_k:"Formación", f1_v:"CFGS ASIR (2.º curso)", f2_k:"Inglés", f2_v:"Aptis C1", f3_k:"Enfoque", f3_v:"Active Directory · red team · Wi-Fi", f4_k:"Práctica", f4_v:"Hack The Box y laboratorios propios",
    con_t:"Contacto", con_s:"Abierto a prácticas y a conversar sobre seguridad ofensiva.", con_none:"Pronto añadiré mis enlaces.",
    foot:"Todo lo que practico es en laboratorios propios o plataformas autorizadas.",
    st_done:"hecho", st_prog:"en curso", st_next:"siguiente", use:"uso", learn:"aprendiendo", go:"ver →" },
  en: { nav_ruta:"Path", side_p:"Projects", side_w:"Write-ups", side_soon:"Coming soon",
    nav_certs:"Certs", nav_arsenal:"Tools", nav_proyectos:"Projects", nav_writeups:"Write-ups", nav_contacto:"Contact", skip:"skip [esc]", boot_hint:"Type any password and press Enter · Esc to skip", acc_label:"Authentication successful", acc_sub:"root@pueyoo0 · session opened", fx_title:"Visual effects",
    cer_t:"Certifications", cer_s:"What I already have and what I am preparing.", view_cert:"View certificate", cv_t:"CV", cv_s:"My résumé, ready to read.", cv_soon:"Coming soon", cv_soon_d:"I am preparing my CV. As soon as it is ready, you will be able to see it here.", close:"Close", nav_cv:"CV", wu_t:"Write-ups", wu_s:"Machines and labs explained step by step: recon, foothold, escalation and what I learned.", wu_soon:"Coming soon", wu_soon_t:"My first write-up", wu_soon_d:"My machine and lab solutions will go here, with the method and the mistakes included. I will publish them as I move along the path.", 
    eyebrow:"ASIR student · heading to red team", h1a:"I think like an attacker,", h1b:"I work like a sysadmin.",
    lead:"I come from administering systems and networks. Now I learn to break them —always in my own labs and authorised platforms— to better understand how they are defended.",
    cta1:"See my path", cta2:"Get in touch",
    ruta_t:"The path", ruta_s:"From pentesting foundations to red team, with a Wi-Fi specialisation.",
    l_done:"Done", l_prog:"In progress", l_next:"Next",
    ars_t:"Tools and skills", ars_s:"What I use today (solid) and what I am learning (dashed).",
    mal_t:"Why malware",
    mal_p1:"It pulls me in because it forces you to really understand the operating system: processes, memory, the Windows API and how an EDR thinks. It is the part of red teaming where you learn the most.",
    mal_p2:"My plan: a solid base in pentesting and Active Directory first (CPTS, CWPE, CRTO), then evasion and offensive tooling development.",
    pro_t:"Projects", sob_t:"About me",
    sob_p1:"I study the Higher Vocational Degree in Network Systems Administration (ASIR). I have built domains, firewalls, VPNs, monitoring and backups, which gives me the view of someone who has to defend.",
    f1_k:"Education", f1_v:"ASIR vocational degree (2nd year)", f2_k:"English", f2_v:"Aptis C1", f3_k:"Focus", f3_v:"Active Directory · red team · Wi-Fi", f4_k:"Practice", f4_v:"Hack The Box and my own labs",
    con_t:"Contact", con_s:"Open to internships and to talking about offensive security.", con_none:"I will add my links soon.",
    foot:"Everything I practise is in my own labs or authorised platforms.",
    st_done:"done", st_prog:"in progress", st_next:"next", use:"use", learn:"learning", go:"view →" }
};

/* ============ UTILIDADES ============ */
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mkStore = n => { let st = null; try { st = window[n]; } catch (e) {} return { get: k => { try { return st.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { st.setItem(k, v); } catch (e) {} } }; };
const store = mkStore("localStorage"), tab = mkStore("sessionStorage");
let lang = store.get("lang") || (navigator.language || "es").slice(0, 2);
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
    if (c.img) { const b = el("button", "go", esc(T.view_cert)); b.type = "button"; b.addEventListener("click", () => openCert(c)); card.appendChild(b); }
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
    if (p.link) { const a = el("a", "go", `<span>${T.go}</span>`); a.href = p.link; a.target = "_blank"; a.rel = "noopener noreferrer"; c.appendChild(a); }
    pr.appendChild(c);
  });

  const lk = $("#links"); lk.innerHTML = "";
  const L = CONFIG.links, items = [["GitHub", L.github], ["LinkedIn", L.linkedin], ["Hack The Box", L.htb], ["Credly", L.credly], [L.email, L.email && "mailto:" + L.email]].filter(i => i[1]);
  items.forEach(([n, u]) => { const a = el("a", "", esc(n)); a.href = u; if (!u.startsWith("mailto")) { a.target = "_blank"; a.rel = "noopener noreferrer"; } lk.appendChild(a); });
  if (!items.length) lk.appendChild(el("span", "empty", esc(T.con_none)));
  $("#year").textContent = new Date().getFullYear();
}

/* visor de certificados: solo se ven en pantalla (la imagen no lleva enlace de descarga) */
function openCert(c) {
  const d = $("#cert-view"), im = $("#cert-img");
  $("#cert-title").textContent = c.name; im.src = c.img; im.alt = c.name + " · " + c[lang];
  if (d.showModal) d.showModal(); else d.setAttribute("open", "");
}
const certDlg = $("#cert-view");
if (certDlg) {
  $("#cert-close").addEventListener("click", () => certDlg.close());
  certDlg.addEventListener("click", e => { if (e.target === certDlg) certDlg.close(); });
  certDlg.addEventListener("contextmenu", e => e.preventDefault());
  certDlg.addEventListener("dragstart", e => e.preventDefault());
}

/* terminal del hero (prompt de consola) */
let termTimer;
function typeTerm(instant) {
  const out = $("#term-out"), es = lang === "es"; clearTimeout(termTimer);
  const PS = '<span class="u">root@pueyoo0</span>:<span class="p">~</span># ';
  const lines = [["p", "whoami"], ["", "root"], ["p", es ? "cat objetivo.txt" : "cat goal.txt"], ["", "red team operator"], ["p", es ? "ls ruta/" : "ls path/"], ["", "eJPT  CPTS  CWPE  CRTO  CRTL  MalDev"], ["p", ""]];
  out.innerHTML = ""; let i = 0;
  const step = () => {
    if (i >= lines.length) return;
    const [c, t] = lines[i++];
    out.innerHTML += (c === "p" ? `${PS}${esc(t)}${t ? "" : '<span class="cur">█</span>'}` : esc(t)) + "\n";
    termTimer = setTimeout(step, instant ? 0 : 380);
  };
  step();
}

/* ============ LLUVIA DE LETRAS (canvas ligero) ============ */
const RAIN_CH = "0123456789abcdef{}[]<>/\\|$#%&*=+-_:;.~".split("");
const RED = "255,45,70", GREEN = "77,255,166";
function startRain(canvas, o = {}) {
  const ctx = canvas.getContext("2d");
  const FS = o.size || 16, CW = Math.round(FS * .62), MS = 1000 / (o.fps || 30), R = 120;
  const st = { speed: o.speed || 1, alpha: o.alpha || .09, head: o.head ?? .85, mix: o.mix || 0 };
  let W = 0, H = 0, rows = 0, drops = [], lastc = [], raf = 0, last = 0, run = true, prevTs = 0, mx = -1e4, my = -1e4, mt = -1e9; const hist = [];
  const onMove = e => { mx = e.clientX; my = e.clientY; mt = performance.now(); };
  const resize = () => {
    W = canvas.width = canvas.clientWidth; H = canvas.height = canvas.clientHeight; rows = Math.ceil(H / FS);
    drops = Array.from({ length: rows }, () => Math.random() * (W / CW) * .9); lastc = [];
    ctx.fillStyle = "#050507"; ctx.fillRect(0, 0, W, H);
  };
  const step = () => {
    ctx.fillStyle = `rgba(5,5,7,${st.alpha})`; ctx.fillRect(0, 0, W, H);
    ctx.font = FS + "px JetBrains Mono, monospace";
    const lit = o.pointer && performance.now() - mt < 1800;      /* el cursor se movió hace poco */
    for (let i = 0; i < rows; i++) {
      const cell = Math.floor(drops[i]), x = cell * CW;
      if (cell > 0 && cell !== lastc[i]) {
        const dx = x - mx, dy = i * FS + FS - my;
        ctx.fillStyle = lit && dx * dx + dy * dy < R * R ? `rgba(${GREEN},.95)` : Math.random() > .94 ? `rgba(255,255,255,${st.head * .8})` : `rgba(${Math.random() < st.mix ? GREEN : (o.color || RED)},${st.head})`;
        ctx.fillText(RAIN_CH[Math.floor(Math.random() * RAIN_CH.length)], x, i * FS + FS);
      }
      lastc[i] = cell;
      drops[i] += st.speed * (.18 + (i % 7) / 22);
      if (x > W && Math.random() > .975) drops[i] = Math.random() * -20;
    }
    if (lit) for (let k = 0; k < 3; k++) {                       /* chispas: letras que aparecen bajo el cursor */
      const a = Math.random() * 6.2832, r = Math.sqrt(Math.random()) * R;
      ctx.fillStyle = Math.random() < .25 ? `rgba(255,255,255,${(1 - r / R * .5).toFixed(2)})` : `rgba(${GREEN},${(1 - r / R * .6).toFixed(2)})`;
      ctx.fillText(RAIN_CH[(Math.random() * RAIN_CH.length) | 0], Math.floor((mx + Math.cos(a) * r) / CW) * CW, Math.floor((my + Math.sin(a) * r) / FS) * FS + FS);
    }
  };
  const stop = () => { run = false; cancelAnimationFrame(raf); removeEventListener("resize", resize); removeEventListener("pointermove", onMove); };
  const frame = ts => {
    if (!run) return; raf = requestAnimationFrame(frame);
    if (document.hidden) { prevTs = 0; return; }
    if (prevTs) { const d = ts - prevTs; if (d < 300) { hist.push(d); if (hist.length > 90) hist.shift(); } } prevTs = ts;
    /* regulador: si el equipo no puede con ello (menos de ~20 fps sostenidos), se apaga solo */
    if (o.onSlow && hist.length >= 90 && hist.reduce((a, b) => a + b, 0) / hist.length > 50) { stop(); o.onSlow(); return; }
    if (ts - last < MS) return; last = ts; step();
  };
  resize(); addEventListener("resize", resize);
  if (o.pointer) addEventListener("pointermove", onMove, { passive: true });
  drops = drops.map(() => Math.random() * (W / CW) * .9);
  for (let k = 0; k < (o.warm || 40); k++) step();
  raf = requestAnimationFrame(frame);
  return { set: (k, v) => { st[k] = v; }, stop };
}

/* fondo de la web (se puede apagar con el botón FX) */
let bg = null, fxOn = store.get("fx") !== "0";
function startFx() {
  const cv = $("#bg-rain");
  if (!fxOn || REDUCED || bg) return;
  cv.classList.remove("off");
  bg = startRain(cv, { speed: 1.1, alpha: .07, size: 18, fps: 24, head: .8, onSlow: () => { bg = null; setFx(false); } });
}
function stopFx() { if (bg) { bg.stop(); bg = null; } $("#bg-rain").classList.add("off"); }
function setFx(on) {
  fxOn = on; store.set("fx", on ? "1" : "0");
  $("#fx-toggle").setAttribute("aria-pressed", String(on));
  on ? startFx() : stopFx();
}

/* ============ TEXTO QUE SE DESCIFRA (títulos al entrar y al llegar a cada sección) ============ */
function scramble(node, text, dur, key) {
  if (REDUCED) { node.textContent = text; return; }
  const pool = "!<>-_/[]{}=+*^?#", t0 = performance.now();
  const f = now => {
    const t = clamp((now - t0) / dur, 0, 1); let s = "";
    for (let i = 0; i < text.length; i++) s += (text[i] === " " || t * text.length > i + Math.random() * 3) ? text[i] : pool[(Math.random() * pool.length) | 0];
    node.textContent = t < 1 ? s : ((key && I18N[lang][key]) || text);
    if (t < 1) requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}
const decrypt = (node, dur = 650) => scramble(node, I18N[lang][node.dataset.i18n] || node.textContent, dur, node.dataset.i18n);

/* ============ INTRO: conexión SSH como root; la terminal acaba convertida en la del inicio ============ */
const FPRINT = "SHA256:Hq3vN7xT2kPz9RmWc1YbLd5sJu8AoEi4GfXeV0nKtQw";
const ctime = d => {
  const D = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], p = n => String(n).padStart(2, "0");
  return `${D[d.getDay()]} ${M[d.getMonth()]} ${String(d.getDate()).padStart(2, " ")} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())} ${d.getFullYear()}`;
};

function runIntro() {
  const b = $("#boot"), qs = location.search, force = (qs.match(/[?&]intro=(full|quick)\b/) || [])[1];
  /* sin intro: ?skip=1, "reducir movimiento" o ya vista en esta pestaña (?intro=full|quick la fuerza para probar) */
  if (!b || /[?&]skip\b/.test(qs) || REDUCED || (!force && tab.get("booted"))) { if (b) b.remove(); enterSite(); return; }

  const T = I18N[lang], coarse = matchMedia("(pointer: coarse)").matches;
  const prev = new Date(store.get("lastVisit") || NaN), seen = !isNaN(prev), quick = force ? force === "quick" : seen;   /* quien vuelve ve la versión de 1 s */
  const term = $("#boot-term"), out = $("#boot-out"), hint = $("#boot-hint"), access = $("#boot-access"), hero = $("#hero-term");
  b.classList.toggle("quick", quick);
  $("#boot-hint-text").textContent = T.boot_hint;
  document.body.style.overflow = "hidden";
  const under = [...document.querySelectorAll(".nav, #side, main, footer")]; under.forEach(n => { n.inert = true; });
  hero.classList.add("wait");
  const rn = startRain($("#boot-rain"), { speed: 1.5, alpha: .12, size: 18, fps: 30, head: .62, mix: 0, pointer: true });

  const PS_LOCAL = '<span class="u">guest@web</span>:<span class="p">~</span>$ ', PS_ROOT = '<span class="u">root@pueyoo0</span>:<span class="p">~</span># ';
  let phase = "boot", line = null, cursor = null, dots = 0, auto = false, pw = null, ask = null, idle = 0;
  const timers = [], sleep = ms => new Promise(r => timers.push(setTimeout(r, ms))), later = (fn, ms) => timers.push(setTimeout(fn, ms));

  /* ---- salida de la terminal ---- */
  const add = html => { line = el("div", "ln", html || ""); out.appendChild(line); return line; };
  const hideCursor = () => { if (cursor) { cursor.remove(); cursor = null; } };
  const showCursor = () => { hideCursor(); cursor = el("span", "cur", "█"); line.appendChild(cursor); };
  const typed = async (text, ms) => { const s = el("span"); line.insertBefore(s, cursor); for (const ch of text) { s.textContent += ch; await sleep(ms * (.6 + Math.random() * .8)); } };
  const glow = p => {                                     /* borde rojo → verde según avanza la contraseña */
    term.style.boxShadow = `0 0 0 1px rgba(${RED},${((1 - p) * .3).toFixed(2)}), 0 0 0 1px rgba(${GREEN},${(p * .55).toFixed(2)}), 0 0 ${Math.round(18 + 62 * p)}px rgba(${RED},${((1 - p) * .16).toFixed(2)}), 0 0 ${Math.round(18 + 62 * p)}px rgba(${GREEN},${(p * .42).toFixed(2)})`;
  };

  /* ---- contraseña: cada tecla pone un punto; si no se toca nada, se escribe sola ---- */
  const refresh = () => { const p = Math.min(1, dots / 10); rn.set("speed", 1.5 + 1.8 * p); rn.set("mix", p); glow(p); };
  const addDot = () => { if (dots >= 24) return; dots++; pw.appendChild(el("span", "dot", "•")); refresh(); };
  const submit = () => { if (phase !== "pw") return; phase = "grant"; clearTimeout(idle); ask(); };
  const autoType = async () => {
    if (phase !== "pw" || auto || dots) return; auto = true; clearTimeout(idle); hint.classList.remove("show");
    for (let i = 0, n = 9 + ((Math.random() * 3) | 0); i < n; i++) { addDot(); await sleep(45); }
    await sleep(200); submit();
  };
  const press = () => { if (phase !== "pw" || auto) return; clearTimeout(idle); addDot(); idle = setTimeout(submit, 2600); timers.push(idle); };
  const askPassword = () => new Promise(res => { ask = res; phase = "pw"; hint.classList.toggle("show", !coarse); idle = setTimeout(autoType, coarse ? 500 : 1400); timers.push(idle); });

  /* ---- fin: viaje de la terminal hasta la del hero, o salida directa si se salta ---- */
  const end = fast => {
    if (phase === "done") return; phase = "done";
    timers.forEach(clearTimeout); ac.abort(); rn.stop();
    store.set("lastVisit", new Date().toISOString()); tab.set("booted", "1");
    document.body.style.overflow = ""; under.forEach(n => { n.inert = false; });
    hero.classList.remove("wait");
    if (fast) { b.classList.add("hide"); enterSite(); setTimeout(() => b.remove(), 600); } else b.remove();
  };
  const dock = () => {
    if (phase === "done" || phase === "dock") return; phase = "dock";
    const from = term.getBoundingClientRect(), to = hero.getBoundingClientRect();
    const ok = to.width > 40 && to.top < innerHeight - 60 && to.bottom > 60;       /* si el destino no se ve (móvil bajo, ancla), solo se desvanece */
    b.classList.add("docking"); document.body.style.overflow = ""; under.forEach(n => { n.inert = false; });
    enterSite({ wait: true }); rn.set("speed", 1);
    term.style.boxShadow = "none";
    if (ok) {
      term.classList.add("fly");
      term.style.transform = `translate(${to.left - from.left}px,${to.top - from.top}px) scale(${to.width / from.width})`;
      later(() => { hero.classList.remove("wait"); term.style.opacity = 0; typeTerm(); }, 560);     /* relevo: la del hero toma el testigo */
      later(() => end(false), 900);
    } else {
      term.style.opacity = 0; hero.classList.remove("wait"); typeTerm(); later(() => end(false), 600);
    }
  };
  const grant = async () => {
    hint.classList.remove("show"); hideCursor();
    rn.set("mix", 1); rn.set("speed", 3.2); glow(1); term.classList.add("dim");
    add(""); add(`Last login: ${seen ? ctime(prev) : "never"} from 192.168.56.1`); add(PS_ROOT); showCursor();
    await sleep(150);
    access.classList.add("show");
    scramble($("#acc-label"), T.acc_label.toUpperCase(), 380); scramble($("#acc-main"), "ACCESS GRANTED", 650); scramble($("#acc-sub"), T.acc_sub, 700);
    await sleep(800);
    access.classList.remove("show"); rn.set("mix", 0); rn.set("speed", 1.2);
    await sleep(260); term.classList.remove("dim");          /* primero se va la banda y después se ilumina la terminal: nunca se pisan */
    await sleep(80); dock();
  };

  /* ---- guion ---- */
  const script = async () => {
    await sleep(quick ? 100 : 160);
    add(PS_LOCAL); showCursor(); await sleep(quick ? 80 : 150);
    await typed("ssh root@pueyoo0", quick ? 14 : 24); await sleep(quick ? 80 : 170); hideCursor();
    if (quick) {
      add(`Last login: ${ctime(seen ? prev : new Date(Date.now() - 864e5))} from 192.168.56.1`);
      add(PS_ROOT); showCursor(); glow(1); await sleep(320); return dock();
    }
    add("The authenticity of host 'pueyoo0 (192.168.56.10)' can't be established.");
    add(`ED25519 key fingerprint is ${FPRINT}.`);
    add("This key is not known by any other names.");
    await sleep(150);
    add("Are you sure you want to continue connecting (yes/no/[fingerprint])? "); showCursor(); await sleep(230);
    await typed("yes", 60); await sleep(120); hideCursor();
    add("Warning: Permanently added 'pueyoo0' (ED25519) to the list of known hosts."); await sleep(170);
    add("root@pueyoo0's password: "); pw = el("span"); line.appendChild(pw); showCursor();
    await askPassword();
    grant();
  };

  /* ---- entradas: teclado (también Esc), toque y botón de saltar ---- */
  const ac = new AbortController(), sig = { signal: ac.signal };
  addEventListener("keydown", e => {
    if (e.key === "Escape") { end(true); return; }
    if (phase !== "pw" || (e.target && e.target.id === "boot-skip") || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "Enter") { e.preventDefault(); dots ? submit() : autoType(); }
    else if (e.key === "Backspace") {
      e.preventDefault();
      if (dots && !auto) { dots--; pw.lastChild.remove(); refresh(); clearTimeout(idle); idle = setTimeout(dots ? submit : autoType, dots ? 2600 : 1400); timers.push(idle); }
    } else if (e.key.length === 1) { e.preventDefault(); press(); }
  }, sig);
  b.addEventListener("pointerdown", e => { if (!e.target.closest("#boot-skip") && phase === "pw" && !dots) autoType(); }, sig);
  $("#boot-skip").addEventListener("click", () => end(true), sig);

  /* ---- arranque: espera a la tipografía (máx. 0,3 s) para que el texto no salte ---- */
  glow(0);
  (async () => {
    if (document.fonts && document.fonts.load) await Promise.race([document.fonts.load('16px "Ubuntu Mono"').catch(() => {}), sleep(300)]);
    if (phase === "boot") script();
  })();
}

/* ============ WEB: entrada, revelado al hacer scroll, botones ============ */
let entered = false;
function enterSite(o = {}) {
  if (!o.wait) typeTerm();
  if (entered) return; entered = true;
  document.body.classList.add("ready");
  if (o.wait) setTimeout(startFx, 350); else startFx();
  const h1 = $(".hero h1");                                /* se fija la altura para que el descifrado no mueva lo de debajo */
  h1.style.minHeight = h1.offsetHeight + "px"; setTimeout(() => { h1.style.minHeight = ""; }, 900);
  h1.querySelectorAll("[data-i18n]").forEach(n => decrypt(n, 700));
}
function initReveal() {
  const secs = document.querySelectorAll("main section:not(.hero)");
  if (REDUCED || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in"); io.unobserve(e.target);
    const t = e.target.querySelector("h2 [data-i18n]"); if (t) decrypt(t, 600);
  }), { rootMargin: "0px 0px -8% 0px", threshold: .05 });
  secs.forEach(s => { s.classList.add("reveal"); io.observe(s); });
}

document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; store.set("lang", lang); render(); typeTerm(true); }));
$("#fx-toggle").addEventListener("click", () => setFx(!fxOn));
$("#fx-toggle").setAttribute("aria-pressed", String(fxOn));

render();
initReveal();
runIntro();
