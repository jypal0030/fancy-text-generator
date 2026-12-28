/* Star Symbols 2.0 — page-scoped behaviour for /star-symbols/.
   No dependencies. Everything runs in the browser; nothing is uploaded. */
(function () {
  'use strict';

  var page = document.querySelector('.st-page');
  if (!page) return;

  var THEME_KEY = 'ff-star-theme';
  var TRAY_KEY = 'ff-star-tray';
  var TRAY_MAX = 30;
  var RECENT_MAX = 6;

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function readStore(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch (e) { return fallback; }
  }
  function writeStore(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage may be blocked */ }
  }

  /* ---------- Star deck data from the DOM ---------- */
  var items = [];
  var itemById = {};
  $$('[data-st-item]', page).forEach(function (el) {
    var glyphEl = el.querySelector('.st-glyph');
    var nameEl = el.querySelector('.st-card-name');
    var item = {
      id: el.getAttribute('data-id'),
      cat: el.getAttribute('data-cat'),
      kind: el.getAttribute('data-kind'),
      text: glyphEl ? glyphEl.textContent : '',
      name: nameEl ? nameEl.textContent : '',
      search: el.getAttribute('data-search') || '',
      el: el
    };
    if (!item.id) return;
    items.push(item);
    itemById[item.id] = item;
  });

  /* Buttons are rendered disabled so the static page is honest without JS. */
  $$('[data-st-copy][disabled], [data-st-tray-toggle][disabled], .st-show-btn[disabled]', page).forEach(function (btn) {
    btn.disabled = false;
  });

  /* ---------- Toast ---------- */
  var toastEl = $('[data-st-toast]', page);
  var toastTimer = 0;
  var toastSwap = 0;
  function toast(message) {
    if (!toastEl) return;
    window.clearTimeout(toastTimer);
    window.clearTimeout(toastSwap);
    toastEl.classList.add('is-show');
    toastEl.textContent = '';
    toastSwap = window.setTimeout(function () { toastEl.textContent = message; }, 20);
    toastTimer = window.setTimeout(function () { toastEl.classList.remove('is-show'); }, 2100);
  }

  /* ---------- Clipboard ---------- */
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.setAttribute('aria-hidden', 'true');
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.left = '-9999px';
    ta.style.opacity = '0';
    page.appendChild(ta);
    var sel = window.getSelection ? window.getSelection() : null;
    var previous = sel && sel.rangeCount > 0 ? sel.getRangeAt(0) : null;
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    if (previous && sel) {
      try { sel.removeAllRanges(); sel.addRange(previous); } catch (e) { /* ignore */ }
    }
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return legacyCopy(text); }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  function flash(btn, ok) {
    if (!btn) return;
    if (btn.classList.contains('st-show-btn') || btn.classList.contains('st-recent-item')) {
      if (!ok) return;
      btn.classList.add('is-copied');
      window.setTimeout(function () { btn.classList.remove('is-copied'); }, 1300);
      return;
    }
    if (btn.classList.contains('st-btn-copy')) {
      if (!btn.dataset.stOrig) btn.dataset.stOrig = btn.textContent;
      btn.textContent = ok ? 'Copied ✓' : 'Try again';
      btn.classList.toggle('is-copied', ok);
      window.clearTimeout(btn._stTimer);
      btn._stTimer = window.setTimeout(function () {
        btn.textContent = btn.dataset.stOrig;
        btn.classList.remove('is-copied');
      }, 1300);
    }
  }

  var recent = [];

  function doCopy(text, label, btn, cat) {
    if (!text) return;
    copyText(text).then(function (ok) {
      if (ok) {
        toast('Copied ' + label);
        addRecent(text, label, cat);
        flash(btn, true);
        /* Recent list re-renders on every copy, so flash the fresh chip, not the detached one. */
        if (btn && btn.classList.contains('st-recent-item') && recentList) {
          var fresh = recentList.querySelector('.st-recent-item');
          if (fresh) flash(fresh, true);
        }
      } else {
        toast('Copy was blocked — select the text and press Ctrl+C');
        flash(btn, false);
      }
    });
  }

  /* ---------- Recently copied ---------- */
  var recentList = $('[data-st-recent-list]', page);
  var recentEmpty = $('[data-st-recent-empty]', page);
  var recentClear = $('[data-st-recent-clear]', page);

  function renderRecent() {
    if (!recentList) return;
    recentList.textContent = '';
    recent.forEach(function (entry) {
      var li = document.createElement('li');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'st-recent-item';
      btn.setAttribute('data-st-copy', '');
      btn.setAttribute('data-st-text', entry.text);
      btn.setAttribute('data-st-label', entry.label);
      btn.setAttribute('data-st-cat', entry.cat || 'core');
      btn.setAttribute('aria-label', 'Copy ' + entry.label + ' again');
      var glyph = document.createElement('span');
      glyph.className = 'st-recent-glyph';
      glyph.setAttribute('aria-hidden', 'true');
      glyph.textContent = entry.text;
      var name = document.createElement('span');
      name.className = 'st-recent-name';
      name.textContent = entry.label;
      btn.appendChild(glyph);
      btn.appendChild(name);
      li.appendChild(btn);
      recentList.appendChild(li);
    });
    if (recentEmpty) recentEmpty.hidden = recent.length > 0;
    if (recentClear) recentClear.hidden = recent.length === 0;
  }

  function addRecent(text, label, cat) {
    recent = recent.filter(function (entry) { return entry.text !== text; });
    recent.unshift({ text: text, label: label, cat: cat || 'core' });
    if (recent.length > RECENT_MAX) recent.length = RECENT_MAX;
    renderRecent();
  }

  /* ---------- Star Tray ---------- */
  var tray = readStore(TRAY_KEY, []).filter(function (id) {
    return typeof id === 'string' && itemById[id];
  }).slice(0, TRAY_MAX);
  var trayList = $('[data-st-tray-list]', page);
  var trayEmpty = $('[data-st-tray-empty]', page);
  var trayCount = $('[data-st-tray-count]', page);
  var trayCopy = $('[data-st-tray-copy]', page);
  var trayClear = $('[data-st-tray-clear]', page);

  function inTray(id) { return tray.indexOf(id) !== -1; }

  function renderTray() {
    if (trayCount) trayCount.textContent = tray.length + ' / ' + TRAY_MAX;
    if (trayList) {
      trayList.textContent = '';
      tray.forEach(function (id) {
        var it = itemById[id];
        if (!it) return;
        var li = document.createElement('li');
        li.className = 'st-tray-item';
        li.setAttribute('data-cat', it.cat);
        var glyph = document.createElement('span');
        glyph.className = 'st-tray-glyph';
        glyph.setAttribute('aria-hidden', 'true');
        glyph.textContent = it.text;
        var name = document.createElement('span');
        name.className = 'st-tray-name';
        name.textContent = it.name;
        var rm = document.createElement('button');
        rm.type = 'button';
        rm.className = 'st-tray-remove';
        rm.setAttribute('data-st-tray-remove', id);
        rm.setAttribute('aria-label', 'Remove ' + it.name + ' from Star Tray');
        rm.textContent = '×';
        li.appendChild(glyph);
        li.appendChild(name);
        li.appendChild(rm);
        trayList.appendChild(li);
      });
    }
    if (trayEmpty) trayEmpty.hidden = tray.length > 0;
    if (trayCopy) trayCopy.disabled = tray.length === 0;
    if (trayClear) trayClear.disabled = tray.length === 0;
    items.forEach(function (it) {
      var btn = it.el.querySelector('[data-st-tray-toggle]');
      if (!btn) return;
      var added = inTray(it.id);
      btn.setAttribute('aria-pressed', added ? 'true' : 'false');
      btn.setAttribute('aria-label', (added ? 'Remove ' + it.name + ' from Star Tray' : 'Add ' + it.name + ' to Star Tray'));
      var lab = btn.querySelector('[data-st-add-label]');
      if (lab) lab.textContent = added ? 'In tray' : '+ Tray';
    });
  }

  function toggleTray(id) {
    var it = itemById[id];
    if (!it) return;
    var idx = tray.indexOf(id);
    if (idx === -1) {
      if (tray.length >= TRAY_MAX) {
        toast('Star Tray is full (' + TRAY_MAX + '). Remove one to add more.');
        return;
      }
      tray.push(id);
      toast('Added ' + it.name + ' to Star Tray');
    } else {
      tray.splice(idx, 1);
      toast('Removed ' + it.name + ' from Star Tray');
    }
    writeStore(TRAY_KEY, tray);
    renderTray();
  }

  /* ---------- Search + family filters ---------- */
  var searchInput = $('#star-search', page);
  var resultEl = $('[data-st-result]', page);
  var emptyEl = $('[data-st-empty]', page);
  var chips = $$('[data-st-filter]', page);
  var filter = 'all';
  var query = '';

  function applyFilters() {
    var q = query.trim().toLowerCase();
    var tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    var shown = 0;
    items.forEach(function (it) {
      var okCat = filter === 'all' || it.cat === filter;
      var okQuery = true;
      for (var i = 0; i < tokens.length; i++) {
        if (it.search.indexOf(tokens[i]) === -1) { okQuery = false; break; }
      }
      var show = okCat && okQuery;
      it.el.hidden = !show;
      if (show) shown++;
    });
    chips.forEach(function (chip) {
      var active = chip.getAttribute('data-st-filter') === filter;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (resultEl) {
      var activeChip = chips.filter(function (c) { return c.getAttribute('data-st-filter') === filter; })[0];
      var family = activeChip ? activeChip.textContent.replace(/\s+/g, ' ').trim().replace(/\s+\d+$/, '') : '';
      var text = 'Showing ' + shown + ' of ' + items.length + ' picks';
      if (filter !== 'all') text += ' · ' + family;
      if (q) text += ' · “' + query.trim() + '”';
      resultEl.textContent = text;
    }
    if (emptyEl) emptyEl.hidden = shown !== 0;
    var searching = filter !== 'all' || q.length > 0;
    $$('[data-st-reset]', page).forEach(function (btn) { btn.hidden = !searching; });
  }

  function resetFilters() {
    filter = 'all';
    query = '';
    if (searchInput) searchInput.value = '';
    applyFilters();
    if (searchInput) searchInput.focus();
  }

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      query = searchInput.value;
      applyFilters();
    });
    searchInput.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && searchInput.value) {
        ev.preventDefault();
        query = '';
        searchInput.value = '';
        applyFilters();
      }
    });
  }

  /* ---------- Theme ---------- */
  var themeBtn = $('[data-st-theme]', page);
  var themeMeta = document.getElementById('st-theme-color');
  function currentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }
  function renderTheme() {
    if (!themeBtn) return;
    var light = currentTheme() === 'light';
    themeBtn.setAttribute('aria-pressed', light ? 'true' : 'false');
    themeBtn.setAttribute('aria-label', light ? 'Switch to Midnight Observatory dark theme' : 'Switch to Vellum Star Chart light theme');
    var icon = themeBtn.querySelector('[data-st-theme-icon]');
    var label = themeBtn.querySelector('[data-st-theme-label]');
    if (icon) icon.textContent = light ? '☾' : '☀';
    if (label) label.textContent = light ? 'Midnight dark' : 'Vellum light';
    if (themeMeta) themeMeta.setAttribute('content', light ? '#FBF7EC' : '#0B1026');
  }
  function setTheme(theme) {
    if (theme === 'light') document.documentElement.setAttribute('data-theme', 'light');
    else document.documentElement.setAttribute('data-theme', 'dark');
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* ignore */ }
    renderTheme();
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      setTheme(currentTheme() === 'light' ? 'dark' : 'light');
    });
  }

  /* ---------- Half-star rating builder ---------- */
  var range = $('#rating-range', page);
  var styleSel = $('#rating-style', page);
  var ratingOut = $('[data-st-rating-out]', page);
  var ratingRead = $('[data-st-rating-read]', page);
  var ratingCode = $('[data-st-rating-code]', page);
  var ratingScore = $('[data-st-rating-score]', page);
  var ratingState = { text: '', score: '', read: '', code: '' };
  var FULL = '★', EMPTY = '☆', HALF_L = '⯪', HALF_R = '⯫', S_FULL = '✦', S_EMPTY = '✧';

  function codePoints(str) {
    return Array.from(str).map(function (ch) {
      var cp = ch.codePointAt(0).toString(16).toUpperCase();
      while (cp.length < 4) cp = '0' + cp;
      return 'U+' + cp;
    }).join(' ');
  }

  function computeRating() {
    var v = parseInt(range.value, 10);
    if (isNaN(v)) v = 0;
    v = Math.max(0, Math.min(10, v));
    var style = styleSel ? styleSel.value : 'classic';
    if (style === 'sparkle' && v % 2 === 1) {
      /* Sparkle style has no half glyph, so snap to the nearest whole star. */
      v = Math.round(v / 2) * 2;
      range.value = String(v);
    }
    var full = Math.floor(v / 2);
    var half = v % 2 === 1;
    var rest = 5 - full - (half ? 1 : 0);
    var text;
    if (style === 'sparkle') text = S_FULL.repeat(full) + S_EMPTY.repeat(rest);
    else if (style === 'mirror') text = FULL.repeat(full) + (half ? HALF_R : '') + EMPTY.repeat(rest);
    else text = FULL.repeat(full) + (half ? HALF_L : '') + EMPTY.repeat(rest);
    var score = (v / 2).toFixed(1).replace(/\.0$/, '');
    return {
      text: text,
      score: score,
      read: score + ' out of 5 stars',
      code: 'Unicode: ' + codePoints(text)
    };
  }

  function updateRating() {
    if (!range) return;
    ratingState = computeRating();
    if (ratingOut) ratingOut.textContent = ratingState.text;
    if (ratingRead) ratingRead.textContent = ratingState.read;
    if (ratingCode) ratingCode.textContent = ratingState.code;
    if (ratingScore) ratingScore.textContent = ratingState.score + ' / 5';
  }

  if (range && styleSel) {
    range.disabled = false;
    styleSel.disabled = false;
    $$('[data-st-rating-preset]', page).forEach(function (b) { b.disabled = false; });
    $$('[data-st-copy-rating], [data-st-copy-rating-full]', page).forEach(function (b) { b.disabled = false; });
    range.addEventListener('input', updateRating);
    styleSel.addEventListener('change', function () {
      var v = parseInt(range.value, 10);
      if (styleSel.value === 'sparkle' && v % 2 === 1) range.value = String(Math.round(v / 2) * 2);
      updateRating();
    });
    updateRating();
  }

  /* ---------- Name frame builder ---------- */
  var frameName = $('#frame-name', page);
  var frameChoice = $('#frame-choice', page);
  var frameOut = $('[data-st-frame-out]', page);
  var frameMeta = $('[data-st-frame-meta]', page);
  var frameCopy = $('[data-st-copy-frame]', page);
  var frameState = { text: '' };
  var frames = [];
  if (frameChoice) {
    frames = Array.prototype.map.call(frameChoice.options, function (opt) {
      var label = opt.textContent || '';
      var split = label.indexOf(' — ');
      return {
        name: split === -1 ? label : label.slice(0, split),
        template: split === -1 ? label : label.slice(split + 3)
      };
    });
  }

  function updateFrame() {
    if (!frameChoice || !frameName || !frames.length) return;
    var idx = parseInt(frameChoice.value, 10);
    if (isNaN(idx) || !frames[idx]) idx = 0;
    var raw = frameName.value.replace(/\s+/g, ' ').trim();
    var chars = Array.from(raw);
    if (chars.length > 24) raw = chars.slice(0, 24).join('');
    var shown = raw || 'your name';
    /* Output is written with textContent only, so typed HTML stays literal text. */
    frameState.text = frames[idx].template.split('{name}').join(shown);
    if (frameOut) frameOut.textContent = frameState.text;
    if (frameMeta) frameMeta.textContent = 'Frame ' + (idx + 1) + ' of ' + frames.length + ' · ' + frames[idx].name;
  }

  if (frameChoice && frameName) {
    frameName.disabled = false;
    frameChoice.disabled = false;
    if (frameCopy) frameCopy.disabled = false;
    frameName.addEventListener('input', updateFrame);
    frameChoice.addEventListener('change', updateFrame);
    updateFrame();
  }

  /* ---------- Delegated clicks ---------- */
  page.addEventListener('click', function (ev) {
    var target = ev.target;
    if (!target || !target.closest) return;
    var el;

    if ((el = target.closest('[data-st-copy]'))) {
      ev.preventDefault();
      var text = el.getAttribute('data-st-text') || el.getAttribute('data-st-copy') || '';
      var label = el.getAttribute('data-st-label') || 'star';
      var cat = el.getAttribute('data-st-cat') || 'combo';
      doCopy(text, label, el, cat);
      return;
    }

    if ((el = target.closest('[data-st-tray-toggle]'))) {
      toggleTray(el.getAttribute('data-st-tray-toggle'));
      return;
    }

    if ((el = target.closest('[data-st-tray-remove]'))) {
      var id = el.getAttribute('data-st-tray-remove');
      var idx = tray.indexOf(id);
      if (idx !== -1) {
        var removed = itemById[id];
        tray.splice(idx, 1);
        writeStore(TRAY_KEY, tray);
        renderTray();
        toast('Removed ' + removed.name + ' from Star Tray');
        if (trayList) {
          var next = trayList.querySelector('.st-tray-remove') || $('[data-st-tray-toggle="' + id + '"]', page);
          if (next && next.focus) next.focus();
        }
      }
      return;
    }

    if ((el = target.closest('[data-st-tray-copy]'))) {
      if (!tray.length) return;
      var all = tray.map(function (tid) { return itemById[tid] ? itemById[tid].text : ''; }).filter(Boolean).join(' ');
      doCopy(all, tray.length + (tray.length === 1 ? ' star' : ' stars') + ' from your Star Tray', el, 'combo');
      return;
    }

    if ((el = target.closest('[data-st-tray-clear]'))) {
      if (!tray.length) return;
      tray = [];
      writeStore(TRAY_KEY, tray);
      renderTray();
      toast('Star Tray cleared');
      return;
    }

    if ((el = target.closest('[data-st-recent-clear]'))) {
      recent = [];
      renderRecent();
      return;
    }

    if ((el = target.closest('[data-st-filter]'))) {
      filter = el.getAttribute('data-st-filter');
      applyFilters();
      return;
    }

    if ((el = target.closest('[data-st-reset]'))) {
      resetFilters();
      return;
    }

    if ((el = target.closest('[data-st-rating-preset]'))) {
      if (!range) return;
      range.value = el.getAttribute('data-st-rating-preset');
      updateRating();
      return;
    }

    if ((el = target.closest('[data-st-copy-rating]'))) {
      if (!ratingState.text) return;
      doCopy(ratingState.text, 'star rating ' + ratingState.text, el, 'core');
      return;
    }

    if ((el = target.closest('[data-st-copy-rating-full]'))) {
      if (!ratingState.text) return;
      doCopy(ratingState.text + ' (' + ratingState.score + '/5)', 'rating with score', el, 'core');
      return;
    }

    if ((el = target.closest('[data-st-copy-frame]'))) {
      if (!frameState.text) return;
      doCopy(frameState.text, 'framed name', el, 'frame');
    }
  });

  /* ---------- Initial paint ---------- */
  renderTheme();
  applyFilters();
  renderTray();
  renderRecent();
})();
