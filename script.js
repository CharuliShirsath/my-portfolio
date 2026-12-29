(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get(k, s = localStorage) { try { return s.getItem(k); } catch (e) { return null; } },
    set(k, v, s = localStorage) { try { s.setItem(k, v); } catch (e) {} },
  };

  /* ================= THEME ================= */
  const savedTheme = store.get("theme");
  if (savedTheme) root.dataset.theme = savedTheme;
  else if (window.matchMedia("(prefers-color-scheme: light)").matches) root.dataset.theme = "light";
  function toggleTheme() {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    store.set("theme", root.dataset.theme);
  }
  $("#themeToggle").addEventListener("click", toggleTheme);

  /* ================= BOOT SCREEN ================= */
  const boot = $("#boot");
  const bootLines = [
    ["$ java -jar charuli-portfolio.jar", "hl"],
    ["  .   ____          _            __ _ _", ""],
    [" /\\\\ / ___'_ __ _ _(_)_ __  __ _ \\ \\ \\ \\", ""],
    ["( ( )\\___ | '_ | '_| | '_ \\/ _` | \\ \\ \\ \\", ""],
    [" \\\\/  ___)| |_)| | | | | || (_| |  ) ) ) )", ""],
    ["  '  |____| .__|_| |_|_| |_\\__, | / / / /", ""],
    [" =========|_|==============|___/=/_/_/_/", ""],
    ["[  OK  ] Initializing JVM (Java 21)", "ok"],
    ["[  OK  ] Loading Spring application context", "ok"],
    ["[  OK  ] Connecting to Oracle DB … pool ready", "ok"],
    ["[  OK  ] Mounting React components", "ok"],
    ["[  OK  ] Starting AI pair-programmer", "ok"],
    ["Started Portfolio in 1.337 seconds (process running for 1.42)", "hl"],
  ];
  function finishBoot() {
    if (boot.classList.contains("done")) return;
    boot.classList.add("done");
    document.body.classList.remove("booting");
    store.set("booted", "1", sessionStorage);
    window.removeEventListener("keydown", finishBoot);
    boot.removeEventListener("click", finishBoot);
    startHero();
  }
  if (reduceMotion || store.get("booted", sessionStorage)) {
    boot.classList.add("done");
    setTimeout(startHero, 0); // defer until all consts below are initialized
  } else {
    document.body.classList.add("booting");
    const log = $("#bootLog");
    let i = 0;
    (function next() {
      if (boot.classList.contains("done")) return;
      if (i >= bootLines.length) return setTimeout(finishBoot, 450);
      const [text, cls] = bootLines[i++];
      const span = document.createElement("span");
      if (cls) span.className = cls;
      span.textContent = text + "\n";
      log.appendChild(span);
      setTimeout(next, i < 8 ? 55 : 170);
    })();
    window.addEventListener("keydown", finishBoot);
    boot.addEventListener("click", finishBoot);
  }

  /* ================= HERO ================= */
  let heroStarted = false;
  function startHero() {
    if (heroStarted) return;
    heroStarted = true;
    typeRoles();
    typeIde();
    const g = $(".glitch");
    g.classList.add("auto");
    setTimeout(() => g.classList.remove("auto"), 900);
  }

  // Typewriter roles
  function typeRoles() {
    const el = $("#typed");
    const roles = [
      "Java Full Stack Developer",
      "Spring Boot & Microservices",
      "React Frontend Engineer",
      "REST API craftsman",
      "AI-assisted builder ✦",
    ];
    if (reduceMotion) { el.textContent = roles[0]; return; }
    let r = 0, c = 0, del = false;
    (function tick() {
      const word = roles[r];
      el.textContent = word.slice(0, c);
      if (!del && c < word.length) { c++; setTimeout(tick, 65); }
      else if (!del) { del = true; setTimeout(tick, 1600); }
      else if (c > 0) { c--; setTimeout(tick, 30); }
      else { del = false; r = (r + 1) % roles.length; setTimeout(tick, 300); }
    })();
  }

  // IDE self-typing code
  const ideTokens = [
    ["a", "@RestController"], ["", "\n"],
    ["k", "public class "], ["t", "Developer"], ["", " {\n\n"],
    ["", "  "], ["k", "private final "], ["t", "String "], ["", "name = "], ["s", "\"Charuli Shirsath\""], ["", ";\n"],
    ["", "  "], ["k", "private final "], ["t", "String "], ["", "role = "], ["s", "\"Java Full Stack Dev\""], ["", ";\n"],
    ["", "  "], ["k", "private final "], ["t", "String "], ["", "base = "], ["s", "\"Pune, India\""], ["", ";\n\n"],
    ["", "  "], ["a", "@GetMapping"], ["", "("], ["s", "\"/stack\""], ["", ")\n"],
    ["", "  "], ["k", "public "], ["t", "List"], ["", "<"], ["t", "String"], ["", "> "], ["f", "stack"], ["", "() {\n"],
    ["", "    "], ["k", "return "], ["t", "List"], ["", "."], ["f", "of"], ["", "("], ["s", "\"Java\""], ["", ", "], ["s", "\"Spring Boot\""], ["", ",\n"],
    ["", "      "], ["s", "\"React\""], ["", ", "], ["s", "\"Oracle\""], ["", ", "], ["s", "\"Microservices\""], ["", ");\n"],
    ["", "  }\n\n"],
    ["", "  "], ["c", "// AI drafts it, I review and test it"], ["", "\n"],
    ["", "  "], ["k", "public "], ["t", "Feature "], ["f", "ship"], ["", "("], ["t", "Task "], ["", "task) {\n"],
    ["", "    "], ["k", "return "], ["", "ai."], ["f", "draft"], ["", "(task)."], ["f", "review"], ["", "()."], ["f", "test"], ["", "()."], ["f", "deploy"], ["", "();\n"],
    ["", "  }\n}"],
  ];
  function typeIde() {
    const code = $("#ideCode"), gutter = $("#gutter");
    const setGutter = (n) => { gutter.innerHTML = Array.from({ length: n }, (_, i) => i + 1).join("<br>"); };
    if (reduceMotion) {
      ideTokens.forEach(([cls, txt]) => {
        const s = document.createElement("span"); if (cls) s.className = "tk-" + cls; s.textContent = txt; code.appendChild(s);
      });
      setGutter(code.textContent.split("\n").length);
      return;
    }
    const caret = document.createElement("span"); caret.className = "type-caret";
    code.appendChild(caret);
    let t = 0, ch = 0, span = null, lines = 1;
    setGutter(1);
    (function tick() {
      if (t >= ideTokens.length) return;
      const [cls, txt] = ideTokens[t];
      if (!span) { span = document.createElement("span"); if (cls) span.className = "tk-" + cls; code.insertBefore(span, caret); }
      const c = txt[ch++];
      span.textContent += c;
      if (c === "\n") { lines++; setGutter(lines); }
      if (ch >= txt.length) { t++; ch = 0; span = null; }
      setTimeout(tick, c === "\n" ? 90 : 18 + Math.random() * 30);
    })();
  }

  /* ================= CODE RAIN ================= */
  const canvas = $("#rain");
  const ctx = canvas.getContext("2d");
  const glyphs = "01{}()<>=;/*+-[]&|!?:.javaspringreactsqlJWT@λ".split("");
  let cols = [], fontSize = 15, rainOn = !reduceMotion;
  function cssVar(n) { return getComputedStyle(root).getPropertyValue(n).trim(); }
  function sizeRain() {
    const r = canvas.getBoundingClientRect();
    canvas.width = r.width; canvas.height = r.height;
    cols = Array.from({ length: Math.ceil(r.width / fontSize) }, () => Math.random() * -50);
  }
  function drawRain() {
    if (!rainOn) return;
    const bg = cssVar("--bg-rgb"), pr = cssVar("--primary-rgb");
    ctx.fillStyle = `rgba(${bg}, 0.12)`;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = `${fontSize}px JetBrains Mono, monospace`;
    cols.forEach((y, i) => {
      const ch = glyphs[(Math.random() * glyphs.length) | 0];
      ctx.fillStyle = Math.random() > 0.975 ? `rgba(${pr}, 0.95)` : `rgba(${pr}, 0.35)`;
      ctx.fillText(ch, i * fontSize, y * fontSize);
      cols[i] = y * fontSize > canvas.height && Math.random() > 0.975 ? 0 : y + 1;
    });
  }
  if (rainOn) {
    sizeRain();
    window.addEventListener("resize", sizeRain);
    let last = 0;
    (function loop(ts) {
      if (ts - last > 55) { drawRain(); last = ts; }
      requestAnimationFrame(loop);
    })(0);
    // pause when hero offscreen
    new IntersectionObserver(([e]) => { rainOn = e.isIntersecting; }).observe($("#home"));
  }

  /* ================= CURSOR GLOW ================= */
  const glow = $("#glow");
  window.addEventListener("pointermove", (e) => {
    glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px";
  }, { passive: true });

  /* ================= NAV / SCROLL ================= */
  const nav = $("#nav"), toTop = $("#toTop"), progress = $("#progress");
  const navLinks = $("#navLinks"), links = $$("a", navLinks);
  const sections = $$("main section[id]");
  $("#menuBtn").addEventListener("click", () => navLinks.classList.toggle("open"));
  links.forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));
  function onScroll() {
    const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("scrolled", y > 10);
    toTop.classList.toggle("show", y > 600);
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    let cur = "";
    sections.forEach((s) => { if (y >= s.offsetTop - 140) cur = s.id; });
    links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + cur));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => scrollTo({ top: 0 }));

  /* ================= REVEAL + COUNTERS ================= */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("visible");
      $$("[data-count]", e.target).forEach(countUp);
      if (e.target.id === "aiDemo") runAiDemo();
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  $$(".reveal").forEach((el) => io.observe(el));

  function countUp(el) {
    const end = +el.dataset.count, suf = el.dataset.suffix || "";
    if (reduceMotion) { el.textContent = end + suf; return; }
    const t0 = performance.now(), dur = 1200;
    (function f(now) {
      const p = Math.min((now - t0) / dur, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf;
      if (p < 1) requestAnimationFrame(f);
    })(t0);
  }

  /* ================= AI DEMO TERMINAL ================= */
  let aiRan = false;
  function runAiDemo() {
    if (aiRan) return; aiRan = true;
    const out = $("#aiLog");
    const script = [
      ["ai-p", "$ ", 0], ["ai-u", "claude \"add scope-level RBAC to project-service\"\n", 1],
      ["ai-m", "\n✦ Reading project-service/src/main/java …\n", 0],
      ["ai-m", "✦ Plan:\n", 0],
      ["", "  1. Add ", 0], ["ai-k", "@PreAuthorize", 0], ["", " checks on ProjectController\n", 0],
      ["", "  2. Create ", 0], ["ai-k", "ScopeEvaluator", 0], ["", " bean (project/team scope)\n", 0],
      ["", "  3. Flyway ", 0], ["ai-k", "V7__role_scopes.sql", 0], ["", " migration\n", 0],
      ["", "  4. JUnit + Mockito tests for allow/deny paths\n", 0],
      ["ai-w", "\n? Apply changes to 6 files? ", 0], ["ai-u", "review diff first\n", 1],
      ["ai-m", "\n[me] reviewing diff… tightened null-check in ScopeEvaluator,\n", 0],
      ["ai-m", "     renamed endpoint to match API contract ✓\n", 0],
      ["ai-p", "\n$ ", 0], ["ai-u", "mvn test\n", 1],
      ["ai-ok", "[INFO] Tests run: 24, Failures: 0, Errors: 0, Skipped: 0\n", 0],
      ["ai-ok", "[INFO] BUILD SUCCESS\n", 0],
      ["ai-p", "\n$ ", 0], ["ai-u", "git commit -m \"feat(auth): scope-level RBAC\"\n", 1],
      ["ai-ok", "✔ shipped ahead of schedule. Every line reviewed by a human.\n", 0],
    ];
    if (reduceMotion) {
      script.forEach(([c, t]) => { const s = document.createElement("span"); s.className = c; s.textContent = t; out.appendChild(s); });
      return;
    }
    let i = 0;
    (function next() {
      if (i >= script.length) return;
      const [cls, text, typed] = script[i++];
      const s = document.createElement("span"); s.className = cls; out.appendChild(s);
      if (!typed) { s.textContent = text; setTimeout(next, 220); return; }
      let c = 0;
      (function type() {
        s.textContent = text.slice(0, ++c);
        if (c < text.length) setTimeout(type, 28); else setTimeout(next, 380);
      })();
    })();
  }

  /* ================= PROJECT TABS + TILT ================= */
  $$(".tab").forEach((tab) => tab.addEventListener("click", () => {
    $$(".tab").forEach((t) => t.classList.toggle("active", t === tab));
    $$("[data-panel]").forEach((p) => {
      p.hidden = p.dataset.panel !== tab.dataset.tab;
      if (!p.hidden) $$(".reveal", p).forEach((el) => el.classList.add("visible"));
    });
  }));
  if (!reduceMotion && matchMedia("(pointer: fine)").matches) {
    $$(".project").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(800px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-4px)`;
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });
  }

  /* ================= INTERACTIVE TERMINAL ================= */
  const shell = $("#shell"), body = $("#shellBody"), outEl = $("#shellOut"), input = $("#shellIn");
  const hist = []; let hIdx = 0;
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function print(html) { const d = document.createElement("div"); d.innerHTML = html; outEl.appendChild(d); body.scrollTop = body.scrollHeight; }

  const files = {
    "about.txt": "Java Full Stack Developer · 2+ yrs · OMFYS Technologies, Pune.\nI own ICMS, an incentive compensation platform, and I'm helping migrate a legacy\nmonolith to microservices with a React frontend.",
    "skills.json": '{\n  "backend":  ["Java", "Spring Boot", "Spring Security", "JPA/Hibernate", "Microservices"],\n  "frontend": ["React", "JavaScript", "HTML", "CSS"],\n  "data":     ["Oracle 11g", "MySQL", "Flyway"],\n  "tools":    ["Git", "Maven", "Jenkins", "Docker", "Postman", "Claude Code"]\n}',
    "resume.pdf": "Binary file. Try: resume",
    "contact.md": "email:    shirsathcharuli2020@gmail.com\nlinkedin: in.linkedin.com/in/charulishirsath\ngithub:   github.com/CharuliShirsath",
  };

  const cmds = {
    help: () => `<span class="t-hl">Available commands</span>
  <span class="t-k">whoami</span>       who is this?
  <span class="t-k">about</span>        short bio
  <span class="t-k">skills</span>       tech stack
  <span class="t-k">experience</span>   work history
  <span class="t-k">projects</span>     what I've built
  <span class="t-k">ai</span>           how I use AI to ship faster
  <span class="t-k">github</span>       open my GitHub
  <span class="t-k">contact</span>      get in touch
  <span class="t-k">resume</span>       download resume
  <span class="t-k">neofetch</span>     system info ;)
  <span class="t-k">ls</span> / <span class="t-k">cat &lt;file&gt;</span>   browse files
  <span class="t-k">theme</span>        toggle dark/light
  <span class="t-k">clear</span>        clear screen
<span class="t-m">tip: ↑/↓ for history, Tab to autocomplete</span>`,
    whoami: () => "charuli: Java Full Stack Developer who turns business rules into working software ☕",
    about: () => files["about.txt"],
    skills: () => `<span class="t-y">${esc(files["skills.json"])}</span>`,
    experience: () => `<span class="t-y">a7f3c21</span> <span class="t-hl">(HEAD -> main)</span> Jr. Software Engineer @ OMFYS Technologies  <span class="t-m">Oct 2024 – now</span>
<span class="t-y">3e91b0d</span> <span class="t-k">(tag: training)</span> NextGen Associate @ Wipro  <span class="t-m">May – Jul 2024</span>
<span class="t-y">1c0de42</span> <span class="t-k">(tag: certified)</span> Java Full Stack Development  <span class="t-m">2023</span>
<span class="t-y">0000001</span> <span class="t-k">(initial commit)</span> B.E. CSE, SPPU · CGPA 8.5  <span class="t-m">2018 – 2022</span>`,
    projects: () => `<span class="t-hl">work/</span>
  ├── icms/                 incentive platform · Spring Boot + React + Oracle
  ├── project-mgmt-system/  microservices · JWT · RBAC · AI-assisted
  ├── oci-ai-chatbot/       configurable OCI agents
  ├── hrms-probation/       multi-level approvals
  └── test-case-mgmt/       CRUD + full edit history
<span class="t-hl">github/</span>
  ├── <a href="https://github.com/CharuliShirsath/Microservices" target="_blank" rel="noopener">Microservices</a>          eureka · config · gateway · producer · consumer
  ├── <a href="https://github.com/CharuliShirsath/Compliance-Rule-Engine" target="_blank" rel="noopener">Compliance-Rule-Engine</a> Wipro capstone
  └── <a href="https://github.com/CharuliShirsath/modern-javascript-learning" target="_blank" rel="noopener">modern-javascript-learning</a>`,
    ai: () => `<span class="t-hl">AI-augmented workflow</span>
  plan      → I design the API contract and data model
  generate  → AI drafts scaffolding, boilerplate and tests
  review    → I check every line for correctness and security
  ship      → JUnit/Mockito/Postman checks, then CI/CD
<span class="t-ok">result: faster delivery without lowering the quality bar.</span>`,
    github: () => { open("https://github.com/CharuliShirsath", "_blank", "noopener"); return '<span class="t-ok">opening github.com/CharuliShirsath …</span>'; },
    linkedin: () => { open("https://in.linkedin.com/in/charulishirsath", "_blank", "noopener"); return '<span class="t-ok">opening LinkedIn …</span>'; },
    contact: () => esc(files["contact.md"]),
    email: () => { location.href = "mailto:shirsathcharuli2020@gmail.com"; return '<span class="t-ok">opening mail client …</span>'; },
    resume: () => { const a = document.createElement("a"); a.href = "resume.pdf"; a.download = ""; a.click(); return '<span class="t-ok">downloading resume.pdf …</span>'; },
    ls: () => Object.keys(files).map((f) => `<span class="${f.endsWith(".pdf") ? "t-err" : "t-hl"}">${f}</span>`).join("   "),
    cat: (a) => !a ? '<span class="t-err">usage: cat &lt;file&gt;</span>' : files[a] ? esc(files[a]) : `<span class="t-err">cat: ${esc(a)}: No such file or directory</span>`,
    neofetch: () => `<span class="t-hl">   ______   </span>  <span class="t-ok">charuli</span>@<span class="t-ok">portfolio</span>
<span class="t-hl">  / ____/   </span>  -----------------
<span class="t-hl"> / /        </span>  <span class="t-hl">OS</span>:      Developer OS (Pune, IN)
<span class="t-hl">/ /___      </span>  <span class="t-hl">Role</span>:    Java Full Stack Developer
<span class="t-hl">\\____/  ☕   </span>  <span class="t-hl">Uptime</span>:  2+ years in production
             <span class="t-hl">Shell</span>:   Spring Boot / React
             <span class="t-hl">DB</span>:      Oracle 11g, MySQL
             <span class="t-hl">Copilot</span>: Claude Code (human-reviewed)
             <span class="t-hl">Status</span>:  <span class="t-ok">● open to opportunities</span>`,
    theme: () => { toggleTheme(); return `theme → <span class="t-hl">${root.dataset.theme}</span>`; },
    date: () => new Date().toString(),
    echo: (a) => esc(a || ""),
    pwd: () => "/home/charuli/portfolio",
    history: () => hist.map((h, i) => `  ${i + 1}  ${esc(h)}`).join("\n"),
    sudo: (a) => a === "hire-me" || a === "hire charuli"
      ? `<span class="t-ok">[sudo] password for recruiter: ********
✔ Permission granted. Great choice!</span>
→ opening mail to shirsathcharuli2020@gmail.com …` + (setTimeout(() => (location.href = "mailto:shirsathcharuli2020@gmail.com?subject=Let's%20talk%20about%20a%20role"), 900), "")
      : `<span class="t-err">nice try 😄 Try: sudo hire-me</span>`,
    "rm": (a) => a && a.includes("-rf") ? '<span class="t-err">rm: permission denied. This portfolio is production-grade 🛡</span>' : '<span class="t-err">rm: missing operand</span>',
    exit: () => "logout… just kidding, there's more to scroll ↓",
    coffee: () => "☕ brewing… done. Productivity +42%",
    clear: () => { outEl.innerHTML = ""; return null; },
  };

  function run(raw) {
    const line = raw.trim();
    print(`<span class="p-user">charuli@portfolio</span>:<span class="p-path">~</span>$ ${esc(line)}`);
    if (!line) return;
    hist.push(line); hIdx = hist.length;
    const [cmd, ...rest] = line.split(/\s+/);
    const fn = cmds[cmd.toLowerCase()];
    if (!fn) return print(`<span class="t-err">command not found: ${esc(cmd)}</span>. Type <span class="t-hl">help</span>.`);
    const res = fn(rest.join(" "));
    if (res !== null && res !== undefined && res !== "") print(res);
  }

  print(`<span class="t-m">Last login: ${new Date().toDateString()} on ttys001</span>
Welcome to <span class="t-hl">charuli-portfolio v2.0</span>. Type <span class="t-k">help</span> to get started.`);

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { run(input.value); input.value = ""; }
    else if (e.key === "ArrowUp") { if (hIdx > 0) input.value = hist[--hIdx]; e.preventDefault(); }
    else if (e.key === "ArrowDown") { hIdx = Math.min(hist.length, hIdx + 1); input.value = hist[hIdx] || ""; e.preventDefault(); }
    else if (e.key === "Tab") {
      e.preventDefault();
      const v = input.value.trim().toLowerCase();
      const m = Object.keys(cmds).filter((k) => k.startsWith(v));
      if (m.length === 1) input.value = m[0] + " ";
      else if (m.length > 1) print(m.join("   "));
    } else if (e.key === "l" && e.ctrlKey) { e.preventDefault(); outEl.innerHTML = ""; }
  });
  shell.addEventListener("click", () => input.focus({ preventScroll: true }));
  window.addEventListener("keydown", (e) => {
    if (e.key === "/" && !/input|textarea/i.test(document.activeElement.tagName) && boot.classList.contains("done")) {
      e.preventDefault();
      $("#terminal").scrollIntoView();
      setTimeout(() => input.focus({ preventScroll: true }), 400);
    }
  });

  /* ================= MISC ================= */
  $("#year").textContent = new Date().getFullYear();
  console.log("%c</> Hey developer 👋", "color:#22d3ee;font:bold 16px monospace");
  console.log("%cLike what you see? Let's talk → shirsathcharuli2020@gmail.com", "color:#a78bfa;font:12px monospace");
})();
