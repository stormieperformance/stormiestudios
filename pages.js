// Shared by the inner pages: films that play while visible, the bolt compare, counting numbers.
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function inView(el, fn, th) { new IntersectionObserver(function (es) { es.forEach(function (e) { fn(e.isIntersecting); }); }, { threshold: th || 0.35 }).observe(el); }

  document.querySelectorAll('video[data-film]').forEach(function (v) {
    var b = document.createElement('button'), off = still, seen = false;
    b.type = 'button'; b.className = 'vp';
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="vp-a" d="M7 5h4v14H7zM13 5h4v14h-4z"/><path class="vp-b" d="M8 4.5v15l12-7.5z"/></svg>';
    v.parentNode.appendChild(b);
    function go() { b.classList.toggle('is-off', off); b.setAttribute('aria-label', off ? 'Play film' : 'Pause film'); if (seen && !off) v.play().catch(function () {}); else v.pause(); }
    b.addEventListener('click', function () { off = !off; go(); });
    inView(v, function (s) { seen = s; go(); }, 0.25); go();
  });
  // Films with a Swedish and an English version follow the page language.
  window.pagesLang = function (lang) {
    var l = lang === 'sv' ? 'sv' : 'en';
    document.querySelectorAll('video[data-film]').forEach(function (v) {
      var src = v.getAttribute('src').replace(/-(en|sv)\.mp4/, '-' + l + '.mp4');
      if (v.getAttribute('src') === src) return;
      v.poster = v.getAttribute('poster').replace(/-(en|sv)\.jpg/, '-' + l + '.jpg');
      var on = !v.paused; v.src = src; if (on) v.play().catch(function () {});
    });
  };

  document.querySelectorAll('.cmp').forEach(function (box) {
    var inn = box.querySelector('.cmp-in'), range = box.querySelector('.cmp-range'), sweep = 0;
    function set(v) { inn.style.setProperty('--x', v); }
    function stop() { cancelAnimationFrame(sweep); }
    range.addEventListener('input', function () { stop(); set(range.value); });
    box.addEventListener('pointerdown', stop);
    if (!still) new IntersectionObserver(function (es, o) {
      if (!es[0].isIntersecting) return; o.disconnect();
      var t0 = performance.now(), stops = [64, 16, 90, 64];
      (function step(t) {
        var u = Math.max(0, t - t0 - 300) / 1150, k = Math.min(2, Math.floor(u)), f = Math.min(1, u - k), e = f < 0.5 ? 4 * f * f * f : 1 - Math.pow(-2 * f + 2, 3) / 2, v = stops[k] + (stops[k + 1] - stops[k]) * e;
        set(v.toFixed(2)); range.value = v; if (u < 3) sweep = requestAnimationFrame(step);
      })(t0);
    }, { threshold: 0.5 }).observe(box);
    var tabs = [].slice.call(box.parentNode.querySelectorAll('.cmp-tabs button'));
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        stop(); tabs.forEach(function (o) { o.setAttribute('aria-pressed', o === t); });
        box.querySelectorAll('[data-pair]').forEach(function (e) { e.hidden = e.dataset.pair !== t.dataset.show; });
        range.value = 64; inn.style.removeProperty('--x'); box.classList.remove('strike'); void box.offsetWidth; box.classList.add('strike');
      });
    });
  });

  document.querySelectorAll('[data-count]').forEach(function (el) {
    if (still) return; var to = +el.dataset.count, done = false;
    inView(el, function (s) {
      if (!s || done) return; done = true; var t0 = performance.now();
      (function step(t) { var u = Math.min(1, Math.max(0, t - t0) / 1300); el.textContent = Math.round(to * (1 - Math.pow(1 - u, 4))); if (u < 1) requestAnimationFrame(step); })(t0);
    }, 0.6);
  });
})();
