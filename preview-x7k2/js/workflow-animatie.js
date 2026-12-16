/* Workflow-animatie in de hero: loopt één keer, alleen vanaf 1280 px breed */
(function () {
  var host = document.getElementById("wl-flow");
  if (!host || window.getComputedStyle(host).display === "none") return;

  var ICONS = {
    webhook: '<circle cx="0" cy="-11" r="6"/><circle cx="-12" cy="10" r="6"/><circle cx="12" cy="10" r="6"/><path d="M-3,-5.5 L-9,4.5 M-6,10 H6 M3,-5.5 L9,4.5"/>',
    edit: '<text x="0" y="10" text-anchor="middle" class="wl-api">API</text>',
    agent: '<rect x="-15" y="-6" width="30" height="20" rx="8"/><path d="M0,-6 V-12"/><circle cx="0" cy="-15" r="3"/><circle class="wl-solid" cx="-6" cy="4" r="2.6"/><circle class="wl-solid" cx="6" cy="4" r="2.6"/>',
    model: '<path d="M0,-16 C2,-4 4,-2 16,0 C4,2 2,4 0,16 C-2,4 -4,2 -16,0 C-4,-2 -2,-4 0,-16 Z"/>',
    web: '<g transform="scale(1.5)"><circle cx="0" cy="0" r="18"/><ellipse cx="0" cy="0" rx="8" ry="18"/><path d="M-15,-10 H15 M-15,10 H15"/><rect x="-21" y="-6" width="42" height="12" rx="3" class="wl-fill-node"/><text x="0" y="3.4" text-anchor="middle">www</text></g>',
    email: '<rect x="-16" y="-11" width="32" height="22" rx="3"/><path d="M-15,-9 L0,3 L15,-9"/>'
  };
  var NODES = [
    { id: "webhook", shape: "trigger", x: 20,  y: 160, w: 100, h: 100 },
    { id: "edit",    shape: "square",  x: 210, y: 160, w: 100, h: 100 },
    { id: "agent",   shape: "wide",    x: 400, y: 160, w: 220, h: 100, inner: "AI Agent", ix: 40 },
    { id: "web",     shape: "square",  x: 460, y: 0,   w: 100, h: 100 },
    { id: "model",   shape: "circle",  cx: 510, cy: 365, r: 42 },
    { id: "email",   shape: "square",  x: 720, y: 160, w: 100, h: 100 }
  ];
  var LINKS = [
    { id: "we", d: "M120,210 H210", a: [120,210], b: [210,210] },
    { id: "ea", d: "M310,210 H400", a: [310,210], b: [400,210] },
    { id: "am", d: "M510,260 V323", a: [510,260], b: [510,323], dashed: true },
    { id: "aw", d: "M510,160 V100", a: [510,160], b: [510,100], dashed: true },
    { id: "ap", d: "M620,210 H720", a: [620,210], b: [720,210] }
  ];

  function triggerPath(x, y, w, h) {
    var rl = 42, rr = 10;
    return "M" + (x + rl) + "," + y + " H" + (x + w - rr) + " Q" + (x + w) + "," + y + " " + (x + w) + "," + (y + rr) +
      " V" + (y + h - rr) + " Q" + (x + w) + "," + (y + h) + " " + (x + w - rr) + "," + (y + h) +
      " H" + (x + rl) + " Q" + x + "," + (y + h) + " " + x + "," + (y + h - rl) +
      " V" + (y + rl) + " Q" + x + "," + y + " " + (x + rl) + "," + y + " Z";
  }

  var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 420" role="img" aria-label="Animatie van een automatisering: een aanvraag komt binnen, de gegevens worden klaargezet, een AI-agent verwerkt ze met een AI-model en de website, en het resultaat wordt per e-mail verstuurd.">';
  LINKS.forEach(function (k) {
    s += '<path class="wl-link' + (k.dashed ? " wl-dashed" : "") + '" data-l="' + k.id + '" d="' + k.d + '"/>';
    if (!k.dashed) s += '<path class="wl-trail" data-t="' + k.id + '" d="' + k.d + '"/>';
  });
  NODES.forEach(function (n) {
    var cx, cy;
    s += '<g class="wl-node" data-n="' + n.id + '">';
    if (n.shape === "circle") {
      s += '<circle class="wl-shape" cx="' + n.cx + '" cy="' + n.cy + '" r="' + n.r + '"/>';
      cx = n.cx; cy = n.cy;
    } else if (n.shape === "trigger") {
      s += '<path class="wl-shape" d="' + triggerPath(n.x, n.y, n.w, n.h) + '"/>';
      cx = n.x + n.w / 2; cy = n.y + n.h / 2;
    } else {
      s += '<rect class="wl-shape" x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="' + n.h + '" rx="10"/>';
      cx = n.x + n.w / 2; cy = n.y + n.h / 2;
    }
    if (n.inner) {
      s += '<g class="wl-icon" transform="translate(' + (n.x + n.ix) + ',' + cy + ')">' + ICONS[n.id] + '</g>';
      s += '<text class="wl-inner" x="' + (n.x + n.ix + 30) + '" y="' + (cy + 8) + '">' + n.inner + '</text>';
    } else {
      s += '<g class="wl-icon" transform="translate(' + cx + ',' + cy + ')">' + ICONS[n.id] + '</g>';
    }
    s += '</g>';
  });
  LINKS.forEach(function (k) {
    s += '<circle class="wl-handle" cx="' + k.a[0] + '" cy="' + k.a[1] + '" r="5"/>';
    s += '<circle class="wl-handle" cx="' + k.b[0] + '" cy="' + k.b[1] + '" r="5"/>';
  });
  s += '<circle class="wl-pulse" r="6" cx="0" cy="0"/></svg>';
  host.innerHTML = s;

  function q(sel) { return host.querySelector(sel); }
  function node(id) { return q('[data-n="' + id + '"]'); }
  function on(id) { node(id).classList.add("wl-on"); }
  var pulse = q(".wl-pulse");

  host.querySelectorAll(".wl-trail").forEach(function (t) {
    var len = t.getTotalLength();
    t.style.strokeDasharray = len;
    t.style.strokeDashoffset = len;
  });

  var ids = ["webhook", "edit", "agent", "web", "model", "email"];

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    host.querySelectorAll(".wl-node, .wl-link, .wl-handle").forEach(function (el) { el.classList.add("wl-in"); });
    ids.forEach(on);
    host.querySelectorAll(".wl-trail").forEach(function (t) { t.style.strokeDashoffset = 0; });
    host.querySelectorAll(".wl-dashed").forEach(function (l) { l.classList.add("wl-lit"); });
    return;
  }

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function move(id, dur, reverse) {
    var path = q('[data-l="' + id + '"]'), trail = q('[data-t="' + id + '"]');
    var len = path.getTotalLength();
    pulse.style.opacity = 1;
    return new Promise(function (res) {
      var start = null;
      function frame(ts) {
        if (start === null) start = ts;
        var t = Math.min((ts - start) / dur, 1);
        var e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        var p = path.getPointAtLength(reverse ? len * (1 - e) : len * e);
        pulse.setAttribute("cx", p.x);
        pulse.setAttribute("cy", p.y);
        if (trail && !reverse) trail.style.strokeDashoffset = len * (1 - e);
        if (t < 1) requestAnimationFrame(frame);
        else { pulse.style.opacity = 0; if (!trail) path.classList.add("wl-lit"); res(); }
      }
      requestAnimationFrame(frame);
    });
  }

  (async function () {
    var order = ["webhook", "edit", "agent", "model", "web", "email"];
    for (var i = 0; i < order.length; i++) { node(order[i]).classList.add("wl-in"); await sleep(180); }
    host.querySelectorAll(".wl-link, .wl-handle").forEach(function (el) { el.classList.add("wl-in"); });
    await sleep(500);
    on("webhook");  await sleep(500);
    await move("we", 900, false);
    on("edit");     await sleep(450);
    await move("ea", 900, false);
    on("agent");    await sleep(450);
    await move("am", 650, false);
    on("model");    await sleep(600);
    await move("am", 650, true);
    await sleep(300);
    await move("aw", 650, false);
    on("web");      await sleep(600);
    await move("aw", 650, true);
    await sleep(300);
    await move("ap", 900, false);
    on("email");
  })();
})();
