(function () {
  var nav = document.querySelector('.site-nav');
  var toggle = document.querySelector('.nav-toggle');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Nav background after scrolling
  function onScroll() {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 12);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
        document.body.classList.remove('nav-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  // Blueprint: draws itself once, then becomes interactive
  var wrap = document.querySelector('[data-bp]');
  if (wrap) {
    var bp = wrap.querySelector('.blueprint');
    var items = Array.prototype.slice.call(bp.querySelectorAll('.bp-item'));
    var keys = items.map(function (el) { return el.getAttribute('data-k'); });
    var pulse = bp.querySelector('.bp-pulse');
    var active = null, cycleTimer = null, resumeTimer = null, idx = 0, t0 = 0;

    bp.querySelectorAll('.draw').forEach(function (el) {
      if (el.getTotalLength) el.style.setProperty('--len', Math.ceil(el.getTotalLength()) + 1);
    });
    requestAnimationFrame(function () { bp.classList.add('is-drawn'); });

    function setActive(k) {
      active = k;
      wrap.setAttribute('data-active', k);
      wrap.classList.add('has-active');
      items.forEach(function (el) {
        el.setAttribute('aria-pressed', el.getAttribute('data-k') === k ? 'true' : 'false');
      });
      t0 = performance.now();
    }

    function startCycle() {
      if (reduce) return;
      stopCycle();
      cycleTimer = setInterval(function () {
        idx = (idx + 1) % keys.length;
        setActive(keys[idx]);
      }, 3200);
    }
    function stopCycle() { clearInterval(cycleTimer); cycleTimer = null; clearTimeout(resumeTimer); }

    function pick(el) {
      stopCycle();
      idx = keys.indexOf(el.getAttribute('data-k'));
      setActive(keys[idx]);
    }

    // Same destination as the caption link under the drawing
    function open(el) {
      var k = el.getAttribute('data-k');
      var link = wrap.querySelector('[data-cap="' + k + '"] a');
      if (link) window.location.href = link.getAttribute('href');
    }

    items.forEach(function (el) {
      el.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') pick(el); });
      el.addEventListener('focus', function () { pick(el); });
      // Mouse: hovering already selected it, so a click opens the details.
      // Touch: the first tap selects, a second tap opens.
      var wasSelected = false;
      el.addEventListener('pointerdown', function () {
        wasSelected = active === el.getAttribute('data-k') && !cycleTimer;
      });
      el.addEventListener('click', function () {
        if (wasSelected) open(el); else pick(el);
        wasSelected = false;
      });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(el); }
      });
    });
    wrap.addEventListener('pointerleave', function () {
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(startCycle, 2500);
    });

    // Crane hook: follows the pointer along the jib and lowers to the selected floor
    var cable = document.getElementById('bp-cable');
    var box = document.getElementById('bp-box');
    var floorY = { web: 180, lead: 220, ai: 300, tools: 380 };
    var hx = 150, hy = 96, tx = 150;
    function placeHook() {
      cable.setAttribute('x1', hx); cable.setAttribute('x2', hx); cable.setAttribute('y2', hy);
      box.setAttribute('x', hx - 10); box.setAttribute('y', hy);
    }
    if (cable && box) {
      bp.addEventListener('pointermove', function (e) {
        var r = bp.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width * 520;
        tx = Math.max(84, Math.min(206, x));
      });
      bp.addEventListener('pointerleave', function () { tx = 150; });
    }

    // Signal travelling from the building to the active node
    function tick(now) {
      if (cable && box) {
        var ty = active ? floorY[active] - 16 : 96;
        if (reduce) { hx = tx; hy = ty; } else { hx += (tx - hx) * 0.08; hy += (ty - hy) * 0.06; }
        placeHook();
      }
      if (active) {
        var path = document.getElementById('lk-' + active);
        if (path && path.getTotalLength) {
          var len = path.getTotalLength();
          var p = ((now - t0) % 1600) / 1600;
          var pt = path.getPointAtLength(len * (reduce ? 1 : p));
          pulse.setAttribute('cx', pt.x);
          pulse.setAttribute('cy', pt.y);
        }
      }
      if (!reduce) requestAnimationFrame(tick);
    }

    setTimeout(function () {
      setActive(keys[0]);
      if (reduce) tick(performance.now()); else { requestAnimationFrame(tick); startCycle(); }
    }, reduce ? 0 : 2600);
  }

  // Reveal once on entering the viewport
  var reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  reveals.forEach(function (el) { io.observe(el); });
})();
