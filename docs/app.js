// The assessment: choose a scope, answer one question at a time, read the result.
(function () {
  'use strict';
  var D = window.SAMA;
  var KEY = 'sama-csf-assessment';
  var doc = document;
  var root = doc.documentElement;

  var QUESTIONS = D.questions.map(function (q) { return { id: q[0], domain: q[1], section: q[2], topic: D.topics[q[2]], text: [q[3], q[4]], refs: q[5] }; });
  var DOMAIN = {};
  D.domains.forEach(function (d) { DOMAIN[d.id] = d; });

  // answers: { 'Q1.1': { level: 3, note: '' } }
  var state = { mode: null, at: 0, org: '', answers: {} };
  try { var kept = JSON.parse(localStorage.getItem(KEY)); if (kept && kept.answers) state = kept; } catch (e) { /* begin with an empty one */ }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage is off: the answers last as long as the page */ } }

  /* ---------- small helpers ---------- */
  function $(id) { return doc.getElementById(id); }
  function safe(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  // both languages go into the page and the stylesheet shows the one that is on
  function two(p) { return '<span data-l="ar">' + p[0] + '</span><span data-l="en">' + p[1] + '</span>'; }
  function t(p) { return p[root.lang === 'ar' ? 0 : 1]; }
  function questionsOf(mode) {
    if (mode === 'all') return QUESTIONS;
    if (mode === 'quick') return D.domains.reduce(function (list, d) { return list.concat(QUESTIONS.filter(function (q) { return q.domain === d.id; }).slice(0, 4)); }, []);
    return QUESTIONS.filter(function (q) { return q.domain === mode; });
  }
  function howMany(n) { return [n > 10 ? n + ' سؤالا' : n + ' أسئلة', n + ' questions']; }
  // the number of the subdomain in the framework, then its name
  function place(q) { return '<bdi dir="ltr">' + q.section + '</bdi> ' + two(q.topic); }
  function answered() { return Object.keys(state.answers).length; }

  /* ---------- views ---------- */
  function show(view) {
    ['start', 'ask', 'result', 'map'].forEach(function (v) { $('view-' + v).hidden = v !== view; });
    doc.querySelectorAll('#views button').forEach(function (b) {
      var on = b.dataset.view === (view === 'ask' ? 'start' : view);
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    if (view === 'start') drawStart();
    if (view === 'ask') drawQuestion();
    if (view === 'result') drawResult();
    if (view === 'map') drawMap();
    scrollTo(0, 0);
  }

  /* ---------- the front ---------- */
  function drawStart() {
    var modes = [
      { id: 'all', name: ['التقييم الكامل', 'Full assessment'], says: ['المجالات الأربعة كلها', 'All four domains'] },
      { id: 'quick', name: ['التقييم السريع', 'Quick assessment'], says: ['أول أربعة أسئلة من كل مجال', 'The first four questions of each domain'] }
    ].concat(D.domains.map(function (d) { return { id: d.id, name: d.name, says: ['مجال واحد', 'One domain'] }; }));
    $('modes').innerHTML = modes.map(function (m) {
      return '<li><button type="button" data-mode="' + m.id + '"><b>' + two(m.name) + '</b><span>' + two(m.says) + '</span><i>' + two(howMany(questionsOf(m.id).length)) + '</i></button></li>';
    }).join('');
    $('org').value = state.org;
    var n = answered();
    $('resume').hidden = !n;
    if (n) {
      var all = questionsOf(state.mode).length;
      $('resume').innerHTML = '<p>' + two(['لديك تقييم محفوظ أجبت فيه عن <bdi>' + n + '</bdi> من ' + (all > 10 ? all + ' سؤالا' : all + ' أسئلة') + '.', 'You have a saved assessment with ' + n + ' of ' + all + ' questions answered.']) + '</p>' +
        '<button type="button" class="btn" id="go-on">' + two(['تابع', 'Go on']) + '</button>';
      $('go-on').addEventListener('click', function () { show('ask'); });
    }
  }
  $('modes').addEventListener('click', function (e) {
    var b = e.target.closest('[data-mode]');
    if (!b) return;
    if (answered() && !confirm(t(['هل تريد أن تبدأ تقييما جديدا وتمسح الإجابات المحفوظة؟', 'Start a new assessment and clear the saved answers?']))) return;
    state = { mode: b.dataset.mode, at: 0, org: $('org').value.trim(), answers: {} };
    save();
    show('ask');
  });
  $('org').addEventListener('change', function () { state.org = $('org').value.trim(); if (state.mode) save(); });

  $('stairs').innerHTML = D.levels.map(function (l, i) {
    return '<li class="' + (i >= D.least ? 'pass' : 'short') + '" style="--n:' + i + '"><b>' + i + '</b><h3>' + two(l.name) + '</h3><p>' + two(l.says) + '</p>' + (i === D.least ? '<em>' + two(['الحد الأدنى المطلوب', 'The required minimum']) + '</em>' : '') + '</li>';
  }).join('');
  $('domains').innerHTML = D.domains.map(function (d) {
    var qs = questionsOf(d.id), names = [];
    qs.forEach(function (q) { if (names.indexOf(q.topic) < 0) names.push(q.topic); });
    return '<li><h3>' + two(d.name) + '</h3><p>' + two(d.says) + '</p><p class="topics">' + two([names.map(function (x) { return x[0]; }).join('، '), names.map(function (x, i) { return i ? x[1].charAt(0).toLowerCase() + x[1].slice(1) : x[1]; }).join(', ')]) + '</p><i>' + two(howMany(qs.length)) + '</i></li>';
  }).join('');

  /* ---------- one question ---------- */
  function drawQuestion() {
    var list = questionsOf(state.mode);
    if (!list.length) { show('start'); return; }
    state.at = Math.min(Math.max(0, state.at), list.length - 1);
    var q = list[state.at], given = state.answers[q.id] || {}, last = state.at === list.length - 1;
    $('where').innerHTML = two(['السؤال ' + (state.at + 1) + ' من ' + list.length + '، ' + DOMAIN[q.domain].name[0], 'Question ' + (state.at + 1) + ' of ' + list.length + ', ' + DOMAIN[q.domain].name[1]]);
    $('fill').style.width = ((state.at + 1) / list.length * 100) + '%';
    $('question').innerHTML =
      '<div class="body"><p class="topic">' + place(q) + '</p><h1 id="q-text" tabindex="-1">' + two(q.text) + '</h1>' +
      '<div class="levels" role="radiogroup" aria-labelledby="q-text">' + D.levels.map(function (l, i) {
        return '<label class="' + (i >= D.least ? 'pass' : 'short') + '"><input type="radio" name="level" value="' + i + '"' + (given.level === i ? ' checked' : '') + '><b>' + i + '</b><span><strong>' + two(l.name) + '</strong>' + two(l.says) + '</span></label>';
      }).join('') + '</div>' +
      '<label class="field"><span>' + two(['ملاحظة أو دليل، وهو اختياري', 'A note or evidence, if you like']) + '</span><textarea id="note" rows="2">' + safe(given.note || '') + '</textarea></label>' +
      '<div class="go"><button type="submit" class="btn">' + two(last ? ['اعرض النتيجة', 'Show the result'] : ['التالي', 'Next']) + '</button>' +
      (state.at ? '<button type="button" class="text" id="back">' + two(['السابق', 'Back']) + '</button>' : '') +
      '<button type="button" class="text" id="leave">' + two(['العودة إلى البداية', 'Back to the start']) + '</button></div></div>' +
      '<aside><h2>' + two(['مراجع في معايير أخرى', 'References in other standards']) + '</h2><ul>' + q.refs.map(function (r) { return '<li dir="ltr">' + safe(r) + '</li>'; }).join('') + '</ul></aside>';
    if (state.at && $('back')) $('back').addEventListener('click', function () { keep(q); state.at -= 1; save(); step(); });
    $('leave').addEventListener('click', function () { keep(q); show('start'); });
    $('question').querySelectorAll('input').forEach(function (r) { r.addEventListener('change', function () { keep(q); }); });
    $('note').addEventListener('change', function () { keep(q); });
    $('question').onsubmit = function (e) {
      e.preventDefault();
      keep(q);
      if (last) { show('result'); return; }
      state.at += 1;
      save();
      step();
    };
  }
  function step() { drawQuestion(); scrollTo(0, 0); $('q-text').focus({ preventScroll: true }); }
  function keep(q) {
    var on = $('question').querySelector('input:checked');
    if (on) { state.answers[q.id] = { level: +on.value, note: $('note').value.trim() }; save(); }
  }

  /* ---------- the result ---------- */
  function mean(list) { return list.length ? list.reduce(function (a, b) { return a + b; }, 0) / list.length : null; }
  // a domain is the average of its answers, the whole is the average of the domains that have any
  function scores() {
    var of = {};
    D.domains.forEach(function (d) { of[d.id] = mean(questionsOf(d.id).filter(function (q) { return state.answers[q.id]; }).map(function (q) { return state.answers[q.id].level; })); });
    of.all = mean(D.domains.map(function (d) { return of[d.id]; }).filter(function (v) { return v !== null; }));
    return of;
  }
  function drawResult() {
    var box = $('result'), n = answered();
    if (!n) {
      box.innerHTML = '<div class="intro"><h1>' + two(['لا نتيجة بعد', 'No result yet']) + '</h1><p class="lead">' + two(['أجب عن سؤال واحد على الأقل فتظهر النتيجة هنا.', 'Answer at least one question and the result appears here.']) + '</p><p class="go"><button type="button" class="btn" data-go="start">' + two(['ابدأ التقييم', 'Start the assessment']) + '</button></p></div>';
      return;
    }
    var s = scores(), list = questionsOf(state.mode), day = new Date();
    var ok = s.all >= D.least;
    var gaps = list.filter(function (q) { return state.answers[q.id] && state.answers[q.id].level < D.least; }).sort(function (a, b) { return state.answers[a.id].level - state.answers[b.id].level; });
    var who = state.org ? '<b>' + safe(state.org) + '</b>' + two(['، ', ', ']) : '';
    var RANK = [['حرجة', 'Critical'], ['عالية', 'High'], ['متوسطة', 'Medium']];
    var dated = [day.toLocaleDateString('ar-KW-u-ca-gregory-nu-latn', { year: 'numeric', month: 'long', day: 'numeric' }), day.toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })];
    box.innerHTML =
      '<div class="intro"><h1>' + two(['نتيجة التقييم', 'The result']) + '</h1><p class="lead">' + who + two([dated[0] + '، وقد أجبت عن ' + n + ' من ' + (list.length > 10 ? list.length + ' سؤالا' : list.length + ' أسئلة'), dated[1] + ', with ' + n + ' of ' + list.length + ' questions answered']) + '</p></div>' +
      '<div class="verdict"><div class="total ' + (ok ? 'pass' : 'short') + '"><b>' + s.all.toFixed(1) + '</b><p>' + two(ok ? ['من 5، وهو عند الحد الأدنى المطلوب أو فوقه', 'out of 5, at the required minimum or above it'] : ['من 5، وهو دون الحد الأدنى المطلوب', 'out of 5, below the required minimum']) + '</p></div>' +
      '<div class="scores"><div class="ruler" aria-hidden="true">' + [0, 1, 2, 3, 4, 5].map(function (k) { return '<span style="--at:' + k + '">' + k + '</span>'; }).join('') + '</div>' + D.domains.map(function (d) {
        var v = s[d.id];
        return '<div class="row"><p>' + two(d.name) + '</p><div class="line"><i class="' + (v === null ? '' : v >= D.least ? 'pass' : 'short') + '" style="width:' + (v || 0) * 20 + '%"></i></div><b>' + (v === null ? two(['لم يقيم', 'Not assessed']) : v.toFixed(1)) + '</b></div>';
      }).join('') + '<p class="key">' + two(['الخط عند المستوى الثالث هو الحد الأدنى المطلوب', 'The line at level 3 is the required minimum']) + '</p></div></div>' +
      '<section class="part"><h2>' + two(['كل إجابة في مربع', 'Every answer in a square']) + '</h2><p class="soft no-print">' + two(['اضغط المربع لتعود إلى سؤاله.', 'Press a square to go back to its question.']) + '</p><div class="cells">' + D.domains.map(function (d) {
        var mine = list.filter(function (q) { return q.domain === d.id; });
        return !mine.length ? '' : '<div><h3>' + two(d.name) + '</h3><p>' + mine.map(function (q) {
          var a = state.answers[q.id];
          return '<button type="button" data-q="' + q.id + '" class="' + (a ? 'l' + a.level : 'none') + '" title="' + safe(t(q.text)) + '"><span class="unseen">' + safe(t(q.text)) + ' </span>' + (a ? a.level : '-') + '</button>';
        }).join('') + '</p></div>';
      }).join('') + '</div></section>' +
      '<section class="part"><h2>' + two(['ما يقل عن الحد الأدنى', 'What falls below the minimum']) + '</h2>' + (gaps.length ? '<ol class="gaps">' + gaps.map(function (q) {
        var a = state.answers[q.id];
        return '<li><b class="l' + a.level + '">' + a.level + '</b><div><p>' + two(q.text) + '</p><p class="soft">' + two([DOMAIN[q.domain].name[0] + '، والأولوية ' + RANK[a.level][0], DOMAIN[q.domain].name[1] + ', ' + RANK[a.level][1].toLowerCase() + ' priority']) + '</p>' + (a.note ? '<p class="soft note" dir="auto">' + safe(a.note) + '</p>' : '') + '<p class="soft refs" dir="ltr">' + q.refs.map(function (r) { return '<span>' + safe(r) + '</span>'; }).join('; ') + '</p></div></li>';
      }).join('') + '</ol>' : '<p class="soft">' + two(['كل ما أجبت عنه عند الحد الأدنى المطلوب أو فوقه.', 'Everything you answered is at the required minimum or above it.']) + '</p>') + '</section>' +
      '<p class="go no-print"><button type="button" class="btn" id="print">' + two(['اطبع التقرير أو احفظه بصيغة PDF', 'Print the report or save it as PDF']) + '</button><button type="button" class="text" data-go="start">' + two(['تقييم جديد', 'New assessment']) + '</button><button type="button" class="text" data-go="map">' + two(['المقابلة مع المعايير', 'Mapping to the standards']) + '</button></p>';
    $('print').addEventListener('click', function () { window.print(); });
  }
  $('result').addEventListener('click', function (e) {
    var go = e.target.closest('[data-go]'), cell = e.target.closest('[data-q]');
    if (go) show(go.dataset.go);
    if (cell) { state.at = questionsOf(state.mode).map(function (q) { return q.id; }).indexOf(cell.dataset.q); save(); show('ask'); }
  });

  /* ---------- the mapping ---------- */
  var standard = '';
  function points(q, st) { return q.refs.some(function (r) { return r.indexOf(st.starts) === 0; }); }
  function drawMap() {
    $('pick').innerHTML = '<button type="button" data-st="" aria-pressed="' + (standard === '') + '">' + two(['الكل', 'All']) + ' <i>' + QUESTIONS.length + '</i></button>' + D.standards.map(function (st) {
      return '<button type="button" data-st="' + st.id + '" aria-pressed="' + (standard === st.id) + '">' + st.name + ' <i>' + QUESTIONS.filter(function (q) { return points(q, st); }).length + '</i></button>';
    }).join('');
    var st = D.standards.filter(function (x) { return x.id === standard; })[0];
    var list = QUESTIONS.filter(function (q) { return !st || points(q, st); });
    $('table').innerHTML = '<table><thead><tr><th scope="col">' + two(['السؤال', 'Question']) + '</th><th scope="col">' + two(['المراجع', 'References']) + '</th></tr></thead>' + D.domains.map(function (d) {
      var mine = list.filter(function (q) { return q.domain === d.id; });
      return !mine.length ? '' : '<tbody><tr class="dom"><th scope="rowgroup" colspan="2">' + two(d.name) + '</th></tr>' + mine.map(function (q) {
        return '<tr><td>' + two(q.text) + '<small>' + place(q) + '</small></td><td class="refs">' + q.refs.filter(function (r) { return !st || r.indexOf(st.starts) === 0; }).map(function (r) { return '<bdi dir="ltr">' + safe(r) + '</bdi>'; }).join('') + '</td></tr>';
      }).join('') + '</tbody>';
    }).join('') + '</table>';
  }
  $('pick').addEventListener('click', function (e) {
    var b = e.target.closest('[data-st]');
    if (!b) return;
    standard = b.dataset.st;
    drawMap();
    $('pick').querySelector('[data-st="' + standard + '"]').focus({ preventScroll: true });
  });

  /* ---------- language and theme ---------- */
  $('lang').addEventListener('click', function () {
    var ar = root.lang !== 'ar';
    root.lang = ar ? 'ar' : 'en';
    root.dir = ar ? 'rtl' : 'ltr';
    doc.title = ar ? 'SAMA CSF Assessment: قياس النضج وفق إطار البنك المركزي السعودي' : 'SAMA CSF Assessment: maturity against the Saudi Central Bank’s framework';
    if (!$('view-result').hidden) drawResult();
  });
  function theme(dark) {
    if (dark) root.setAttribute('data-theme', 'dark'); else root.removeAttribute('data-theme');
    $('theme').setAttribute('aria-pressed', String(dark));
  }
  $('theme').addEventListener('click', function () {
    var dark = !root.hasAttribute('data-theme');
    theme(dark);
    try { localStorage.setItem(KEY + '-theme', dark ? 'dark' : 'light'); } catch (e) { /* it lasts as long as the page */ }
  });
  try { theme(localStorage.getItem(KEY + '-theme') === 'dark'); } catch (e) { theme(false); }

  doc.querySelectorAll('#views button').forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.view); }); });
  drawStart();
})();
