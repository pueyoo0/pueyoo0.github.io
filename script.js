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
      en: { t: "Metasploitable 2 pentest", d: "Recon, exploitation and post-exploitation in an isolated lab, with an executive report and a technical analysis.", s: "Report" }, link: "" },
    { es: { t: "Write-ups de máquinas", d: "Resolución de máquinas y laboratorios explicados paso a paso. Los iré publicando según avance en la ruta.", s: "Próximamente" },
      en: { t: "Machine write-ups", d: "Machines and labs solved and explained step by step. I will publish them as I move along the path.", s: "Coming soon" }, link: "" }
  ]
};

/* ============ TEXTOS (ES / EN) ============ */
const I18N = {
  es: { nav_ruta:"Ruta", nav_certs:"Certis", nav_arsenal:"Herramientas", nav_proyectos:"Proyectos", nav_writeups:"Write-ups", nav_contacto:"Contacto", skip:"saltar [esc]",
    cer_t:"Certificaciones", cer_s:"Lo que ya tengo y lo que estoy preparando.", view_cert:"Ver certificado ↗", wu_t:"Write-ups", wu_s:"Máquinas explicadas paso a paso: reconocimiento, acceso, escalada y lo que aprendí.", wu_soon:"Próximamente", wu_soon_t:"Mi primer write-up", wu_soon_d:"Aquí irán mis resoluciones de máquinas y laboratorios, con el método y los errores incluidos. Los iré publicando según avance en la ruta.", boot_hint:"rueda del ratón ↓ para introducir la contraseña · esc para saltar", boot_ok:"acceso concedido ✓",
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
  en: { nav_ruta:"Path", nav_certs:"Certs", nav_arsenal:"Tools", nav_proyectos:"Projects", nav_writeups:"Write-ups", nav_contacto:"Contact", skip:"skip [esc]",
    cer_t:"Certifications", cer_s:"What I already have and what I am preparing.", view_cert:"View certificate ↗", wu_t:"Write-ups", wu_s:"Machines and labs explained step by step: recon, foothold, escalation and what I learned.", wu_soon:"Coming soon", wu_soon_t:"My first write-up", wu_soon_d:"My machine and lab solutions will go here, with the method and the mistakes included. I will publish them as I move along the path.", boot_hint:"scroll the mouse wheel ↓ to enter the password · esc to skip", boot_ok:"access granted ✓",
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

/* ============ LÓGICA ============ */
let lang = (localStorage.getItem("lang") || (navigator.language || "es").slice(0, 2));
if (!I18N[lang]) lang = "es";
const $ = (s, r = document) => r.querySelector(s);
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function render() {
  const T = I18N[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(n => { const v = T[n.dataset.i18n]; if (v !== undefined) n.textContent = v; });
  document.querySelectorAll(".lang button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));

  const road = $("#road"); road.innerHTML = "";
  CONFIG.roadmap.forEach((r, i) => {
    const li = el("li", r.estado);
    li.innerHTML = `<span class="st">${String(i + 1).padStart(2, "0")} · ${T["st_" + r.estado]}</span><h3>${esc(r.name)}</h3><p>${esc(r[lang])}</p>`;
    road.appendChild(li);
  });

  const tools = $("#tools"); tools.innerHTML = "";
  CONFIG.tools.forEach(g => {
    const d = el("div", "tool", `<h3>${esc(g.cat)}</h3>`);
    const tags = el("div", "tags");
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

  const pr = $("#projects"); pr.innerHTML = "";
  CONFIG.projects.forEach(p => {
    const x = p[lang];
    const c = el("article", "card", `<span class="st">${esc(x.s)}</span><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p>`);
    if (p.link) c.appendChild(el("a", "go", `<span>${T.go}</span>`)).href = p.link;
    pr.appendChild(c);
  });

  const lk = $("#links"); lk.innerHTML = "";
  const L = CONFIG.links, items = [["GitHub", L.github], ["LinkedIn", L.linkedin], ["Hack The Box", L.htb], ["Credly", L.credly], [L.email, L.email && "mailto:" + L.email]].filter(i => i[1]);
  items.forEach(([n, u]) => { const a = el("a", "", esc(n)); a.href = u; if (!u.startsWith("mailto")) { a.target = "_blank"; a.rel = "noopener noreferrer"; } lk.appendChild(a); });
  if (!items.length) lk.appendChild(el("span", "empty", esc(T.con_none)));
  $("#year").textContent = new Date().getFullYear();
}

document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("lang", lang); render(); typeTerm(true); }));

/* terminal del hero */
let termTimer;
function typeTerm(instant) {
  const out = $("#term-out"); clearTimeout(termTimer);
  const es = lang === "es";
  const lines = [
    ["p", "whoami"], ["", "pueyo"],
    ["p", es ? "cat objetivo.txt" : "cat goal.txt"], ["", "red team operator"],
    ["p", es ? "ls ruta/" : "ls path/"], ["", "eJPT  CPTS  CRTO  CRTL  MalDev"],
    ["p", ""]
  ];
  out.innerHTML = "";
  let i = 0;
  const step = () => {
    if (i >= lines.length) return;
    const [c, t] = lines[i++];
    out.innerHTML += (c === "p" ? `<span class="u">pueyo@pueyo-lab</span>:<span class="p">~</span>$ ${esc(t)}${t ? "" : '<span class="cur">█</span>'}` : esc(t)) + "\n";
    termTimer = setTimeout(step, instant ? 0 : 380);
  };
  step();
}

/* lluvia de letras estilo terminal (canvas) */
const CH = "0123456789abcdef{}[]<>/\\|$#%&*=+-_:;.~".split("");
const LINES = ["nmap -sV -p- 10.10.10.5", "PORT     STATE SERVICE", "22/tcp   open  ssh", "445/tcp  open  microsoft-ds", "3389/tcp filtered ms-wbt-server", "[+] valid credentials found", "whoami /priv", "SeImpersonatePrivilege  Enabled", "lsass.exe  pid 672", "ssh root@10.0.0.7", "sha256: 9be302ff7ed8dcad748291f6", "bloodhound-python -d lab.local", "[*] enumerating domain controllers", "msf6 > use exploit/multi/handler", "ffuf -u http://lab/FUZZ -w common.txt", "[-] access denied", "tcpdump -i eth0 port 53", "Kerberos: TGT request ok", "[ OK ] payload staged (lab only)"];
function startRain(canvas, o = {}) {
  const ctx = canvas.getContext("2d"); let W, H, rows, drops, lastc = [], lines = [], raf, last = 0, run = true;
  const FS = o.size || 16, CW = Math.round((o.size || 16) * .62), base = o.color || "255,45,70";
  let lctx = null, lcv = null;
  if (o.logs !== false) { lcv = document.createElement("canvas"); lcv.setAttribute("aria-hidden", "true"); lcv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none"; canvas.after(lcv); lctx = lcv.getContext("2d"); }
  const st = { speed: o.speed || 1, color: base, logs: o.logs !== false, alpha: o.alpha || .09 };
  const resize = () => { W = canvas.width = canvas.clientWidth; H = canvas.height = canvas.clientHeight; if (lcv) { lcv.width = W; lcv.height = H; } rows = Math.ceil(H / FS); drops = Array.from({ length: rows }, () => Math.random() * -50); ctx.fillStyle = "#050507"; ctx.fillRect(0, 0, W, H); };
  resize(); addEventListener("resize", resize);
  const spawn = () => { lines.push({ t: LINES[Math.floor(Math.random() * LINES.length)], x: Math.random() * Math.max(10, W - 320), y: H + 10, v: .35 + Math.random() * .7, a: .25 + Math.random() * .4 }); };
  const step = () => {
    ctx.fillStyle = `rgba(5,5,7,${st.alpha})`; ctx.fillRect(0, 0, W, H);
    ctx.font = FS + "px JetBrains Mono, monospace";
    for (let i = 0; i < rows; i++) {
      const cell = Math.floor(drops[i]), x = cell * CW;
      if (cell > 0 && cell !== lastc[i]) { ctx.fillStyle = Math.random() > .93 ? "rgba(255,255,255,.9)" : `rgba(${st.color},.85)`; ctx.fillText(CH[Math.floor(Math.random() * CH.length)], x, i * FS + FS); }
      lastc[i] = cell;
      drops[i] += st.speed * (.18 + (i % 7) / 22);
      if (x > W && Math.random() > .975) drops[i] = Math.random() * -20;
    }
    if (lctx) {
      if (Math.random() < .06 * st.speed && lines.length < 14) spawn();
      lctx.clearRect(0, 0, W, H); lctx.font = "13px JetBrains Mono, monospace";
      lines = lines.filter(l => l.y > -20);
      lines.forEach(l => { l.y -= l.v * st.speed * 1.6; lctx.fillStyle = `rgba(200,200,215,${l.a * .6})`; lctx.fillText(l.t, l.x, l.y); });
    }
  };
  const frame = ts => {
    if (!run) return; raf = requestAnimationFrame(frame);
    if (document.hidden || ts - last < 1000 / 30) return; last = ts; step();
  };
  drops = drops.map(() => Math.random() * (W / CW) * .9);
  for (let k = 0; k < 90; k++) step();
  for (let k = 0; k < 6; k++) { spawn(); lines[lines.length - 1].y = Math.random() * H; }
  raf = requestAnimationFrame(frame);
  return { set: (k, v) => { st[k] = v; }, stop: () => { run = false; cancelAnimationFrame(raf); if (lcv) lcv.remove(); } };
}

/* login de root: la contraseña se escribe con la rueda del ratón (solo decorativo, no protege nada) */
function boot() {
  const b = $("#boot");
  if (sessionStorage.getItem("booted") || location.search.includes("skip") || matchMedia("(prefers-reduced-motion: reduce)").matches) { b.remove(); startBg(); return false; }
  const T = I18N[lang], N = 12, log = $("#boot-log"), hint = $("#boot-hint");
  let n = 0, acc = 0, done = false, ty = null;
  document.body.style.overflow = "hidden";
  hint.textContent = T.boot_hint;
  const rn = startRain($("#boot-rain"), { speed: 1.6, alpha: .12, logs: false, size: 18 });
  log.innerHTML = `pueyo-lab login: root\nPassword: <span id="pw"></span><span class="cur">█</span><span id="boot-msg"></span>`;
  const pw = $("#pw");
  const paint = () => { rn.set("speed", 1.6 + 3 * (n / N)); while (pw.children.length < n) pw.appendChild(el("i", "pd")); while (pw.children.length > n) pw.lastChild.remove(); };

  /* efectos: grietas, trozos que caen y luz */
  const wrap = $(".boot-wrap"), svg = $("#cracks"), rays = $("#boot-rays"), glow = $("#boot-glow");
  const NS = "http://www.w3.org/2000/svg", cracks = [];
  for (let k = 0; k < 10; k++) {
    const ang = (k / 10) * Math.PI * 2 + Math.random() * .5; let x = 50 + (Math.random() - .5) * 10, y = 50 + (Math.random() - .5) * 14, d = `M${x.toFixed(1)} ${y.toFixed(1)}`;
    for (let s = 0; s < 7; s++) { const a2 = ang + (Math.random() - .5) * .9; x += Math.cos(a2) * (9 + Math.random() * 9); y += Math.sin(a2) * (13 + Math.random() * 13); d += ` L${x.toFixed(1)} ${y.toFixed(1)}`; }
    const p = document.createElementNS(NS, "path"); p.setAttribute("d", d); p.setAttribute("pathLength", "1"); p.style.strokeDasharray = "1"; p.style.strokeDashoffset = "1"; svg.appendChild(p); cracks.push(p);
  }
  const spawnShards = (count) => {
    const r = wrap.getBoundingClientRect();
    for (let i = 0; i < count; i++) {
      const sz = 5 + Math.random() * 20, sh = el("div", "shard");
      const edge = Math.random() < .55; const x = edge ? (Math.random() < .5 ? r.left : r.right - sz) : r.left + Math.random() * r.width, y = edge ? r.top + Math.random() * r.height : (Math.random() < .5 ? r.top : r.bottom - sz);
      sh.style.cssText = `left:${x}px;top:${y}px;width:${sz}px;height:${sz * (.5 + Math.random())}px;clip-path:polygon(${Math.random() * 30}% 0,100% ${Math.random() * 40}%,${70 + Math.random() * 30}% 100%,0 ${60 + Math.random() * 40}%)`;
      b.appendChild(sh);
      const dur = 900 + Math.random() * 900, dx = (Math.random() - .5) * 120, dy = 180 + Math.random() * (innerHeight - y);
      sh.animate([{ transform: "translate(0,0) rotate(0deg)", opacity: 1 }, { transform: `translate(${dx}px,${dy}px) rotate(${(Math.random() - .5) * 540}deg)`, opacity: .15 }], { duration: dur, easing: "cubic-bezier(.45,0,.9,.55)", fill: "forwards" }).onfinish = () => sh.remove();
    }
  };
  const lit = (grow) => {
    const p = n / N; b.style.setProperty("--p", p.toFixed(3)); wrap.style.setProperty("--p", p.toFixed(3)); wrap.style.setProperty("--sh", (p * 5).toFixed(2));
    rays.style.opacity = (p * .9).toFixed(2); glow.style.opacity = (p * .85).toFixed(2);
    cracks.forEach((c, k) => { c.style.strokeDashoffset = Math.max(0, Math.min(1, 1 - (p * 11 - k * .9) / 1.6)).toFixed(3); });
    if (grow > 0) spawnShards(2 + Math.round(p * 7) * grow);
  };
  const shatter = () => {
    const r = wrap.getBoundingClientRect(), COLS = 9, ROWS = 5, cw = r.width / COLS, ch = r.height / ROWS;
    for (let rr = 0; rr < ROWS; rr++) for (let cc = 0; cc < COLS; cc++) {
      const cell = el("div", "cell"), clone = wrap.cloneNode(true);
      clone.style.cssText = `left:${-cc * cw}px;top:${-rr * ch}px;width:${r.width}px;height:${r.height}px;animation:none;box-shadow:none`;
      cell.appendChild(clone); cell.style.cssText = `left:${r.left + cc * cw}px;top:${r.top + rr * ch}px;width:${cw + 1}px;height:${ch + 1}px`;
      b.appendChild(cell);
      const delay = Math.random() * 350 + (ROWS - rr) * 30, dur = 1000 + Math.random() * 900;
      cell.animate([{ transform: "translate(0,0) rotate(0deg)", opacity: 1 }, { transform: `translate(${(Math.random() - .5) * 260}px,${innerHeight - r.top + 200 + Math.random() * 300}px) rotate(${(Math.random() - .5) * 220}deg)`, opacity: .1 }], { duration: dur, delay, easing: "cubic-bezier(.5,0,.9,.5)", fill: "both" });
    }
    wrap.style.visibility = "hidden"; $(".boot-hint").style.visibility = "hidden";
  };
  const close = () => {
    if (done === "closed") return; done = "closed"; sessionStorage.setItem("booted", "1");
    document.body.style.overflow = ""; b.classList.add("hide"); setTimeout(() => { rn.stop(); b.remove(); }, 650); typeTerm(); startBg();
  };
  const grant = () => {
    done = true; rn.set("color", "255,225,150"); rn.set("speed", 5);
    const d = new Date(), f = d.toLocaleString("en-GB", { weekday: "short", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).replace(",", "");
    $(".cur").remove(); hint.textContent = "";
    $("#boot-msg").innerHTML = `\n\nLast login: ${esc(f)} ${d.getFullYear()} from 10.0.0.1\n<span class="u">root@pueyo-lab</span>:<span class="p">~</span># <span class="cur">█</span>`;
    spawnShards(30);
    setTimeout(() => { shatter(); b.classList.add("flood"); }, 650);
    setTimeout(close, 2300);
  };
  const push = d => { if (done) return; n = Math.max(0, Math.min(N, n + d)); paint(); lit(d > 0 ? d : 0); if (n === N) grant(); };
  addEventListener("wheel", e => { if (done || !$("#boot")) return; e.preventDefault(); acc += e.deltaY * (e.deltaMode === 1 ? 33 : 1); const k = Math.trunc(acc / 100); if (k) { acc -= k * 100; push(k); } }, { passive: false });
  addEventListener("touchstart", e => { ty = e.touches[0].clientY; }, { passive: true });
  addEventListener("touchmove", e => { if (ty === null || done) return; const y = e.touches[0].clientY; const d = ty - y; if (Math.abs(d) > 24) { push(d > 0 ? 1 : -1); ty = y; } }, { passive: true });
  addEventListener("keydown", e => { if (!$("#boot")) return; if (e.key === "Escape") close(); else if (["ArrowDown", " ", "Enter", "PageDown"].includes(e.key)) { e.preventDefault(); push(1); } else if (e.key === "ArrowUp") push(-1); });
  $("#boot-skip").addEventListener("click", close);
  paint();
  return true;
}

let bg; function startBg() { if (bg || matchMedia("(prefers-reduced-motion: reduce)").matches) return; bg = startRain($("#bg-rain"), { speed: 1.3, alpha: .07, logs: false, size: 18 }); }
render();
if (!boot()) typeTerm();
