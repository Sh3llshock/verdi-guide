(function () {
  var GROWTH = 78;
  var bar = document.getElementById('ringBar');
  var glow = document.getElementById('ringGlow');
  var pct = document.getElementById('pct');
  var C = 2 * Math.PI * 108;

  [bar, glow].forEach(function (c) {
    c.style.strokeDasharray = C;
    c.style.strokeDashoffset = C;
  });

  function animateRing() {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var dur = reduce ? 0 : 1400, t0 = null;
    function step(t) {
      if (t0 === null) t0 = t;
      var p = dur ? Math.min(1, (t - t0) / dur) : 1;
      var e = 1 - Math.pow(1 - p, 3);
      var v = GROWTH * e;
      var off = C * (1 - v / 100);
      bar.style.strokeDashoffset = off;
      glow.style.strokeDashoffset = off;
      pct.textContent = Math.round(v);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  setTimeout(animateRing, 250);

  // harvest banner
  var h = document.getElementById('harvest');
  var steps = document.getElementById('steps');
  h.addEventListener('click', function () {
    var open = h.getAttribute('aria-expanded') !== 'true';
    h.setAttribute('aria-expanded', open);
    steps.classList.toggle('open', open);
  });

  // tabs
  var tabs = document.querySelectorAll('.tab');
  var screen = document.querySelector('.screen');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var name = tab.dataset.view;
      tabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('active', on);
        if (on) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
      });
      document.querySelectorAll('.view').forEach(function (v) {
        v.classList.toggle('active', v.id === 'view-' + name);
      });
      screen.scrollTop = 0;
      if (name === 'home') animateRing();
      if (history.replaceState) history.replaceState(null, '', name === 'home' ? location.pathname : '#' + name);
    });
  });
  var start = location.hash.slice(1);
  if (start) {
    var t = document.querySelector('.tab[data-view="' + start + '"]');
    if (t) t.click();
  }

  // pot illustrations
  var pot = '<svg viewBox="0 0 60 74" aria-hidden="true">' +
    '<g fill="#8fb88a" stroke="#6f9c6a" stroke-width=".8">' +
    '<path d="M30 46 C22 40 14 38 10 30 C18 28 26 34 30 46Z"/>' +
    '<path d="M30 46 C38 40 46 38 50 30 C42 28 34 34 30 46Z"/>' +
    '<path d="M30 40 C24 32 22 22 26 14 C32 20 33 30 30 40Z"/>' +
    '<path d="M30 40 C36 32 38 22 34 14 C28 20 27 30 30 40Z" fill="#a3c79e"/>' +
    '<path d="M30 30 C27 24 27 16 30 8 C33 16 33 24 30 30Z" fill="#b5d4b0"/>' +
    '</g><path d="M30 48 V40" stroke="#6f9c6a" stroke-width="1.4"/>' +
    '<path d="M14 48 H46 L42 70 Q41 72 39 72 H21 Q19 72 18 70Z" fill="#f2f2ee" stroke="#d6d8d2"/>' +
    '<rect x="13" y="46" width="34" height="5" rx="2.5" fill="#fff" stroke="#d6d8d2"/></svg>';
  document.querySelectorAll('.pot-img').forEach(function (el, i) {
    el.innerHTML = pot;
    if (i === 3) el.firstChild.style.transform = 'scale(.85)';
    el.firstChild.style.transformOrigin = 'bottom center';
  });
})();
