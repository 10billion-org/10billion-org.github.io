// Day and night, menu, languages, email links, counter, dates. The page works without this file.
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
  // The other pages exist only in English. A visitor with another language gets a link to a machine translation.
  var L = { zh: ['此页面只有英文版。您也可以使用浏览器自带的翻译功能。', '机器翻译', 'zh-CN'], hi: ['यह पृष्ठ केवल अंग्रेज़ी में है।', 'मशीनी अनुवाद'], es: ['Esta página solo existe en inglés.', 'Traducción automática'], ar: ['هذه الصفحة متاحة بالإنجليزية فقط.', 'ترجمة آلية'], fr: ['Cette page n’existe qu’en anglais.', 'Traduction automatique'], bn: ['এই পাতাটি শুধু ইংরেজিতে আছে।', 'যান্ত্রিক অনুবাদ'], pt: ['Esta página só existe em inglês.', 'Tradução automática'], id: ['Halaman ini hanya ada dalam bahasa Inggris.', 'Terjemahan mesin'], ur: ['یہ صفحہ صرف انگریزی میں ہے۔', 'مشینی ترجمہ'], ru: ['Эта страница есть только на английском.', 'Машинный перевод'], de: ['Diese Seite gibt es nur auf Englisch.', 'Maschinelle Übersetzung'], ja: ['このページは英語のみです。', '機械翻訳'], vi: ['Trang này chỉ có bằng tiếng Anh.', 'Dịch máy'], tr: ['Bu sayfa yalnızca İngilizce.', 'Makine çevirisi'], sw: ['Ukurasa huu upo kwa Kiingereza tu.', 'Tafsiri ya mashine'], ko: ['이 페이지는 영어로만 있습니다.', '기계 번역'], it: ['Questa pagina esiste solo in inglese.', 'Traduzione automatica'] };
  if (now === 'en' && !document.body.classList.contains('home') && /^https?:$/.test(location.protocol)) {
    var my = seen || (navigator.language || 'en').slice(0, 2).toLowerCase(), no; try { no = localStorage.getItem('notr'); } catch (e) {}
    if (L[my] && !no) { var g = document.createElement('div'), ga = document.createElement('a'), gx = document.createElement('button'), gs = document.createElement('span'); g.className = 'hint tr'; g.lang = my; g.dir = my === 'ar' || my === 'ur' ? 'rtl' : 'ltr'; gs.textContent = L[my][0]; ga.textContent = L[my][1] + ' (Google)'; ga.rel = 'noopener'; ga.href = 'https://translate.google.com/translate?sl=en&tl=' + (L[my][2] || my) + '&u=' + encodeURIComponent(location.href.split('#')[0]); gx.textContent = '\u00d7'; gx.setAttribute('aria-label', 'Close'); gx.addEventListener('click', function () { g.remove(); try { localStorage.setItem('notr', '1'); } catch (e) {} }); g.appendChild(gs); g.appendChild(ga); g.appendChild(gx); document.body.insertBefore(g, document.body.firstChild); }
  }
  // Words with a dotted line open a short explanation. Without this file, the link leads to the page Words.
  var box, from;
  function shut(back) { if (box) { box.remove(); box = null; from.removeAttribute('aria-expanded'); if (back) from.focus(); } }
  $$('.wd').forEach(function (a) { a.setAttribute('role', 'button'); a.addEventListener('click', function (e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); var same = box && from === a; shut(); if (same) return;
    from = a; a.setAttribute('aria-expanded', 'true'); box = document.createElement('div'); box.id = 'wd'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', a.dataset.t); var t = document.createElement('b'), p = document.createElement('p'), m = document.createElement('a'), x = document.createElement('button');
    t.textContent = a.dataset.t; p.textContent = a.dataset.x; m.href = a.getAttribute('href'); m.textContent = 'All words'; x.textContent = '\u00d7'; x.setAttribute('aria-label', 'Close'); x.addEventListener('click', function () { shut(true); }); box.appendChild(t); box.appendChild(p); box.appendChild(m); box.appendChild(x); document.body.appendChild(box);
    var r = a.getClientRects()[0], w = box.offsetWidth, l = Math.min(Math.max(16, r.left), document.documentElement.clientWidth - w - 16); box.style.left = l + scrollX + 'px'; box.style.top = (r.bottom + box.offsetHeight + 14 > innerHeight && r.top > box.offsetHeight + 90 ? r.top - box.offsetHeight - 10 : r.bottom + 10) + scrollY + 'px'; x.focus({ preventScroll: true });
  }); a.addEventListener('keydown', function (e) { if (e.key === ' ') { e.preventDefault(); a.click(); } }); });
  document.addEventListener('click', function (e) { if (box && !box.contains(e.target) && !(e.target.closest && e.target.closest('.wd'))) shut(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(true); });
  // On many computers, an email link opens nothing. So a small window offers the email program, Gmail, Outlook.com or a copy of the address. Phones open their email app as usual.
  var M = (document.body.dataset.mail || 'Open your email program|Copy the address|Copied|Close').split('|'), G;
  function box2(a) {
    var h = a.getAttribute('href').slice(7).split('?'), to = decodeURIComponent(h[0]), q = {}, el = function (t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x) n.textContent = x; return n; };
    (h[1] || '').split('&').forEach(function (p) { var i = p.indexOf('='); q[p.slice(0, i)] = p.slice(i + 1); }); var s = q.subject || '', b = q.body || '';
    if (G) G.remove(); G = el('dialog', 'ml'); var t = el('h2', '', to || a.textContent), r = el('p', 'bt'), x = el('button', 'x', '\u00d7'), one = el('a', 'btn', M[0]); G.setAttribute('aria-label', to || a.textContent); if (to) t.dir = 'ltr';
    one.href = a.getAttribute('href'); r.appendChild(one);
    [['Gmail', 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(to) + '&su=' + s + '&body=' + b], ['Outlook.com', 'https://outlook.live.com/mail/0/deeplink/compose?to=' + encodeURIComponent(to) + '&subject=' + s + '&body=' + b]].forEach(function (y) { var l = el('a', 'btn two', y[0]); l.href = y[1]; l.target = '_blank'; l.rel = 'noopener'; r.appendChild(l); });
    if (to) { var c = el('button', 'btn two', M[1]); c.type = 'button'; c.addEventListener('click', function () { var ok = function () { c.textContent = M[2]; }, old = function () { var f = el('textarea'); f.value = to; G.appendChild(f); f.select(); try { if (document.execCommand('copy')) ok(); } catch (e) {} f.remove(); }; if (navigator.clipboard) navigator.clipboard.writeText(to).then(ok, old); else old(); }); r.appendChild(c); }
    x.type = 'button'; x.setAttribute('aria-label', M[3]); x.addEventListener('click', function () { G.close(); }); G.addEventListener('click', function (e) { if (e.target === G || (e.target.closest && e.target.closest('a'))) setTimeout(function () { G.close(); }); });
    G.appendChild(t); if (s) G.appendChild(el('p', '', decodeURIComponent(s))); G.appendChild(r); G.appendChild(x); document.body.appendChild(G); G.showModal(); one.focus();
  }
  if (window.HTMLDialogElement && window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches) document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="mailto:"]'); if (!a || a.closest('dialog') || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); box2(a);
  });
  // The bar with the menu comes back as soon as someone scrolls up.
  var top_ = $('.bar'), y0 = window.scrollY;
  function show() { top_.classList.add('up', 'solid'); top_.classList.remove('away'); }
  if (top_) {
    addEventListener('scroll', function () { var y = window.scrollY; if (y < 4) top_.classList.remove('up', 'solid', 'away'); else if (y < y0 - 6) show(); else if (y > y0 + 6) { top_.classList.remove('up'); if (y > 100) top_.classList.add('away'); } else return; y0 = y; }, { passive: true });
    top_.addEventListener('focusin', function () { if (window.scrollY > 90) show(); });
  }
  // children born since the page was opened. The United Nations expect about 132.6 million births in 2027.
  var born = $('#born'), t0 = Date.now(), fmt = new Intl.NumberFormat(root.lang || 'en');
  if (born) setInterval(function () { born.textContent = fmt.format(Math.floor((Date.now() - t0) / 1000 * 132.6e6 / 31556952)); }, 240);
  // parts that end on a date
  $$('[data-until]').forEach(function (x) { if (Date.now() > Date.parse(x.dataset.until)) { x.hidden = true; $$('[data-after]', x.closest('section')).forEach(function (a) { a.hidden = false; }); } });
})();
