/* Browser behaviour: theme switch, clock, copy email, scrolling. Page content is already in the HTML. */
(function () {
  var root = document.documentElement;
  var mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function isDark() { var t = root.getAttribute('data-theme'); return t ? t === 'dark' : !!(mq && mq.matches); }
  function syncToggles() {
    var d = isDark();
    document.querySelectorAll('.theme-toggle').forEach(function (b) {
      b.setAttribute('aria-pressed', String(d));
      b.setAttribute('aria-label', d ? 'Switch to light mode' : 'Switch to dark mode');
      b.title = d ? 'Light mode' : 'Dark mode';
    });
  }
  syncToggles();
  if (mq && mq.addEventListener) mq.addEventListener('change', syncToggles);

  document.querySelectorAll('[data-clock]').forEach(function (el) {
    var f = new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true, timeZone: el.getAttribute('data-clock') });
    var t = document.createTextNode('');
    el.insertBefore(t, el.firstChild);
    var tick = function () { t.nodeValue = f.format(new Date()); };
    tick(); setInterval(tick, 1000);
  });

  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target : null;
    if (!el) return;
    if (el.closest('.theme-toggle')) {
      var next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('ah-theme', next); } catch (err) {}
      syncToggles();
      return;
    }
    var j = el.closest('a[data-jump]');
    if (j) {
      var card = document.getElementById(j.getAttribute('data-jump'));
      if (!card) return;
      e.preventDefault();
      card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      card.classList.remove('work--flash'); void card.offsetWidth; card.classList.add('work--flash');
      setTimeout(function () { card.classList.remove('work--flash'); }, 1800);
    }
  });

  if (document.body.getAttribute('data-page') === 'home') {
    var setDock = function (key) {
      document.querySelectorAll('.ah-dock__item').forEach(function (a) {
        if (a.getAttribute('data-nav') === key) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
      });
    };
    var spy = function () {
      var key = 'home', y = innerHeight * 0.35;
      ['work', 'projects', 'contact'].forEach(function (id) { var el = document.getElementById(id); if (el && el.getBoundingClientRect().top < y) key = id; });
      setDock(key);
    };
    addEventListener('scroll', spy, { passive: true });
  }

  // On phones the bottom menu stays hidden until the first scroll, so it never covers the opening.
  var menu = function () { document.documentElement.classList.toggle('scrolled', scrollY > 160); };
  addEventListener('scroll', menu, { passive: true }); menu();

  document.getElementById('copy-email').addEventListener('click', function () {
    var email = document.getElementById('email'), done = document.getElementById('copied');
    var show = function (msg) { done.textContent = msg; done.hidden = false; setTimeout(function () { done.hidden = true; }, 2000); };
    var fallback = function () { var r = document.createRange(); r.selectNodeContents(email); var s = getSelection(); s.removeAllRanges(); s.addRange(r); show('Selected, press Ctrl+C'); };
    try { navigator.clipboard.writeText(email.textContent).then(function () { show('Copied'); }, fallback); } catch (err) { fallback(); }
  });
})();
