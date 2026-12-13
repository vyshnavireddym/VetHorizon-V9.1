(function () {
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* theme (dark by default) */
  var themeBtns = [].slice.call(document.querySelectorAll('[data-theme-choice]'));
  function setTheme(t) {
    root.dataset.theme = t;
    try { localStorage.setItem('vh-theme', t); } catch (e) {}
    themeBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.themeChoice === t)); });
  }
  setTheme(root.dataset.theme || 'dark');
  themeBtns.forEach(function (b) { b.addEventListener('click', function () { setTheme(b.dataset.themeChoice); }); });

  /* mobile menu */
  var menu = document.getElementById('menu'), nav = document.getElementById('nav');
  if (menu && nav) {
    menu.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
    });
  }

  /* back to top + year */
  var top = document.getElementById('top');
  if (top) top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
  [].forEach.call(document.querySelectorAll('[data-year]'), function (el) { el.textContent = new Date().getFullYear(); });

  /* scroll reveal */
  var rv = [].slice.call(document.querySelectorAll('.rv'));
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    rv.forEach(function (el) { io.observe(el); });
  } else { rv.forEach(function (el) { el.classList.add('show'); }); }

  /* 3D tilt on pointer devices */
  if (!reduce && matchMedia('(hover:hover)').matches) {
    [].forEach.call(document.querySelectorAll('[data-tilt]'), function (el) {
      var host = el.closest('.stage') || el;
      host.addEventListener('pointermove', function (e) {
        var r = host.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = 'rotateY(' + (x * 22) + 'deg) rotateX(' + (-y * 22) + 'deg)';
      });
      host.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }


  /* parallax + tap pop + sparks (mouse and touch) */
  var NS = 'http://www.w3.org/2000/svg';
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function spawn(host, x, y) {
    if (host.querySelectorAll('.spark').length > 14) return;
    var r = host.getBoundingClientRect(), names = ['paw', 'leaf', 'heartbeat', 'droplet', 'dna', 'cow'];
    for (var i = 0; i < 4; i++) {
      var s = document.createElementNS(NS, 'svg'), u = document.createElementNS(NS, 'use');
      s.setAttribute('class', 'art spark'); s.setAttribute('aria-hidden', 'true');
      u.setAttribute('href', '#' + names[Math.floor(Math.random() * names.length)]);
      s.appendChild(u);
      s.style.left = (x - r.left) + 'px'; s.style.top = (y - r.top) + 'px';
      s.style.setProperty('--dx', rnd(-70, 70) + 'px'); s.style.setProperty('--rot', rnd(-45, 45) + 'deg');
      s.style.animationDelay = (i * 0.07) + 's';
      s.addEventListener('animationend', function () { this.remove(); });
      host.appendChild(s);
    }
  }
  [].forEach.call(document.querySelectorAll('[data-parallax]'), function (host) {
    var zone = host.closest('.hero') || host;
    function set(cx, cy) {
      var r = host.getBoundingClientRect();
      var x = Math.max(-1, Math.min(1, ((cx - r.left) / r.width - 0.5) * 2));
      var y = Math.max(-1, Math.min(1, ((cy - r.top) / r.height - 0.5) * 2));
      host.style.setProperty('--px', x.toFixed(3)); host.style.setProperty('--py', y.toFixed(3));
    }
    function reset() { host.style.setProperty('--px', 0); host.style.setProperty('--py', 0); }
    if (!reduce) {
      zone.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') set(e.clientX, e.clientY); });
      zone.addEventListener('pointerleave', reset);
      ['touchstart', 'touchmove'].forEach(function (t) {
        host.addEventListener(t, function (e) { var p = e.touches[0]; if (p) set(p.clientX, p.clientY); }, { passive: true });
      });
      host.addEventListener('touchend', function () { setTimeout(reset, 600); });
      host.addEventListener('pointerdown', function (e) {
        var o = e.target.closest('.orb');
        if (o) { o.classList.remove('pop'); void o.offsetWidth; o.classList.add('pop'); }
        if (host.hasAttribute('data-burst')) spawn(host, e.clientX, e.clientY);
      });
    }
  });

  /* cursor / touch spotlight on cards and the form */
  if (!reduce) {
    document.addEventListener('pointermove', function (e) {
      var c = e.target.closest && e.target.closest('.card,.enquiry');
      if (!c) return;
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  /* 3D DNA helix */
  [].forEach.call(document.querySelectorAll('[data-helix]'), function (h) {
    var n = 15, gap = 20;
    for (var i = 0; i < n; i++) {
      var r = document.createElement('div');
      r.className = 'rung';
      r.style.transform = 'translate(0,' + (i * gap) + 'px) rotateY(' + (i * 26) + 'deg)';
      r.innerHTML = '<i></i><b></b><i></i>';
      h.appendChild(r);
    }
  });

  /* "Why One Health inspires me" dialog */
  var why = document.getElementById('why'), whyOpen = document.getElementById('why-open');
  if (why && whyOpen) whyOpen.addEventListener('click', function () { why.showModal(); });

  /* enquiry form -> Web3Forms */
  var form = document.getElementById('enquiry');
  if (form) {
    var map = { volunteer: 'Volunteer support', research: 'Research collaborations', sponsor: 'Sponsorships & grants', academic: 'Academic initiatives' };
    var q = new URLSearchParams(location.search).get('type');
    if (q && map[q]) form.elements['type'].value = map[q];

    var status = document.getElementById('status'), thanks = document.getElementById('thanks'), btn = form.querySelector('button[type=submit]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.elements['botcheck'].checked) return; /* honeypot */
      var key = form.elements['access_key'].value;
      if (!key || key.indexOf('YOUR_') === 0) {
        status.textContent = 'The form is not switched on yet. Please email vyshnavi.vet@gmail.com directly.';
        return;
      }
      var data = {
        access_key: key,
        subject: 'VetHorizon enquiry: ' + form.elements['type'].value,
        from_name: 'VetHorizon website',
        name: form.elements['name'].value,
        email: form.elements['email'].value,
        replyto: form.elements['email'].value,
        organization: form.elements['organization'].value,
        enquiry_type: form.elements['type'].value,
        message: form.elements['message'].value
      };
      btn.disabled = true; btn.textContent = 'Sending…'; status.textContent = '';
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      }).then(function (r) { return r.json(); }).then(function (j) {
        if (j.success) {
          form.hidden = true; thanks.hidden = false; thanks.focus();
        } else { throw new Error(j.message || 'failed'); }
      }).catch(function () {
        btn.disabled = false; btn.textContent = 'Send enquiry';
        status.textContent = 'Sorry, that did not send. Please try again or email vyshnavi.vet@gmail.com.';
      });
    });
  }
})();
