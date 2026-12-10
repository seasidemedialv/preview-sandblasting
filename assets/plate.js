/* Home signature: the steel plate before (rust grade A-D, drawn) and after (blasted, Sa 2,5). No dependencies.
   Without JS the page shows grade C. With JS the pits and flakes are drawn from a seed, the grade radios (and the small
   phone buttons above the form) switch the left half, and ONLY a user choice writes "Rust grade X" into the hero form
   and sets the service; nothing is written into the form on load. */
(() => {
  "use strict";
  const fig = document.querySelector(".plate");
  if (!fig) return;
  const NS = "http://www.w3.org/2000/svg";
  const rng = (seed) => () => {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const el = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const spec = { A: { pits: 0, flakes: 0, seed: 101 }, B: { pits: 30, flakes: 0, seed: 202 }, C: { pits: 110, flakes: 14, seed: 303 }, D: { pits: 340, flakes: 30, seed: 404 } };
  for (const g of Object.keys(spec)) {
    const s = spec[g], r = rng(s.seed), host = fig.querySelector(".g" + g + " .pits");
    if (!host) continue;
    for (let i = 0; i < s.pits; i++) {
      const x = 14 + r() * 378, y = 10 + r() * 250, rad = g === "D" ? 1 + r() * r() * 5.5 : 0.8 + r() * r() * 3;
      if (rad > 2.3) host.appendChild(el("circle", { class: "pitrim", cx: (x + 0.9).toFixed(1), cy: (y + 0.9).toFixed(1), r: rad.toFixed(1), opacity: ".28" }));
      host.appendChild(el("circle", { class: "pit", cx: x.toFixed(1), cy: y.toFixed(1), r: rad.toFixed(1), opacity: (0.45 + r() * 0.4).toFixed(2) }));
    }
    for (let i = 0; i < s.flakes; i++) {
      const x = 24 + r() * 350, y = 18 + r() * 230, rr = 7 + r() * (g === "D" ? 22 : 16), k = 5 + Math.floor(r() * 3), a = r() * 6.28;
      let d = "";
      for (let j = 0; j < k; j++) {
        const ang = a + (j * 6.2832) / k, ra = rr * (0.55 + r() * 0.6);
        d += (j ? "L" : "M") + (x + Math.cos(ang) * ra).toFixed(1) + " " + (y + Math.sin(ang) * ra * 0.7).toFixed(1);
      }
      d += "Z";
      host.appendChild(el("path", { class: "flakesh", d, transform: "translate(2.5 3)", opacity: ".4" }));
      host.appendChild(el("path", { class: "flake", d, opacity: ".9" }));
    }
  }
  fig.classList.add("is-live");
  const tag = fig.querySelector("[data-tag-l]"), radios = fig.querySelectorAll("input[name=grade]");
  const quick = document.querySelectorAll(".qgrade");
  const form = document.getElementById("forma");
  const show = (g) => {
    fig.querySelectorAll(".pdist").forEach((n) => { n.style.opacity = n.getAttribute("data-g") === g ? "1" : "0"; });
    if (tag) tag.textContent = fig.dataset.before + " " + g;
    radios.forEach((r) => { r.checked = r.value === g; });
    quick.forEach((b) => b.setAttribute("aria-pressed", b.dataset.g === g ? "true" : "false"));
  };
  const writeForm = (g) => {
    if (!form) return;
    const sel = form.querySelector("[name=service]"), sit = form.querySelector("[name=description]");
    if (sel && fig.dataset.svc) {
      const o = [...sel.options].find((x) => x.text === fig.dataset.svc);
      if (o) sel.value = o.value || o.text;
    }
    if (sit) {
      const esc = fig.dataset.line.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp("^" + esc + " [A-D]$", "m"), line = fig.dataset.line + " " + g;
      sit.value = re.test(sit.value) ? sit.value.replace(re, line) : (sit.value ? line + "\n" + sit.value : line);
    }
  };
  const pick = (g) => { show(g); writeForm(g); };
  radios.forEach((r) => r.addEventListener("change", () => { if (r.checked) pick(r.value); }));
  quick.forEach((b) => b.addEventListener("click", () => pick(b.dataset.g)));
  const quickBox = document.querySelector(".quick");
  if (quickBox) quickBox.hidden = false;
  show("C");
})();
