/* FOREVYE ID — lambanın aydınlattığı duvardaki mantar pano ve eylem kıvılcımları */
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let APPS = [
    { id: "sanal-banka", name: "Nexus Banka", x: 62, y: 70, r: -5 },
    { id: "mikro-klima", name: "Mikro-Klima", x: 298, y: 82, r: 4 },
    { id: "nexus-pass", name: "Nexus Pass", x: 96, y: 262, r: 3 },
    { id: "yakinda", name: "Yakında", x: 286, y: 250, r: -3, soon: true }
  ];
  const fallbackApps = APPS.slice();
  function arrangeApps(list) {
    const usable = (list || []).filter(a => a && (a.id || a.appId) && !a.soon).map(a => ({ ...a, id: String(a.id || a.appId), name: String(a.displayName || a.name || a.title || a.id || a.appId) }));
    if (!usable.length) return fallbackApps.slice();
    const center = { x: 180, y: 166 }, radiusX = 112, radiusY = 104;
    return usable.map((a, i) => { const ang = -Math.PI/2 + (Math.PI*2*i/usable.length); return { ...a, x: Math.round(center.x + Math.cos(ang)*radiusX), y: Math.round(center.y + Math.sin(ang)*radiusY), r: Math.round(Math.sin(ang)*5) }; });
  }
  const C = { x: 180, y: 166 };
  const art = (a, x, y) => {
    const svg = a.soon ? `<svg viewBox="0 0 48 48"><rect width="48" height="48" fill="#3a3630"/><path d="M24 15v18M15 24h18" stroke="#a89f8c" stroke-width="2.4" stroke-linecap="round"/></svg>`
      : (window.FID_ART ? window.FID_ART({ id: a.id, name: a.name }) : "");
    return svg.replace("<svg ", `<svg x="${x}" y="${y}" width="34" height="34" `);
  };
  const pin = (x, y) => `<g class="pin"><ellipse cx="${x + 2}" cy="${y + 3}" rx="4.5" ry="2" fill="rgba(0,0,0,.35)"/><circle cx="${x}" cy="${y}" r="5" fill="#c8402f"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="1.6" fill="#f3a597"/></g>`;
  const note = (a, i) => `<g class="note" style="--d:${0.35 + i * 0.15}s" transform="translate(${a.x} ${a.y}) rotate(${a.r})">
      <rect x="-42" y="-30" width="84" height="66" rx="2" fill="${a.soon ? "#e8e1d0" : "#f5efe2"}"/><rect x="-42" y="-30" width="84" height="66" rx="2" fill="none" stroke="rgba(0,0,0,.08)"/>
      <clipPath id="nc${i}"><rect x="-17" y="-22" width="34" height="34" rx="8"/></clipPath><g clip-path="url(#nc${i})">${art(a, -17, -22)}</g>
      <text y="27" text-anchor="middle" font-size="9.5" font-weight="600" fill="#2a2520">${a.name}</text>${pin(0, -30)}</g>`;
  const thread = (a, i) => {
    const mx = (C.x + a.x) / 2, my = Math.max(C.y, a.y - 30) + 26;
    return `<path class="thread" style="--d:${0.9 + i * 0.18}s" d="M${C.x} ${C.y - 34} Q${mx} ${my} ${a.x} ${a.y - 30}" pathLength="1"/>`;
  };
  const board = () => `<svg viewBox="0 0 360 320" class="board-svg" role="img" aria-label="FOREVYE ID'ye bağlı uygulamalar panosu">
    <defs><filter id="cork"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="7"/><feColorMatrix values="0 0 0 0 .62  0 0 0 0 .44  0 0 0 0 .26  0 0 0 1.6 -.55"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    <radialGradient id="corkLight" cx="88%" cy="96%" r="95%"><stop offset="0" stop-color="#ffd58c" stop-opacity=".28"/><stop offset=".55" stop-color="#000" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity=".62"/></radialGradient></defs>
    <rect x="2" y="2" width="356" height="316" rx="6" fill="#5b3f22" stroke="#3a2814" stroke-width="4"/><rect x="8" y="8" width="344" height="304" rx="3" fill="#b98a55"/><rect x="8" y="8" width="344" height="304" rx="3" fill="#b98a55" filter="url(#cork)"/>
    ${APPS.map(thread).join("")}
    <g class="note core" style="--d:.15s" transform="translate(${C.x} ${C.y}) rotate(-1.5)"><rect x="-52" y="-34" width="104" height="68" rx="9" fill="#1c1a17"/><rect x="-52" y="-34" width="104" height="68" rx="9" fill="none" stroke="#e0a85a" stroke-opacity=".6"/>
      <rect x="-40" y="-22" width="22" height="22" rx="6" fill="#e0a85a"/><path d="M-34-16h10M-34-16v12M-34-10h7" stroke="#1d1407" stroke-width="2" fill="none" stroke-linecap="round"/>
      <text x="-12" y="-7" font-size="11" font-weight="700" fill="#f3cf92">FOREVYE ID</text><text x="-40" y="16" font-size="8" fill="#b9ad98">Tek hesap · tüm uygulamalar</text>${pin(0, -34)}</g>
    ${APPS.map(note).join("")}<rect x="8" y="8" width="344" height="304" rx="3" fill="url(#corkLight)" pointer-events="none"/></svg>`;

  function mount() {
    const shell = document.querySelector(".shell");
    let wall = document.querySelector(".cork-wall");
    const onApps = location.hash.indexOf("/uygulamalar") > -1;
    document.body.classList.toggle("apps-board-active", !!shell && onApps);
    if (!shell || !onApps) { if (wall) wall.remove(); document.querySelectorAll(".cork-inline").forEach(n => n.remove()); return; }
    if (!wall) { wall = document.createElement("aside"); wall.className = "cork-wall"; wall.setAttribute("aria-hidden", "true"); wall.innerHTML = board(); document.body.appendChild(wall); }
    const main = shell.querySelector("main");
    if (main && !main.querySelector(".cork-inline")) {
      const box = document.createElement("div"); box.className = "cork-inline"; box.innerHTML = board();
      const h = main.querySelector("h1 + p") || main.querySelector("h1"); if (h) h.after(box);
    }
  }
  async function refreshCatalog() {
    try {
      const api = window.FID && window.FID.api; if (!api || !api.apps) return;
      const result = await api.apps({ page: 1, pageSize: 1000 });
      const list = Array.isArray(result) ? result : (result.items || result.apps || []);
      APPS = arrangeApps(list);
      const wall = document.querySelector(".cork-wall"); if (wall) wall.innerHTML = board();
      document.querySelectorAll(".cork-inline").forEach(box => box.innerHTML = board());
    } catch (_) { /* API erişilemiyorsa mevcut pano düzeni kalır */ }
  }
  new MutationObserver(mount).observe(document.getElementById("app"), { childList: true });
  window.addEventListener("hashchange", mount);
  mount();
  refreshCatalog();

  /* Kıvılcım: birincil eylemlerde amber parçacık patlaması */
  function burst(x, y, n) {
    if (reduce) return;
    const host = document.createElement("div"); host.className = "burst"; host.style.left = x + "px"; host.style.top = y + "px";
    for (let i = 0; i < n; i++) {
      const s = document.createElement("i"), a = (Math.PI * 2 * i) / n + Math.random() * 0.5, d = 38 + Math.random() * 46;
      s.style.setProperty("--x", Math.cos(a) * d + "px"); s.style.setProperty("--y", Math.sin(a) * d + "px");
      s.style.setProperty("--s", (0.5 + Math.random() * 0.8).toFixed(2)); s.style.animationDelay = Math.random() * 60 + "ms";
      host.appendChild(s);
    }
    const ring = document.createElement("b"); host.appendChild(ring);
    document.body.appendChild(host); setTimeout(() => host.remove(), 900);
  }
  window.FID_BURST = burst;
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".btn.pri, .app-icon, #cpid");
    if (!b || b.disabled) return;
    const r = b.getBoundingClientRect();
    burst(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2, b.classList.contains("pri") ? 16 : 10);
  });
  const t = document.getElementById("toast");
  if (t) new MutationObserver(() => { if (t.classList.contains("show")) { const r = t.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 12); } }).observe(t, { attributes: true, attributeFilter: ["class"] });
})();
