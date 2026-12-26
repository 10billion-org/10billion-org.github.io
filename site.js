// Day and night, menu, languages, counter, chairs, dates. The page works without this file.
(function () {
  var root = document.documentElement, $ = function (q, x) { return (x || document).querySelector(q); }, $$ = function (q, x) { return [].slice.call((x || document).querySelectorAll(q)); };
  if (/(^|\.)(github\.io|10billion\.org)$/.test(location.hostname) && /\.html$/.test(location.pathname)) try { history.replaceState(null, '', location.pathname.replace(/(index)?\.html$/, '') + location.search + location.hash); } catch (e) {}   // short addresses
  // The choice of the visitor wins over the setting of the device.
  var mb = $('[data-mode-button]');
  function label() { mb.setAttribute('aria-label', mb.dataset[root.dataset.mode === 'dark' ? 'day' : 'night']); mb.title = mb.getAttribute('aria-label'); }
  if (mb) { label(); mb.addEventListener('click', function () { root.dataset.mode = root.dataset.mode === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('mode', root.dataset.mode); } catch (e) {} label(); }); }
  try { matchMedia('(prefers-color-scheme:dark)').addEventListener('change', function (m) { var s; try { s = localStorage.getItem('mode'); } catch (e) {} if (!s) { root.dataset.mode = m.matches ? 'dark' : 'light'; label(); } }); } catch (e) {}
  // menu on small screens
  var bg = $('.burger');
  function menu(on) { root.classList.toggle('open', on); bg.setAttribute('aria-expanded', on); }
  if (bg) { bg.addEventListener('click', function () { menu(!root.classList.contains('open')); if (root.classList.contains('open')) $('.bar nav a').focus(); }); $$('.bar nav a').forEach(function (a) { a.addEventListener('click', function () { menu(false); }); }); }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (bg && root.classList.contains('open')) { menu(false); bg.focus(); } $$('.lang[open]').forEach(function (d) { d.open = false; $('summary', d).focus(); }); } });
  document.addEventListener('click', function (e) { $$('.lang[open]').forEach(function (d) { if (!d.contains(e.target)) d.open = false; }); });
  // A visitor whose device uses another language sees one line about it. No one is sent to another page.
  var H = $$('.lang .ll a'), now = root.lang.slice(0, 2), seen; try { seen = localStorage.getItem('lang'); } catch (e) {}
  H.forEach(function (a) { a.addEventListener('click', function () { try { localStorage.setItem('lang', a.lang); } catch (e) {} }); });
  if (!seen && document.body.classList.contains('home') && now === 'en') {
    var want = (navigator.languages || [navigator.language || 'en']).map(function (l) { return l.slice(0, 2).toLowerCase(); })[0], to = H.filter(function (a) { return a.lang === want; })[0];
    if (to && want !== 'en') { var d = document.createElement('div'), l = document.createElement('a'), x = document.createElement('button'); d.className = 'hint'; l.href = to.href; l.lang = want; l.dir = to.dir; l.textContent = to.textContent; x.textContent = '\u00d7'; x.setAttribute('aria-label', 'Close'); x.addEventListener('click', function () { d.remove(); try { localStorage.setItem('lang', 'en'); } catch (e) {} }); d.appendChild(l); d.appendChild(x); document.body.insertBefore(d, document.body.firstChild); d.style.position = 'relative'; }
  }
  // children born since the page was opened. The United Nations expect about 132.6 million births in 2027.
  var born = $('#born'), t0 = Date.now(), fmt = new Intl.NumberFormat(root.lang || 'en');
  if (born) setInterval(function () { born.textContent = fmt.format(Math.floor((Date.now() - t0) / 1000 * 132.6e6 / 31556952)); }, 240);
  // parts that end on a date
  $$('[data-until]').forEach(function (x) { if (Date.now() > Date.parse(x.dataset.until)) { x.hidden = true; var a = x.nextElementSibling; if (a && 'after' in a.dataset) a.hidden = false; } });
  // the table from above: a chair and its reason light up together
  var S = $('.seats:not(.ten)');
  if (S) {
    var on = function (c) { $$('.hs', S).forEach(function (h) { h.classList.toggle('on', c !== null && (h.dataset.c === c || (c === '1' && h.dataset.c === '2'))); }); };
    $$('li[data-c]', S).forEach(function (l) { ['mouseenter', 'focusin'].forEach(function (k) { l.addEventListener(k, function () { on(l.dataset.c); }); }); ['mouseleave', 'focusout'].forEach(function (k) { l.addEventListener(k, function () { on(null); }); }); });
    $$('.hs', S).forEach(function (h) { var c = h.dataset.c === '2' ? '1' : h.dataset.c, a = $('li[data-c="' + c + '"] a', S); h.addEventListener('mouseenter', function () { on(c); a.style.textDecoration = 'underline'; }); h.addEventListener('mouseleave', function () { on(null); a.style.textDecoration = ''; }); h.addEventListener('click', function () { a.click(); }); });
  }
})();
