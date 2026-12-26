// The table with ten chairs, the 36 lines, the text builder, three states and the letter.
(function () {
  var $ = function (q, x) { return (x || document).querySelector(q); }, $$ = function (q, x) { return [].slice.call((x || document).querySelectorAll(q)); };
  var base = /(^|\.)(github\.io|10billion\.org|localhost)$/.test(location.hostname) ? location.href.split(/[?#]/)[0].replace(/[^/]*$/, '') : 'https://10billion.org/', up = function (n) { return n.charAt(0).toUpperCase() + n.slice(1); };
  function put(q) { try { history.replaceState(null, '', location.pathname + q); } catch (e) {} }
  function copy(text, b) {
    var old = b.dataset.old || (b.dataset.old = b.textContent), ok = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = old; }, 2200); };
    var by = function () { var a = document.createElement('textarea'); a.value = text; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); try { if (document.execCommand('copy')) ok(); } catch (e) {} a.remove(); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(ok, by); else by();
  }
  // ---------- ten chairs
  var S = $('.seats.ten');
  if (S) {
    var A = $$('.cards article', S), T = $$('.tabs a', S), sit = function (id, keep) {
      var a = A.filter(function (x) { return x.id === id; })[0] || A[0], c = a.dataset.c;
      A.forEach(function (x) { x.classList.toggle('on', x === a); }); T.forEach(function (t) { if (t.getAttribute('href') === '#' + a.id) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); });
      $$('.hs', S).forEach(function (h) { h.classList.toggle('on', h.dataset.c === c); }); if (keep) put('#' + a.id);
    };
    T.forEach(function (t) { t.addEventListener('click', function (e) { e.preventDefault(); sit(t.getAttribute('href').slice(1), true); }); });
    $$('.hs', S).forEach(function (h) { h.addEventListener('click', function () { var a = A.filter(function (x) { return x.dataset.c === h.dataset.c; })[0]; if (a) sit(a.id, true); }); });
    var at = location.hash.slice(1); sit(at || 'wheel'); if (A.some(function (a) { return a.id === at; })) S.scrollIntoView();
  }
  // ---------- 36 lines
  var life = $('#life');
  if (life) {
    var L = $$('li[data-st]', life);
    $$('.flt .chip').forEach(function (c) { c.addEventListener('click', function () { var f = c.dataset.f.split(':'); $$('.flt .chip').forEach(function (x) { x.setAttribute('aria-pressed', x === c); }); L.forEach(function (l) { l.hidden = !!f[1] && l.dataset[f[0]].split(' ').indexOf(f[1]) < 0; }); }); });
    var go = function () { var d = document.getElementById(location.hash.slice(1)); if (d && d.tagName === 'DETAILS') { d.open = true; d.scrollIntoView({ block: 'center' }); } }; go(); addEventListener('hashchange', go);
  }
  // ---------- a text from tested parts
  var cl = $('#cl');
  if (cl) {
    var D = JSON.parse($('#parts').textContent), B = $$('.pr input'), who = $('#who'), what = $('#what');
    var on = function () { return D.parts.filter(function (p, i) { return B[i].checked; }); };
    var draw = function () {
      var P = on(); $('#none').hidden = P.length > 0; cl.textContent = '';
      P.forEach(function (p) { var li = document.createElement('li'), a = document.createElement('p'), b = document.createElement('p'), u = document.createElement('a'); a.textContent = p.c; b.className = 'w'; b.textContent = 'It has worked: ' + p.w + ' But: ' + p.l + ' '; u.href = p.u; u.textContent = p.s; u.rel = 'noopener'; b.appendChild(u); li.appendChild(a); li.appendChild(b); cl.appendChild(li); });
      put(P.length ? '?with=' + P.map(function (p) { return p.id; }).join(',') : '');
    };
    var text = function () {
      var t = 'An agreement\n'; if (who.value) t += '\nBetween: ' + who.value; if (what.value) t += '\nAbout: ' + what.value; t += '\n';
      on().forEach(function (p, i) { t += '\n' + (i + 1) + '. ' + p.c + '\n   It has worked: ' + p.w + '\n   But: ' + p.l + '\n   Source: ' + p.u + '\n'; });
      return t + '\nA starting point for a talk. Before anyone signs, a lawyer has to read it.\nMade with ' + base + 'build\n';
    };
    B.forEach(function (b) { b.addEventListener('change', draw); });
    $$('[data-pre]').forEach(function (b) { b.addEventListener('click', function () { var p = D.pre[+b.dataset.pre]; B.forEach(function (x) { x.checked = p.k.indexOf(x.value) >= 0; }); who.value = p.who; what.value = p.what; draw(); }); });
    $('#reset').addEventListener('click', function () { B.forEach(function (x) { x.checked = false; }); who.value = what.value = ''; draw(); });
    $('#copy').addEventListener('click', function () { copy(text(), this); });
    $('#word').addEventListener('click', function () {
      var esc = function (x) { return x.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }, h = '<html><head><meta charset="utf-8"></head><body style="font:12pt \'Times New Roman\'"><h1>An agreement</h1>';
      if (who.value) h += '<p>Between: ' + esc(who.value) + '</p>'; if (what.value) h += '<p>About: ' + esc(what.value) + '</p>'; h += '<ol>';
      on().forEach(function (p) { h += '<li><p>' + esc(p.c) + '</p><p style="font-size:10pt">It has worked: ' + esc(p.w) + ' But: ' + esc(p.l) + ' Source: ' + esc(p.u) + '</p></li>'; });
      h += '</ol><p style="font-size:10pt">A starting point for a talk. Before anyone signs, a lawyer has to read it. Made with 10billion.org</p></body></html>';
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + h], { type: 'application/msword' })); a.download = 'agreement.doc'; document.body.appendChild(a); a.click(); a.remove();
    });
    var w = (new URLSearchParams(location.search).get('with') || '').split(','); B.forEach(function (x) { x.checked = w.indexOf(x.value) >= 0; }); draw();
  }
  // ---------- three states
  var out = $('#out');
  if (out) {
    var Z = [1, 2, 3].map(function (i) { return $('#s' + i); }), sh = $('#share3'), nm = function (s) { return s.value ? s.options[s.selectedIndex].text.replace(/^The /, 'the ') : ''; };
    var day = new Date(Date.now() + 30 * 864e5).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    var draw3 = function (e) {
      var N = Z.map(nm).filter(Boolean), same = N.length !== N.filter(function (x, i) { return N.indexOf(x) === i; }).length, t;
      if (same) t = 'Please choose three different states.';
      else if (N.length === 3) t = 'If ' + N[0] + ', ' + N[1] + ' and ' + N[2] + ' agree today, the agreement starts on ' + day + '. Other states can join on the same terms.';
      else if (N.length === 2) t = up(N[0]) + ' and ' + N[1] + ' need one more.'; else if (N.length === 1) t = up(N[0]) + ' needs two more.'; else t = 'If three states agree today, the agreement starts on ' + day + '.';
      out.textContent = t; sh.hidden = N.length !== 3 || same; if (e) put(N.length ? '?states=' + Z.map(function (s) { return s.value; }).filter(Boolean).join(',') : '');
    };
    var q = (new URLSearchParams(location.search).get('states') || '').split(','); Z.forEach(function (s, i) { if (q[i]) s.value = q[i]; s.addEventListener('change', draw3); }); draw3();
    sh.addEventListener('click', function () { var N = Z.map(nm), t = up(N[0]) + ', ' + N[1] + ' and ' + N[2] + ' could start an agreement on early notice of AI accidents. Three states are enough.', u = location.href.split('#')[0] + '#three'; if (navigator.share) navigator.share({ text: t, url: u }).catch(function (e) { if (e.name !== 'AbortError') copy(t + ' ' + u, sh); }); else copy(t + ' ' + u, sh); });
  }
  // ---------- the letter
  var lt = $('#lt');
  if (lt) {
    var LT = JSON.parse($('#letters').textContent).l, land = $('#land'), tpc = $('#tpc'), ml = $('#mllt'), set = function () {
      var x = LT[+tpc.value], n = land.value ? land.options[land.selectedIndex].text.replace(/^The /, 'the ') : 'our country', b = x.b.split('{c}').join(n).split('https://10billion.org/').join(base); b = b.replace(/(^|\n\d\. |[.?] )(the )(?=[A-Z])/g, function (m, a) { return a + 'The '; });
      lt.textContent = b; ml.href = 'mailto:?subject=' + encodeURIComponent('Three questions about ' + (x.t === 'AI accidents' ? x.t : x.t.toLowerCase())) + '&body=' + encodeURIComponent(b);
    };
    [land, tpc].forEach(function (s) { s.addEventListener('change', set); }); set(); $('#cplt').addEventListener('click', function () { copy(lt.textContent, this); });
  }
})();
