/* Builds the page from content.js (the site's words) and posts.md (the notes).
   You shouldn't need to edit this file. */
(function () {
  var S = window.SITE;
  var $ = function (id) { return document.getElementById(id); };
  if (!S) {
    document.body.insertAdjacentHTML('afterbegin', '<p style="padding:24px">content.js did not load. Check that it sits next to index.html.</p>');
    return;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function isTodo(parts) { return /\[[^\]]+\]/.test(parts.join(' ')); }

  /* ---------- cover and editor's note ---------- */
  var photo = S.photo && S.photo.src
    ? '<img src="' + esc(S.photo.src) + '" alt="' + esc(S.photo.alt || '') + '">'
    : '<div class="ph"><b>' + esc(S.name) + '</b><span>your photo goes here</span></div>';
  $('cover').innerHTML = photo +
    '<div class="label"><div class="zh" lang="zh-Hans">' + esc(S.coverLine) + '</div>' +
    '<div class="masthead">' + esc(S.masthead) + '</div>' +
    '<div class="issue-line">No. ' + esc(S.issueNumber) + ' · ' + esc(S.issueSeason) + '</div></div>' +
    '<div class="lines"><em>' + esc(S.coverHeadline) + '</em><small>' + esc(S.coverInside) + '</small></div>';
  $('issue').textContent = 'No. ' + S.issueNumber + ' · ' + S.issueSeason;

  $('greeting').innerHTML = esc(S.greeting) + '<span class="dot">.</span>';
  $('intro').textContent = S.intro;
  $('seeking').textContent = S.seeking;
  $('links').innerHTML = (S.links || []).map(function (l) {
    return l.href ? '<a class="chip" href="' + esc(l.href) + '">' + esc(l.label) + '</a>' : '<span class="chip">' + esc(l.label) + '</span>';
  }).join('');

  /* ---------- small card grids (right now, off the clock) ---------- */
  function cards(list) {
    return (list || []).map(function (c) {
      var todo = isTodo([c.title, c.text]);
      var title = c.href ? '<a href="' + esc(c.href) + '">' + esc(c.title) + '</a>' : esc(c.title);
      return '<div class="item' + (todo ? ' todo' : '') + '"><div class="kicker">' + esc(c.kicker) + '</div><h3>' + title + '</h3><p>' + esc(c.text) + '</p></div>';
    }).join('');
  }
  $('nowUpdated').textContent = 'updated ' + S.nowUpdated;
  $('nowCards').innerHTML = cards(S.now);
  $('funCards').innerHTML = cards(S.fun);

  /* ---------- features ---------- */
  function hl(code) {
    var re = /(#.*$)|("[^"\n]*"|'[^'\n]*')|\b(import|from|as|def|return|for|in|if|else|True|False|None|lambda|class)\b|\b(\d+\.?\d*(?:e-?\d+)?)\b/gm;
    return esc(code).replace(re, function (m, c, s, k, n) {
      if (c) return '<span class="m1">' + c + '</span>';
      if (s) return '<span class="s1">' + s + '</span>';
      if (k) return '<span class="k1">' + k + '</span>';
      return '<span class="n1">' + n + '</span>';
    });
  }
  function table(head, rows) {
    return '<table class="out"><thead><tr>' + head.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
  }
  function renderCells(cells) {
    var n = 0;
    return (cells || []).map(function (c) {
      if (c.t === 'md') return '<div class="cell md"><div class="gut"></div><div class="c">' + (c.title ? '<strong>' + esc(c.title) + '</strong>' + (c.text ? '<br>' : '') : '') + esc(c.text || '') + '</div></div>';
      if (c.t === 'code') { n++; return '<div class="cell code"><div class="gut">In [' + n + ']</div><div class="c"><pre>' + hl(c.src) + '</pre></div></div>'; }
      if (c.t === 'table') return '<div class="cell res"><div class="gut">result</div><div class="c">' + table(c.head, c.rows) + (c.cap ? '<div class="cap">' + esc(c.cap) + '</div>' : '') + '</div></div>';
      if (c.t === 'fig') return '<div class="cell fig"><div class="gut">plot</div><div class="c"><figure class="fig"><img src="' + esc(c.src) + '" alt="' + esc(c.alt || '') + '" loading="lazy"><figcaption>' + esc(c.cap || '') + '</figcaption></figure></div></div>';
      return '<div class="cell out"><div class="gut">Out</div><div class="c"><span class="stat">' + esc(c.text) + '</span></div></div>';
    }).join('');
  }
  function renderFlow(steps) {
    return '<ol class="flow">' + steps.map(function (s) { return '<li><div><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></div></li>'; }).join('') + '</ol>';
  }

  var P = S.projects || [];
  var areas = S.areas || {};
  var used = {};
  P.forEach(function (p) { used[p.area] = true; });
  $('filters').innerHTML = '<button type="button" data-f="all" aria-pressed="true">All</button>' +
    Object.keys(areas).filter(function (k) { return used[k]; }).map(function (k) {
      return '<button type="button" data-f="' + esc(k) + '" aria-pressed="false">' + esc(areas[k]) + '</button>';
    }).join('');

  if (S.draftNotice) $('draftNotice').innerHTML = '<strong>Draft</strong>' + esc(S.draftNotice);
  else $('draftNotice').hidden = true;

  $('projectList').innerHTML = P.map(function (p, i) {
    var no = P.length - i;
    var right = p.flow
      ? renderFlow(p.flow)
      : renderCells(p.cells);
    var nb = p.link ? '<a class="nb" href="' + esc(p.link.href) + '">' + esc(p.link.label) + '</a>' : (p.note ? '<span class="nb">' + esc(p.note) + '</span>' : '');
    return '<details class="proj" data-area="' + esc(p.area) + '"' + (i === 0 ? ' open' : '') + '>' +
      '<summary><div class="no-col"><small>No.</small><b>' + no + '</b></div><h3>' + esc(p.title) + '</h3><span class="toggle"></span>' +
      '<p class="when">' + esc(p.when) + '</p><p class="result">' + esc(p.summary) + '</p>' +
      '<div class="tags"><span class="tag area">' + esc(areas[p.area] || p.area) + '</span>' + (p.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div></summary>' +
      '<div class="body"><div class="story"><h4>Question</h4><p>' + esc(p.question) + '</p><h4>Approach</h4><p>' + esc(p.approach) + '</p><h4>Result</h4><p>' + esc(p.result) + '</p>' + nb + '</div>' +
      '<div class="cells"><div class="bar"><span>' + esc(p.barLeft || '') + '</span><span>' + esc(p.barRight || '') + '</span></div>' + right + '</div></div></details>';
  }).join('');

  document.querySelectorAll('#filters button').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('#filters button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      var f = b.dataset.f;
      document.querySelectorAll('details.proj').forEach(function (d) { d.hidden = !(f === 'all' || d.dataset.area === f); });
    });
  });

  /* ---------- credits ---------- */
  $('credits').innerHTML = (S.credits || []).map(function (c) {
    return '<div class="cr"><h3>' + esc(c.title) + '</h3><div class="meta">' + esc(c.meta) + '</div><p>' + esc(c.text) + '</p></div>';
  }).join('');
  function dl(list) { return '<dl>' + (list || []).map(function (r) { return '<dt>' + esc(r.label) + '</dt><dd>' + esc(r.text) + '</dd>'; }).join('') + '</dl>'; }
  $('side').innerHTML = '<h3>Education</h3>' + dl(S.education) + '<h3>Tools</h3>' + dl(S.tools) +
    '<h3>Coursework</h3><ul>' + (S.coursework || []).map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>';
  $('contactText').innerHTML = 'Email <a href="mailto:' + esc(S.email) + '"><strong>' + esc(S.email) + '</strong></a>, or find me on <a href="https://github.com/Raviolu">GitHub</a>. I\'m happy to walk through any notebook above.';
  $('footerLeft').textContent = 'NOTEBOOK No. ' + S.issueNumber + ' · ' + S.issueSeason;
  $('footerRight').textContent = S.footer || '';

  /* ---------- notes (posts.md) ---------- */
  function parsePosts(text) {
    return text.replace(/\r\n/g, '\n').split(/\n-{3,}[ \t]*(?:\n|$)/).map(function (chunk) {
      var lines = chunk.trim().split('\n'), i = 0;
      while (i < lines.length && !lines[i].trim()) i++;
      var m = lines[i] && lines[i].match(/^#\s+(.*)$/);
      if (!m) return null;
      var title = m[1].trim(), meta = {};
      i++;
      while (i < lines.length && !lines[i].trim()) i++;
      while (i < lines.length) {
        var mm = lines[i].match(/^(date|tags|draft):\s*(.*)$/i);
        if (!mm) break;
        meta[mm[1].toLowerCase()] = mm[2].trim();
        i++;
      }
      return {
        title: title,
        date: meta.date || '',
        tags: (meta.tags || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean),
        draft: /^(true|yes)$/i.test(meta.draft || ''),
        body: lines.slice(i).join('\n').trim()
      };
    }).filter(Boolean);
  }
  function fmtDate(d) {
    var dt = new Date(d + 'T12:00:00');
    return isNaN(dt) ? esc(d) : dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }
  function md(body) {
    if (window.marked && window.marked.parse) return window.marked.parse(body);
    return body.split(/\n{2,}/).map(function (p) { return '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>'; }).join('');
  }
  function showPosts(text) {
    var showDrafts = /[?&]drafts\b/.test(location.search);
    var posts = parsePosts(text).filter(function (p) { return showDrafts || !p.draft; });
    posts.sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
    if (!posts.length) { $('postList').innerHTML = '<p class="empty">No notes yet. Add one in posts.md.</p>'; return; }
    $('postList').innerHTML = posts.map(function (p) {
      return '<details class="post"><summary><span class="date">' + fmtDate(p.date) + '</span><h3>' + esc(p.title) + (p.draft ? ' (draft)' : '') + '</h3><span class="toggle"></span>' +
        '<p class="excerpt"></p>' +
        (p.tags.length ? '<div class="tags">' + p.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div>' : '') +
        '</summary><div class="post-body">' + md(p.body) + '</div></details>';
    }).join('');
    document.querySelectorAll('details.post').forEach(function (d) {
      var first = d.querySelector('.post-body p');
      var ex = d.querySelector('.excerpt');
      var t = first ? first.textContent.trim() : '';
      ex.textContent = t.length > 170 ? t.slice(0, 167).replace(/\s+\S*$/, '') + '…' : t;
    });
  }
  var inline = $('posts-inline');
  if (inline) showPosts(inline.textContent);
  else {
    fetch('posts.md').then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(showPosts).catch(function () {
      $('postList').innerHTML = '<p class="empty">Notes load from posts.md. If you opened index.html straight from your computer, the browser blocks that. Open the published site instead.</p>';
    });
  }
})();
