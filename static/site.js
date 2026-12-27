(function () {
  var d = document, $ = function (s) { return d.querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
  var menu = $('.menu'), nav = $('#nav');
  menu.addEventListener('click', function () { var o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu'; });
  $('.theme').addEventListener('click', function () {
    var r = d.documentElement, dark = r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    r.dataset.theme = dark ? 'light' : 'dark'; try { localStorage.setItem('theme', r.dataset.theme); } catch (e) {}
  });
  $$('.stamp').forEach(function (e) {
    var days = Math.floor((Date.now() - Date.parse(e.dataset.due)) / 864e5);
    if (days >= 1) e.querySelector('.next').textContent = 'The next update is running late and is still being checked.';
    else if (days === 0) e.querySelector('.next').textContent = 'The next one is expected today.';
  });
  // New data notice: shown once per update, after the reader has had a moment with the page
  var nt = $('#notice');
  var showNotice = function () {
    if (!nt) return;
    var seen = null; try { seen = localStorage.getItem('seen-update'); } catch (e) {}
    if (seen !== nt.dataset.id) {
      setTimeout(function () { nt.hidden = false; }, 4000);
      var shut = function () { nt.hidden = true; try { localStorage.setItem('seen-update', nt.dataset.id); } catch (e) {} };
      $('.nclose').addEventListener('click', shut);
      $$('a', nt).forEach(function (a) { a.addEventListener('click', shut); });
      d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !nt.hidden) shut(); });
    }
  };

  // Consent. Clickio's dialog asks in the regions set in the Clickio account. Everywhere else Clickio reports null and our own bar asks.
  // Scripts marked data-consent stay switched off until one of the two gives a yes. If Clickio never answers, our own bar asks.
  var cb = $('#consent'), noticeDue = true, on = {}, state, current = null, cmp = function () { return window.__lxG__consent__ || {}; };
  var readChoice = function () { try { var c = JSON.parse(localStorage.getItem('cookie-choice')); return c && Date.now() - c.at < 180 * 864e5 ? c.choice : null; } catch (e) { return null; } };
  var allow = function (kind) {
    if (on[kind]) return; on[kind] = true;
    if (kind === 'ads') d.documentElement.classList.add('ads-ok');
    $$('script[data-consent="' + kind + '"]').forEach(function (o) {
      var s = d.createElement('script');
      [].forEach.call(o.attributes, function (a) { if (a.name !== 'type' && a.name !== 'data-consent') s.setAttribute(a.name, a.value); });
      s.text = o.text; o.parentNode.replaceChild(s, o);
    });
  };
  var clearCookies = function () {
    d.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim(); if (!/^(__gads|__gpi|__eoi|_ga|_gid|_gat|_gac_|_gcl_)/.test(n)) return;
      ['', '; domain=' + location.hostname, '; domain=.' + location.hostname.replace(/^www\./, '')].forEach(function (x) { d.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + x; });
    });
  };
  var ready = function () { if (noticeDue) { noticeDue = false; showNotice(); } };
  // Scripts already running cannot be stopped, so a withdrawn yes reloads the page.
  var apply = function (yes) {
    var undo = Object.keys(on).some(function (k) { return on[k] && !yes[k]; });
    if (!yes.ads) clearCookies();
    if (undo) { location.reload(); return; }
    ['ads', 'measurement', 'analytics'].forEach(function (k) { if (yes[k]) allow(k); });
    ready();
  };
  // What a visitor agreed to in Clickio's dialog. The last consent update covers accounts that do not use the TCF.
  var granted = function (name) {
    var v = false; (window.dataLayer || []).forEach(function (a) { if (a[0] === 'consent' && a[1] === 'update' && a[2] && a[2][name]) v = a[2][name] === 'granted'; }); return v;
  };
  var fromClickio = function () {
    var c = cmp(), g = c.getGoogleConsentMode ? c.getGoogleConsentMode() : null, p = c.getPurposeOneAllowed ? c.getPurposeOneAllowed() : null;
    var a = p == null ? granted('analytics_storage') : p === 1;
    return { ads: g == null ? granted('ad_storage') : g >= 1 && g <= 3, measurement: a, analytics: a };
  };
  var ownChoice = function (yes) {
    if (window.gtag) { var v = yes ? 'granted' : 'denied'; window.gtag('consent', 'update', { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v }); }
    apply({ ads: yes, measurement: yes, analytics: yes });
  };
  var onState = function (s) {
    if (s === undefined || s === 0) return;
    state = s;
    if (s === null) {
      current = readChoice() || (navigator.globalPrivacyControl ? 'no' : null);
      if (current) ownChoice(current === 'yes'); else if ($('script[data-consent]')) cb.hidden = false; else ready();
    } else { cb.hidden = true; if (s === 1) setTimeout(function () { apply(fromClickio()); }, 0); }
  };
  d.documentElement.addEventListener('clickioConsentEvent', function (e) { onState(e.detail.state); });
  onState(window.cmpState);
  // Clickio blocked (by an ad blocker, for example) or silent: our own bar asks. If Clickio answers later, onState hides it.
  var silent = function () { if (state === undefined) { onState(null); state = undefined; } };
  var tag = $('script[src*="clickiocmp.com"]'); if (tag) tag.addEventListener('error', silent);
  setTimeout(silent, 4000);
  // Add ?showConsent=1 to any address to see the question again.
  if (/[?&]showConsent=1/.test(location.search)) setTimeout(function () { if (state !== 1 && state !== -1) cb.hidden = false; }, 4500);
  $$('[data-choice]', cb).forEach(function (b) {
    b.addEventListener('click', function () {
      current = b.dataset.choice;
      try { localStorage.setItem('cookie-choice', JSON.stringify({ choice: current, at: Date.now() })); } catch (e) {}
      cb.hidden = true; ownChoice(current === 'yes');
    });
  });
  $$('#cookie-settings, a[href="#cookie-settings"]').forEach(function (e) { e.addEventListener('click', function (v) {
    v.preventDefault(); if (nt) nt.hidden = true;
    if ((state === 1 || state === -1) && cmp().showConsent) cmp().showConsent(); else { cb.hidden = false; cb.focus(); }
  }); });
  var key = function (s) { return String(s).toLowerCase().replace(/[^a-z0-9]/g, ''); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var usd = function (v) { return v == null ? '–' : '$' + (v < 1 ? String(+v.toFixed(3)).replace(/^0\.(\d)$/, (_, d) => '0.' + d + '0') : v.toLocaleString('en-US', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 })); };
  var ctx = function (v) { return v == null ? '–' : v >= 1e6 ? Math.round(v / 1e5) / 10 + 'M' : Math.round(v / 1000) + 'k'; };
  var date = function (s) { return new Date(s).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }); };
  var live = null, needData = $('#cmp') || $('#calc') || $('#find');
  var getLive = ($('#newest') || $('.board') || $('.facts') || needData) ? fetch('/api/live').then(function (r) { if (!r.ok) throw 0; return r.json(); }).catch(function () { return null; }) : Promise.resolve(null);

  // Leaderboard: sort and filter
  var t = $('#full');
  if (t) {
    var body = t.tBodies[0], rows = $$('tr', body), q = $('#q'), lab = $('#lab'), op = $('#open'), ev = $('#ev');
    var filter = function () {
      var n = 0, s = q.value.trim().toLowerCase();
      rows.forEach(function (r) { var ok = (!s || r.cells[1].textContent.toLowerCase().indexOf(s) > -1) && (!lab.value || r.dataset.lab === lab.value) && (!op.value || r.dataset.open === op.value) && +r.dataset.boards >= +ev.value; r.hidden = !ok; if (ok) n++; });
      $('#count').textContent = 'Showing ' + n + (n === 1 ? ' model' : ' models'); $('#empty').hidden = n > 0;
    };
    [q, lab, op, ev].forEach(function (e) { e.addEventListener('input', filter); });
    var val = function (r, i) { var s = r.cells[i].textContent.trim(); if (i === 1) return s.toLowerCase(); if (s === '–') return null; var n = parseFloat(s.replace(/[$,]/g, '')); return /M$/.test(s) ? n * 1000 : n; };
    $$('thead button', t).forEach(function (b) {
      b.addEventListener('click', function () {
        var th = b.parentNode, i = th.cellIndex, low = /^(name|in|out|task|mins)$/.test(th.dataset.k), cur = th.getAttribute('aria-sort'), asc = cur ? cur === 'descending' : low;
        $$('th', t.tHead).forEach(function (h) { h.removeAttribute('aria-sort'); }); th.setAttribute('aria-sort', asc ? 'ascending' : 'descending');
        rows.sort(function (x, y) { var a = val(x, i), c = val(y, i); if (a === null) return c === null ? 0 : 1; if (c === null) return -1; return (a < c ? -1 : a > c ? 1 : 0) * (asc ? 1 : -1); }).forEach(function (r) { body.appendChild(r); });
      });
    });
  }

  // Live prices and releases
  getLive.then(function (l) {
    if (!l || !l.prices) return; live = l;
    $$('.board tbody tr').forEach(function (r) { var p = l.prices[key(r.querySelector('a') ? r.querySelector('a').textContent : r.cells[1].firstChild.textContent)]; if (p && r.dataset.open === 'closed') { r.querySelector('[data-p=in]').textContent = usd(p.in); r.querySelector('[data-p=out]').textContent = usd(p.out); } });
    $$('[data-live]').forEach(function (e) { var p = l.prices[e.dataset.key]; if (p) e.textContent = usd(p[e.dataset.live]); });
    var note = $('#livenote'); if (note) note.textContent = 'Prices are US dollars per million tokens, at the maker’s own rate where we have it. Closed-model prices were checked against OpenRouter on ' + date(l.updated) + '.';
    var nw = $('#newest');
    if (nw && l.newest && l.newest.length) {
      nw.tBodies[0].innerHTML = l.newest.slice(0, 10).map(function (m) { return '<tr><th scope="row">' + esc(m.name.replace(/^[^:]+:\s*/, '')) + '</th><td>' + date(m.date) + '</td><td class="n">' + usd(m.in) + '</td><td class="n">' + usd(m.out) + '</td><td class="n">' + ctx(m.ctx) + '</td></tr>'; }).join('');
      $('#newnote').textContent = 'The latest arrivals in OpenRouter’s public catalogue, checked on ' + date(l.updated) + '.';
    }
  });

  // Site search
  var sq = $('#sq');
  if (sq) fetch('/data/search.json').then(function (r) { return r.json(); }).then(function (all) {
    var go = function () {
      var words = sq.value.toLowerCase().split(/\s+/).filter(function (x) { return x.length > 1; });
      if (!words.length) { $('#sr').innerHTML = ''; $('#sc').textContent = ''; return; }
      var hits = all.map(function (x) {
        var t = x.t.toLowerCase(), dd = x.d.toLowerCase(), b = x.b.toLowerCase(), s = 0;
        for (var i = 0; i < words.length; i++) { var n = (t.indexOf(words[i]) > -1 ? 10 : 0) + (dd.indexOf(words[i]) > -1 ? 4 : 0) + (b.indexOf(words[i]) > -1 ? 1 : 0); if (!n) return null; s += n; }
        return { x: x, s: s };
      }).filter(Boolean).sort(function (a, b) { return b.s - a.s; }).slice(0, 20);
      $('#sc').textContent = hits.length ? hits.length + (hits.length === 1 ? ' result' : ' results') : 'Nothing matches. Try one word, such as a model name or “cost”.';
      $('#sr').innerHTML = hits.map(function (h) { return '<article class="hit2"><h2><a href="' + h.x.u + '">' + esc(h.x.t) + '</a></h2><p>' + esc(h.x.d) + '</p><p class="small">' + h.x.k + '</p></article>'; }).join('');
    };
    sq.value = new URLSearchParams(location.search).get('q') || ''; sq.addEventListener('input', go); go(); sq.focus();
  }).catch(function () { $('#sc').textContent = 'Search did not load. Reload the page to try again.'; });

  if (!needData) return;
  Promise.all([fetch('/data/models.json').then(function (r) { return r.json(); }), getLive]).then(function (a) {
    var M = a[0].models, l = a[1], by = {};
    M.forEach(function (m) { var p = l && l.prices && l.prices[key(m.name)]; if (p && m.open === 'closed') { m.in = p.in; m.out = p.out; } by[m.slug] = m; });
    var name = function (m) { return m.page ? '<a href="/models/' + m.slug + '">' + esc(m.name) + '</a>' : esc(m.name); };
    if ($('#cmp')) {
      var f = $('#cmpf'), u = new URLSearchParams(location.search);
      ['a', 'b', 'c'].forEach(function (k) { if (by[u.get(k)]) f[k].value = u.get(k); });
      var R = [['Developer', 'lab'], ['Consensus score', 'score', 1], ['Boards measured', 'boards', 1], ['Intelligence Index', 'aa', 1], ['Epoch Capabilities Index', 'eci', 1], ['Arena Text', 'text', 1], ['Arena WebDev', 'web', 1], ['Arena Agent', 'agent', 1], ['Input price per million tokens', 'in', -1, usd], ['Output price per million tokens', 'out', -1, usd], ['Cost per task', 'task', -1, usd], ['Minutes per task', 'mins', -1], ['Seconds to first answer', 'first', -1], ['Context window', 'ctx', 1, ctx]];
      var draw = function (push) {
        var ms = ['a', 'b', 'c'].map(function (k) { return by[f[k].value]; }).filter(function (m, i, x) { return m && x.indexOf(m) === i; });
        $('#cmp').innerHTML = '<div class="scroll" tabindex="0" role="region" aria-label="Comparison"><table class="data cmp"><thead><tr><th scope="col">Measure</th>' + ms.map(function (m) { return '<th scope="col" class="n">' + name(m) + '</th>'; }).join('') + '</tr></thead><tbody>' + R.map(function (r) {
          var v = ms.map(function (m) { return r[1] === 'score' && !m.ranked ? 'Provisional' : m[r[1]]; }), nums = v.filter(function (x) { return typeof x === 'number'; }), best = r[2] && nums.length > 1 && r[1] !== 'boards' ? Math[r[2] > 0 ? 'max' : 'min'].apply(0, nums) : null;
          if (best !== null && nums.every(function (x) { return x === best; })) best = null;
          return '<tr><th scope="row">' + r[0] + '</th>' + v.map(function (x) { return '<td class="n' + (best !== null && x === best ? ' best' : '') + '">' + (x == null ? '–' : r[3] ? r[3](x) : typeof x === 'number' ? x.toLocaleString('en-US') : esc(x)) + '</td>'; }).join('') + '</tr>';
        }).join('') + '</tbody></table></div><p class="after">Highlighted cells are the better result in each row. A dash means no result has been published on that board.</p>';
        if (push) { var p = new URLSearchParams(); ['a', 'b', 'c'].forEach(function (k) { if (f[k].value) p.set(k, f[k].value); }); history.replaceState(null, '', '?' + p); }
      };
      f.addEventListener('input', function () { draw(true); }); draw();
    }
    if ($('#find')) {
      var ff = $('#findf'), pu = new URLSearchParams(location.search), JN = { aa: 'Intelligence Index', web: 'Arena WebDev', agent: 'Arena Agent', text: 'Arena Text', score: 'Consensus score' };
      ['job', 'cost', 'wait', 'own'].forEach(function (k) { if (pu.get(k) && [].some.call(ff[k].options, function (o) { return o.value === pu.get(k); })) ff[k].value = pu.get(k); });
      var find = function (push) {
        var j = ff.job.value, cost = +ff.cost.value, wait = +ff.wait.value, own = ff.own.value, out = { score: 0, cost: 0, wait: 0, own: 0 };
        var ok = M.filter(function (m) {
          if (m[j] == null || (j === 'score' && !m.ranked)) { out.score++; return false; }
          if (m.in == null) { out.score++; return false; }
          if (own && m.open !== 'open') { out.own++; return false; }
          if (cost && !(m.task <= cost && m.task != null)) { out.cost++; return false; }
          if (wait && !(m.first <= wait && m.first != null)) { out.wait++; return false; }
          return true;
        }).sort(function (a, b) { return b[j] - a[j] || (a.task || 1e9) - (b.task || 1e9); });
        var tie = { aa: 3, web: 15, agent: 15, text: 15, score: 3 }[j], top = ok[0], alt = top && ok.filter(function (m) { return m !== top && top[j] - m[j] <= tie && m.task != null && (top.task == null || m.task < top.task); }).sort(function (a, b) { return a.task - b.task; })[0];
        var h = '';
        if (!top) h = '<p class="verdict">Nothing we track meets all of those limits.' + (own && !cost && !wait ? ' None of the downloadable models has been measured on this test yet, so try another job.' : ' Loosen one of them and try again.') + '</p>';
        else {
          h = '<p class="verdict"><b>Start with ' + name(top) + '.</b> It has the highest ' + JN[j] + ' result (' + top[j].toLocaleString('en-US') + ') among the ' + ok.length + (ok.length === 1 ? ' model' : ' models') + ' that fit your limits' + (top.task != null ? ', at ' + usd(top.task) + ' per task' : '') + '.' + (alt ? ' ' + name(alt) + ' is close enough to call a tie and costs less per task, at ' + usd(alt.task) + '.' : '') + '</p>';
          h += '<div class="scroll" tabindex="0" role="region" aria-label="Shortlist"><table class="data"><thead><tr><th scope="col">Model</th><th scope="col" class="n">' + JN[j] + '</th><th scope="col" class="n">Cost per task</th><th scope="col" class="n">First answer</th><th scope="col">Files available</th></tr></thead><tbody>' + ok.slice(0, 6).map(function (m) { return '<tr><th scope="row">' + name(m) + '<small>' + esc(m.lab) + '</small></th><td class="n">' + m[j].toLocaleString('en-US') + '</td><td class="n">' + usd(m.task) + '</td><td class="n">' + (m.first == null ? '–' : Math.round(m.first) + ' s') + '</td><td>' + (m.open === 'open' ? 'Yes' : m.open === 'closed' ? 'No' : 'Not confirmed') + '</td></tr>'; }).join('') + '</tbody></table></div>';
        }
        var L = []; if (out.score) L.push(out.score + ' had no result on this test or no price'); if (out.own) L.push(out.own + ' could not be downloaded'); if (out.cost) L.push(out.cost + ' cost too much or had no cost measured'); if (out.wait) L.push(out.wait + ' were too slow to start or had no time measured');
        $('#find').innerHTML = h + (L.length ? '<p class="after">Left out: ' + L.join('; ') + '.</p>' : '');
        if (push) { var q2 = new URLSearchParams(); ['job', 'cost', 'wait', 'own'].forEach(function (k) { if (ff[k].value) q2.set(k, ff[k].value); }); history.replaceState(null, '', '?' + q2); }
      };
      ff.addEventListener('input', function () { find(true); }); find();
    }
    if ($('#calc')) {
      var c = $('#calcf'), run = function () {
        var r = Math.max(0, +c.r.value || 0), i = Math.max(0, +c.i.value || 0), o = Math.max(0, +c.o.value || 0), min = +c.m.value;
        var L = M.filter(function (m) { return m.in != null && m.out != null && (!min || (m.aa || 0) >= min); }).map(function (m) { return { m: m, v: r * (i * m.in + o * m.out) / 1e6 }; }).sort(function (x, y) { return x.v - y.v; }), mx = Math.max.apply(0, L.map(function (x) { return x.v; }).concat(0.0001));
        $('#calc').innerHTML = '<div class="scroll" tabindex="0" role="region" aria-label="Estimated monthly cost"><table class="data"><thead><tr><th scope="col">Model</th><th scope="col" class="n">Intelligence Index</th><th scope="col" class="n">Monthly cost</th><th scope="col">Compared with the most expensive</th></tr></thead><tbody>' + L.map(function (x) { return '<tr><th scope="row">' + name(x.m) + '</th><td class="n">' + (x.m.aa || '–') + '</td><td class="n">' + usd(+x.v.toFixed(2)) + '</td><td class="wbar"><i style="width:' + Math.max(0.5, x.v / mx * 100) + '%"></i></td></tr>'; }).join('') + '</tbody></table></div>';
      };
      c.addEventListener('input', run); run();
    }
  }).catch(function () { (needData).innerHTML = '<p>The model data did not load. Check your connection and reload the page.</p>'; });
})();
