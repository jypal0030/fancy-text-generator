/* Specimen Press controller - page-scoped to /termina-font/. No user text is ever sent anywhere. */
(function () {
  'use strict';
  var DATA = {"FACES":[{"id":"archivo","name":"Archivo","css":"\"Archivo\"","stack":"\"Archivo\", \"Arial Narrow\", Arial, sans-serif","single":false,"wght":[100,900],"wdth":[62,125],"cap":0.686,"xh":0.526},{"id":"anybody","name":"Anybody","css":"\"Anybody\"","stack":"\"Anybody\", \"Arial Black\", \"Segoe UI\", sans-serif","single":false,"wght":[100,900],"wdth":[50,150],"cap":0.675,"xh":0.593},{"id":"saira","name":"Saira","css":"\"Saira\"","stack":"\"Saira\", \"Arial Narrow\", \"Segoe UI\", sans-serif","single":false,"wght":[100,900],"wdth":[50,125],"cap":0.688,"xh":0.51},{"id":"encode-sans","name":"Encode Sans","css":"\"Encode Sans\"","stack":"\"Encode Sans\", \"Arial Narrow\", Arial, sans-serif","single":false,"wght":[100,900],"wdth":[75,125],"cap":0.74,"xh":0.54},{"id":"anek-latin","name":"Anek Latin","css":"\"Anek Latin\"","stack":"\"Anek Latin\", \"Segoe UI\", Tahoma, sans-serif","single":false,"wght":[100,800],"wdth":[75,125],"cap":0.639,"xh":0.489},{"id":"lexend-exa","name":"Lexend Exa","css":"\"Lexend Exa\"","stack":"\"Lexend Exa\", \"Arial Black\", \"Segoe UI\", sans-serif","single":false,"wght":[100,900],"wdth":null,"cap":0.7,"xh":0.525},{"id":"unbounded","name":"Unbounded","css":"\"Unbounded\"","stack":"\"Unbounded\", \"Arial Black\", \"Segoe UI\", sans-serif","single":false,"wght":[200,900],"wdth":null,"cap":0.75,"xh":0.566},{"id":"roboto-flex","name":"Roboto Flex","css":"\"Roboto Flex\"","stack":"\"Roboto Flex\", \"Arial Narrow\", Arial, sans-serif","single":false,"wght":[100,1000],"wdth":[25,151],"cap":0.711,"xh":0.514},{"id":"montserrat","name":"Montserrat","css":"\"Montserrat\"","stack":"\"Montserrat\", \"Helvetica Neue\", Arial, sans-serif","single":false,"wght":[100,900],"wdth":null,"cap":0.7,"xh":0.517},{"id":"dela-gothic-one","name":"Dela Gothic One","css":"\"Dela Gothic One\"","stack":"\"Dela Gothic One\", \"Arial Black\", \"Segoe UI\", sans-serif","single":true,"wght":[400,400],"wdth":null,"cap":0.726,"xh":0.54},{"id":"krona-one","name":"Krona One","css":"\"Krona One\"","stack":"\"Krona One\", \"Arial Black\", \"Segoe UI\", sans-serif","single":true,"wght":[400,400],"wdth":null,"cap":0.763,"xh":0.576},{"id":"michroma","name":"Michroma","css":"\"Michroma\"","stack":"\"Michroma\", \"Arial Black\", \"Segoe UI\", sans-serif","single":true,"wght":[400,400],"wdth":null,"cap":0.75,"xh":0.562}],"LOOKS":[{"id":"specimen-sheet","name":"Specimen Sheet","group":"sheet-stock","face":"archivo","theme":"light","bg":"#F4F0E6","panel":"#FBF8F1","bar":"#E9E3D4","ink":"#12141A","dim":"#454A55","accent":"#1D46E0","accent2":"#C22A1C"},{"id":"cream-laid","name":"Cream Laid","group":"sheet-stock","face":"lexend-exa","theme":"light","bg":"#F6EFDF","panel":"#FDF9EE","bar":"#EBE1C9","ink":"#1C1710","dim":"#574A38","accent":"#9A3412","accent2":"#1F5A44"},{"id":"ivory-wove","name":"Ivory Wove","group":"sheet-stock","face":"saira","theme":"light","bg":"#F7F3EA","panel":"#FEFCF7","bar":"#ECE6D8","ink":"#15171C","dim":"#4C5058","accent":"#0F4C81","accent2":"#A33B12"},{"id":"manila-tag","name":"Manila Tag","group":"sheet-stock","face":"anybody","theme":"light","bg":"#EFE2C6","panel":"#F9F0DC","bar":"#E2D2AE","ink":"#201A0E","dim":"#5B4E35","accent":"#1D3FB0","accent2":"#A82A12"},{"id":"kraft-board","name":"Kraft Board","group":"sheet-stock","face":"dela-gothic-one","theme":"light","bg":"#E4D2B4","panel":"#F1E4CD","bar":"#D6C09C","ink":"#1E160C","dim":"#56452C","accent":"#7A1F12","accent2":"#1E4D3A"},{"id":"pulp-newsprint","name":"Pulp Newsprint","group":"sheet-stock","face":"montserrat","theme":"light","bg":"#EDEAE2","panel":"#F7F5EF","bar":"#DFDBD1","ink":"#161616","dim":"#4A4A46","accent":"#8A2B16","accent2":"#1F4E79"},{"id":"press-white","name":"Press White","group":"pressroom","face":"archivo","theme":"light","bg":"#F7F8F9","panel":"#FFFFFF","bar":"#E7EAEE","ink":"#111418","dim":"#454C55","accent":"#1D46E0","accent2":"#B42318"},{"id":"gallery-wall","name":"Gallery Wall","group":"pressroom","face":"encode-sans","theme":"light","bg":"#EFF1F2","panel":"#FAFBFB","bar":"#E0E4E6","ink":"#15181B","dim":"#484F56","accent":"#0B5C66","accent2":"#A63A12"},{"id":"concrete-proof","name":"Concrete Proof","group":"pressroom","face":"roboto-flex","theme":"light","bg":"#E4E4E0","panel":"#F2F2EF","bar":"#D3D3CE","ink":"#191A18","dim":"#4B4C48","accent":"#1F47C7","accent2":"#A4341C"},{"id":"marble-dust","name":"Marble Dust","group":"pressroom","face":"anek-latin","theme":"light","bg":"#F1F0ED","panel":"#FCFBF9","bar":"#E2E0DB","ink":"#1A1A1C","dim":"#4E4E52","accent":"#2C3E9E","accent2":"#9C3118"},{"id":"fog-stock","name":"Fog Stock","group":"pressroom","face":"krona-one","theme":"light","bg":"#E9EEF0","panel":"#F6FAFB","bar":"#D8E0E3","ink":"#13191C","dim":"#445157","accent":"#0E4F86","accent2":"#A03818"},{"id":"plaster","name":"Plaster","group":"pressroom","face":"michroma","theme":"light","bg":"#F2EFEA","panel":"#FCFAF6","bar":"#E3DED6","ink":"#1A1714","dim":"#514B44","accent":"#23479E","accent2":"#B02E1B"},{"id":"cobalt-ink","name":"Cobalt Ink","group":"ink-room","face":"archivo","theme":"light","bg":"#EEF2FB","panel":"#F9FBFF","bar":"#DCE4F6","ink":"#0E1733","dim":"#3F4C6B","accent":"#1D46E0","accent2":"#B3261E"},{"id":"proof-red","name":"Proof Red","group":"ink-room","face":"saira","theme":"light","bg":"#FBF0EC","panel":"#FFF9F6","bar":"#F2DDD5","ink":"#26110D","dim":"#5D3A32","accent":"#B3261E","accent2":"#1D46E0"},{"id":"vermilion","name":"Vermilion","group":"ink-room","face":"unbounded","theme":"light","bg":"#FCF1E6","panel":"#FFF9F2","bar":"#F4DFC9","ink":"#26160A","dim":"#5E4632","accent":"#B83A0C","accent2":"#1F4E79"},{"id":"process-green","name":"Process Green","group":"ink-room","face":"lexend-exa","theme":"light","bg":"#EDF5EE","panel":"#F8FCF8","bar":"#DAE9DC","ink":"#0F1D12","dim":"#3F5344","accent":"#186A3B","accent2":"#A42D16"},{"id":"violet-ink","name":"Violet Ink","group":"ink-room","face":"anybody","theme":"light","bg":"#F3EFFA","panel":"#FBF9FF","bar":"#E4DCF2","ink":"#1B132A","dim":"#4F4364","accent":"#5B2E9E","accent2":"#A63A12"},{"id":"ochre","name":"Ochre","group":"ink-room","face":"encode-sans","theme":"light","bg":"#FAF3DF","panel":"#FFFBF0","bar":"#F0E4C2","ink":"#221A07","dim":"#5B4C28","accent":"#8A5A00","accent2":"#1D46E0"},{"id":"mint-proof","name":"Mint Proof","group":"overprint","face":"saira","theme":"light","bg":"#E7F4EE","panel":"#F5FBF8","bar":"#D2E8DE","ink":"#10201A","dim":"#3E564C","accent":"#15614A","accent2":"#A3351C"},{"id":"rose-stock","name":"Rose Stock","group":"overprint","face":"montserrat","theme":"light","bg":"#F9EDEF","panel":"#FFF8F9","bar":"#F0DADF","ink":"#261318","dim":"#5E3F46","accent":"#A82A4A","accent2":"#1D46E0"},{"id":"butter-stock","name":"Butter Stock","group":"overprint","face":"archivo","theme":"light","bg":"#FAF3D8","panel":"#FFFCEF","bar":"#EFE4BE","ink":"#221C08","dim":"#5A4E2A","accent":"#8A4B00","accent2":"#1F4E79"},{"id":"sky-stock","name":"Sky Stock","group":"overprint","face":"roboto-flex","theme":"light","bg":"#E6F2F9","panel":"#F5FAFD","bar":"#CFE4F1","ink":"#0D1F2B","dim":"#3B5261","accent":"#0D5C8C","accent2":"#A4351C"},{"id":"sand-stock","name":"Sand Stock","group":"overprint","face":"anek-latin","theme":"light","bg":"#F4ECDD","panel":"#FCF8F0","bar":"#E7DBC5","ink":"#211A0F","dim":"#584A35","accent":"#8F4A12","accent2":"#1F4E79"},{"id":"lilac-stock","name":"Lilac Stock","group":"overprint","face":"dela-gothic-one","theme":"light","bg":"#F0ECF8","panel":"#FAF8FE","bar":"#E1DAF0","ink":"#1C152B","dim":"#4D4263","accent":"#5A2FA0","accent2":"#A23A12"},{"id":"museum-label","name":"Museum Label","group":"collections","face":"archivo","theme":"light","bg":"#F3F1EC","panel":"#FCFBF8","bar":"#E4E1D9","ink":"#17181A","dim":"#4A4C50","accent":"#1D46E0","accent2":"#9E2F17"},{"id":"wayfinding","name":"Wayfinding","group":"collections","face":"michroma","theme":"light","bg":"#EEF3F4","panel":"#F9FCFC","bar":"#DCE7E9","ink":"#111B1F","dim":"#40535A","accent":"#0C5A6E","accent2":"#B0301B"},{"id":"archive-box","name":"Archive Box","group":"collections","face":"krona-one","theme":"light","bg":"#F1EBDD","panel":"#FBF7EC","bar":"#E2D8C2","ink":"#1F1A10","dim":"#554A36","accent":"#7A3312","accent2":"#1F4E79"},{"id":"catalogue","name":"Catalogue","group":"collections","face":"encode-sans","theme":"light","bg":"#F6F4EF","panel":"#FEFCF9","bar":"#E7E3DA","ink":"#151515","dim":"#484845","accent":"#28439C","accent2":"#A6321A"},{"id":"index-card","name":"Index Card","group":"collections","face":"lexend-exa","theme":"light","bg":"#F8F6EF","panel":"#FFFDF8","bar":"#EAE6DA","ink":"#161613","dim":"#4B4A43","accent":"#1D46E0","accent2":"#B02A18"},{"id":"broadsheet","name":"Broadsheet","group":"collections","face":"unbounded","theme":"light","bg":"#F1EFE8","panel":"#FBFAF5","bar":"#E1DED3","ink":"#141414","dim":"#47473F","accent":"#8E2A12","accent2":"#1C4A70"},{"id":"night-press","name":"Night Press","group":"night-press","face":"archivo","theme":"dark","bg":"#0D0F15","panel":"#151823","bar":"#1D2130","ink":"#F2EFE7","dim":"#B4B9C6","accent":"#86A0FF","accent2":"#FF8E7F"},{"id":"carbon-copy","name":"Carbon Copy","group":"night-press","face":"anybody","theme":"dark","bg":"#101114","panel":"#191B20","bar":"#23262C","ink":"#F1F2F4","dim":"#AEB3BB","accent":"#E8ECF2","accent2":"#FF8A6B"},{"id":"midnite-blue","name":"Midnite Blue","group":"night-press","face":"saira","theme":"dark","bg":"#0A111F","panel":"#111B30","bar":"#17253F","ink":"#EAF2FF","dim":"#A3B6D6","accent":"#6FB4FF","accent2":"#FFC266"},{"id":"oxblood","name":"Oxblood","group":"night-press","face":"encode-sans","theme":"dark","bg":"#160A0C","panel":"#221013","bar":"#2E171B","ink":"#FBEAEA","dim":"#D0A6A8","accent":"#FF7A70","accent2":"#FFC46B"},{"id":"deep-pine","name":"Deep Pine","group":"night-press","face":"roboto-flex","theme":"dark","bg":"#07130E","panel":"#0D1E17","bar":"#132A20","ink":"#E8F7EF","dim":"#9CC2B0","accent":"#5FE0A5","accent2":"#FFD166"},{"id":"darkroom","name":"Darkroom","group":"night-press","face":"dela-gothic-one","theme":"dark","bg":"#0F0E0C","panel":"#191712","bar":"#24211A","ink":"#F5EFE2","dim":"#BEB39C","accent":"#E8A45C","accent2":"#8FD1C4"}],"FRAMES":[{"id":"crop","name":"Crop Marks","note":"Corner trim marks and a registration cross."},{"id":"grid","name":"Baseline Grid","note":"Faint ruled baseline grid behind the proof."},{"id":"ruler","name":"Ruler Edge","note":"Inch-style ruler ticks along the top and left edges."},{"id":"bare","name":"Bare Sheet","note":"No marks: text on the chosen stock."}],"MODES":[{"id":"poster","name":"Poster","note":"Your text at the chosen size, wrapped to the card."},{"id":"waterfall","name":"Waterfall","note":"Six sizes from 24px to 96px in the active face and weight."},{"id":"paragraph","name":"Paragraph","note":"A 70-word specimen plus a caps line at reading size."},{"id":"glyphs","name":"Glyphs","note":"A to Z, a to z, 0 to 9 and basic punctuation in the subset."},{"id":"ladder","name":"Weight Ladder","note":"Nine weight rows, Thin 100 to Black 900."}],"WEIGHT_STOPS":[{"w":100,"name":"Thin"},{"w":200,"name":"Extra Light"},{"w":300,"name":"Light"},{"w":400,"name":"Regular"},{"w":500,"name":"Medium"},{"w":600,"name":"Demi"},{"w":700,"name":"Bold"},{"w":800,"name":"Heavy"},{"w":900,"name":"Black"}],"WIDTH_STOPS":[{"w":100,"name":"Normal"},{"w":112.5,"name":"Wide"},{"w":125,"name":"Expanded"},{"w":150,"name":"Ultra"}],"SIZES":[48,72,112],"SAMPLES":["WIDE GEOMETRY","EDITORIAL DISPLAY","MUSEUM WAYFINDING","PACKAGING FRONT"],"DEFAULT_STATE":{"text":"WIDE GEOMETRY","face":"archivo","look":"specimen-sheet","frame":"crop","mode":"poster","size":72,"wght":700,"wdth":125}};
  var FACES = DATA.FACES, LOOKS = DATA.LOOKS, FRAMES = DATA.FRAMES, MODES = DATA.MODES;
  var WEIGHT_STOPS = DATA.WEIGHT_STOPS, WIDTH_STOPS = DATA.WIDTH_STOPS, SIZES = DATA.SIZES, SAMPLES = DATA.SAMPLES;
  var KEY_STATE = 'ff-spec-state', KEY_PINS = 'ff-spec-pins', KEY_THEME = 'ff-spec-theme';
  var MAX_TEXT = 200, MAX_PINS = 3, MAX_WEIGHT = 900, MIN_WEIGHT = 100;
  var DEFAULT_STATE = { text: 'WIDE GEOMETRY', face: 'archivo', look: 'specimen-sheet', frame: 'crop', mode: 'poster', size: 72, wght: 700, wdth: 125 };
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function has(obj, key) { return typeof key === 'string' && Object.prototype.hasOwnProperty.call(obj, key); }
  function mapById(list) { var m = {}; list.forEach(function (x) { m[x.id] = x; }); return m; }
  var FACE_MAP = mapById(FACES), LOOK_MAP = mapById(LOOKS), FRAME_MAP = mapById(FRAMES), MODE_MAP = mapById(MODES);

  function safeGet(key) {
    try { var raw = window.localStorage.getItem(key); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
  }
  function safeSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) {}
  }
  function cleanText(value) { return String(value).replace(/\r\n?/g, '\n').slice(0, MAX_TEXT); }

  function clampWght(face, value) {
    if (face.single) return 400;
    var n = Math.round(Number(value) / 100) * 100;
    if (!isFinite(n)) n = DEFAULT_STATE.wght;
    return Math.min(Math.max(n, Math.max(MIN_WEIGHT, face.wght[0])), Math.min(MAX_WEIGHT, face.wght[1]));
  }
  function clampWdth(face, value) {
    if (face.single) return 100;
    if (!face.wdth) return 100;
    var n = Math.round(Number(value) * 2) / 2;
    if (!isFinite(n)) n = DEFAULT_STATE.wdth;
    return Math.min(Math.max(n, face.wdth[0]), face.wdth[1]);
  }
  function weightName(w) {
    for (var i = 0; i < WEIGHT_STOPS.length; i++) if (WEIGHT_STOPS[i].w === w) return WEIGHT_STOPS[i].name;
    return String(w);
  }

  function sanitizeState(raw) {
    var s = { text: DEFAULT_STATE.text, face: DEFAULT_STATE.face, look: DEFAULT_STATE.look, frame: DEFAULT_STATE.frame, mode: DEFAULT_STATE.mode, size: DEFAULT_STATE.size, wght: DEFAULT_STATE.wght, wdth: DEFAULT_STATE.wdth };
    if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
      if (typeof raw.text === 'string') s.text = cleanText(raw.text);
      if (has(FACE_MAP, raw.face)) s.face = raw.face;
      if (has(LOOK_MAP, raw.look)) s.look = raw.look;
      if (has(FRAME_MAP, raw.frame)) s.frame = raw.frame;
      if (has(MODE_MAP, raw.mode)) s.mode = raw.mode;
      if (SIZES.indexOf(Number(raw.size)) >= 0) s.size = Number(raw.size);
    }
    s.wght = Number(DEFAULT_STATE.wght);
    s.wdth = Number(DEFAULT_STATE.wdth);
    if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
      var cfg0 = FACE_MAP[s.face];
      if (typeof raw.wght === 'number' && isFinite(raw.wght)) s.wght = clampWght(cfg0, raw.wght);
      if (typeof raw.wdth === 'number' && isFinite(raw.wdth)) s.wdth = clampWdth(cfg0, raw.wdth);
    }
    return s;
  }
  function sanitizePins(raw) {
    if (!Array.isArray(raw)) return [];
    var out = [];
    for (var i = 0; i < raw.length && out.length < MAX_PINS; i++) {
      var p = raw[i];
      if (!p || typeof p !== 'object' || Array.isArray(p)) continue;
      var s = sanitizeState(p);
      var cfg = FACE_MAP[s.face];
      out.push({ text: s.text, face: s.face, look: s.look, frame: s.frame, mode: s.mode, size: s.size, wght: clampWght(cfg, s.wght), wdth: clampWdth(cfg, s.wdth) });
    }
    return out;
  }

  var state = sanitizeState(safeGet(KEY_STATE));
  var pins = sanitizePins(safeGet(KEY_PINS));
  var toastTimer = 0;

  function toast(message) {
    var el = $('[data-sp-toast]');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('is-on'); }, 2800);
  }

  /* Theme: light Specimen Sheet is the default, dark Night Press is the toggle. */
  var themeBtn = $('[data-sp-theme]');
  function applyTheme(theme) {
    var dark = theme === 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(dark));
      themeBtn.setAttribute('aria-label', dark ? 'Switch to Specimen Sheet light theme' : 'Switch to Night Press dark theme');
      var label = $('[data-sp-theme-label]', themeBtn);
      if (label) label.textContent = dark ? 'Specimen light' : 'Night Press';
    }
    var meta = document.getElementById('sp-theme-color');
    if (meta) meta.setAttribute('content', dark ? '#0D0F15' : '#F4F0E6');
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      safeSet(KEY_THEME, JSON.stringify(next));
    });
  }

  /* Lab elements */
  var stage = $('#sp-stage'), output = $('#sp-output');
  var stageMeta = $('#sp-stage-meta'), chromeTitle = $('#sp-chrome-title'), chromeTag = $('#sp-chrome-tag');
  var textArea = $('#sp-text'), countEl = $('#sp-count');
  var faceSel = $('#sp-face'), lookSel = $('#sp-look');
  var pinGrid = $('#sp-pin-grid'), pinCount = $('#sp-pin-count');
  var transparentBox = $('#sp-transparent');
  var wghtRange = $('#sp-wght-range'), wdthRange = $('#sp-wdth-range');
  var wghtOut = $('#sp-wght-out'), wdthOut = $('#sp-wdth-out');

  function currentFace() { return FACE_MAP[state.face]; }
  function currentLook() { return LOOK_MAP[state.look]; }
  function currentFrame() { return FRAME_MAP[state.frame]; }
  function currentMode() { return MODE_MAP[state.mode]; }
  function saveState() { safeSet(KEY_STATE, JSON.stringify(state)); }
  function savePins() { safeSet(KEY_PINS, JSON.stringify(pins)); }

  function variation(face, wg, wd) {
    if (face.single) return 'normal';
    return "'wght' " + wg + (face.wdth ? ", 'wdth' " + wd : '');
  }

  function render() {
    var face = currentFace(), look = currentLook(), frame = currentFrame(), mode = currentMode();
    if (!stage || !output) return;
    var wg = clampWght(face, state.wght), wd = clampWdth(face, state.wdth);
    stage.dataset.look = look.id;
    stage.dataset.frame = frame.id;
    stage.dataset.mode = mode.id;
    stage.dataset.face = face.id;
    stage.style.setProperty('--sp-face', face.stack);
    stage.style.setProperty('--sp-face-size', state.size + 'px');
    stage.style.setProperty('--sp-vs', variation(face, wg, wd));
    stage.style.setProperty('--sp-wdth', String(wd));
    output.textContent = state.text;
    var short = state.text || 'WIDE GEOMETRY';
    $$('.sp-wf-text', stage).forEach(function (el) { el.textContent = short; });
    $$('.sp-ladder-text', stage).forEach(function (el) { el.textContent = short.slice(0, 28); });
    $$('.sp-ladder-panel .sp-lad-row', stage).forEach(function (row) {
      var rw = Number(row.style.getPropertyValue('--row-w'));
      row.hidden = face.single ? rw !== 400 : (rw < face.wght[0] || rw > face.wght[1]);
    });
    var ladNote = $('#sp-lad-note', stage);
    if (ladNote) ladNote.hidden = !face.single;
    if (chromeTitle) chromeTitle.textContent = face.name + ' / ' + look.name;
    if (chromeTag) chromeTag.textContent = face.single ? '400 only' : wg + ' / ' + wd;
    if (stageMeta) {
      var metaText = face.name + ' · ' + (face.single ? '400 only' : wg + ' wght' + (face.wdth ? ' · ' + wd + ' wdth' : '')) + ' · ' + state.size + 'px · ' + look.name + ' · ' + frame.name + ' · ' + mode.name;
      if (stageMeta.textContent !== metaText) stageMeta.textContent = metaText;
    }
    if (countEl) countEl.textContent = state.text.length + ' / ' + MAX_TEXT;
    if (textArea && textArea.value !== state.text) textArea.value = state.text;
    if (faceSel && faceSel.value !== state.face) faceSel.value = state.face;
    if (lookSel && lookSel.value !== state.look) lookSel.value = state.look;
    $$('[data-frame-opt]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.frameOpt === state.frame)); });
    $$('[data-mode-opt]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.modeOpt === state.mode)); });
    $$('[data-size-opt]').forEach(function (b) { b.setAttribute('aria-pressed', String(Number(b.dataset.sizeOpt) === state.size)); });
    $$('[data-wght-opt]').forEach(function (b) {
      var v = Number(b.dataset.wghtOpt);
      b.disabled = face.single || v < face.wght[0] || v > face.wght[1];
      b.setAttribute('aria-pressed', String(!face.single && v === wg));
    });
    $$('[data-wdth-opt]').forEach(function (b) {
      var v = Number(b.dataset.wdthOpt);
      b.disabled = face.single || !face.wdth || v > face.wdth[1] || v < face.wdth[0];
      b.setAttribute('aria-pressed', String(!face.single && !!face.wdth && v === wd));
    });
    if (wghtRange) {
      wghtRange.min = String(face.single ? 400 : Math.max(MIN_WEIGHT, face.wght[0]));
      wghtRange.max = String(face.single ? 400 : Math.min(MAX_WEIGHT, face.wght[1]));
      wghtRange.value = String(wg);
      wghtRange.disabled = !!face.single;
    }
    if (wdthRange) {
      wdthRange.min = String(face.wdth ? face.wdth[0] : 100);
      wdthRange.max = String(face.wdth ? face.wdth[1] : 100);
      wdthRange.value = String(wd);
      wdthRange.disabled = !face.wdth;
    }
    if (wghtOut) wghtOut.textContent = face.single ? 'Single weight 400' : wg + ' · ' + weightName(wg);
    if (wdthOut) wdthOut.textContent = face.single ? 'No width axis' : (face.wdth ? wd + '%' : 'No width axis');
  }

  function setState(patch, opts) {
    var merged = Object.assign({}, state, patch);
    var next = sanitizeState(merged);
    state = next;
    saveState();
    render();
    if (opts && opts.toast) toast(opts.toast);
  }

  function scrollToStage() {
    if (!stage) return;
    stage.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  }

  /* Compare tray */
  function renderPins() {
    if (!pinGrid) return;
    if (pinCount) pinCount.textContent = pins.length + ' / ' + MAX_PINS;
    pinGrid.textContent = '';
    if (!pins.length) {
      var empty = document.createElement('p');
      empty.className = 'sp-pin-empty';
      empty.textContent = 'No pins yet. Set up the Specimen Press above and choose "Pin current". Up to three proofs sit side by side here so you can compare faces, weights, widths, layouts and palettes without losing your place.';
      pinGrid.appendChild(empty);
      return;
    }
    pins.forEach(function (pin, index) {
      var face = FACE_MAP[pin.face], look = LOOK_MAP[pin.look], frame = FRAME_MAP[pin.frame], mode = MODE_MAP[pin.mode];
      var card = document.createElement('article');
      card.className = 'sp-pin';
      card.dataset.look = look.id;

      var pinScreen = document.createElement('div');
      pinScreen.className = 'sp-pin-screen';
      pinScreen.style.setProperty('--sp-pin-size', Math.min(pin.size, 56) + 'px');
      pinScreen.style.fontFamily = face.stack;
      pinScreen.style.fontVariationSettings = variation(face, pin.wght, pin.wdth);
      var text = document.createElement('p');
      text.className = 'sp-pin-text';
      text.textContent = pin.text || '(empty text)';
      pinScreen.appendChild(text);

      var body = document.createElement('div');
      body.className = 'sp-pin-body';
      var title = document.createElement('p');
      title.className = 'sp-pin-title';
      title.textContent = face.name + ' · ' + (face.single ? '400' : pin.wght + ' wght' + (face.wdth ? ' / ' + pin.wdth + ' wdth' : ''));
      var sub = document.createElement('p');
      sub.className = 'sp-pin-sub';
      sub.textContent = look.name + ' · ' + frame.name + ' · ' + mode.name + ' · ' + pin.size + 'px';
      var actions = document.createElement('div');
      actions.className = 'sp-pin-actions';
      var loadBtn = document.createElement('button');
      loadBtn.type = 'button';
      loadBtn.className = 'sp-pin-btn';
      loadBtn.textContent = 'Load';
      loadBtn.setAttribute('aria-label', 'Load pin ' + (index + 1) + ' into the Specimen Press');
      loadBtn.addEventListener('click', function () {
        state = sanitizeState({ text: pin.text, face: pin.face, look: pin.look, frame: pin.frame, mode: pin.mode, size: pin.size, wght: pin.wght, wdth: pin.wdth });
        state.wght = clampWght(FACE_MAP[state.face], pin.wght);
        state.wdth = clampWdth(FACE_MAP[state.face], pin.wdth);
        saveState();
        render();
        toast('Pin ' + (index + 1) + ' loaded into the Specimen Press.');
        scrollToStage();
      });
      var removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'sp-pin-btn';
      removeBtn.textContent = 'Remove';
      removeBtn.setAttribute('aria-label', 'Remove pin ' + (index + 1));
      removeBtn.addEventListener('click', function () {
        pins.splice(index, 1);
        savePins();
        renderPins();
        toast('Pin removed. Compare tray: ' + pins.length + ' / ' + MAX_PINS + '.');
        var btns = pinGrid ? pinGrid.querySelectorAll('.sp-pin-btn') : [];
        var next = btns.length ? btns[Math.min(index * 2, btns.length - 1)] : $('[data-pin-current]');
        if (next && next.focus) next.focus({ preventScroll: true });
      });
      actions.appendChild(loadBtn);
      actions.appendChild(removeBtn);
      body.appendChild(title);
      body.appendChild(sub);
      body.appendChild(actions);
      card.appendChild(pinScreen);
      card.appendChild(body);
      pinGrid.appendChild(card);
    });
  }

  function pinCurrent() {
    if (pins.length >= MAX_PINS) { toast('Compare tray is full (3 / 3). Remove one pin first.'); return; }
    var face = currentFace();
    var snapshot = { text: state.text, face: state.face, look: state.look, frame: state.frame, mode: state.mode, size: state.size, wght: clampWght(face, state.wght), wdth: clampWdth(face, state.wdth) };
    for (var i = 0; i < pins.length; i++) {
      var p = pins[i];
      if (p.text === snapshot.text && p.face === snapshot.face && p.look === snapshot.look && p.frame === snapshot.frame && p.mode === snapshot.mode && p.size === snapshot.size && p.wght === snapshot.wght && p.wdth === snapshot.wdth) {
        toast('That exact setup is already pinned.'); return;
      }
    }
    pins.push(snapshot);
    savePins();
    renderPins();
    toast('Pinned. Compare tray: ' + pins.length + ' / ' + MAX_PINS + '.');
  }

  /* ---------- Clipboard ---------- */
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function copyText(text, okMessage) {
    var fallback = function () {
      if (legacyCopy(text)) toast(okMessage);
      else toast('Copy was blocked by the browser. Select the text in the box and copy it manually.');
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { toast(okMessage); }, fallback);
    } else {
      fallback();
    }
  }

  function cssFor(face, wg, wd) {
    var out = 'font-family: ' + face.stack + ';';
    if (face.single) {
      out += '\nfont-weight: 400;';
    } else if (face.wdth) {
      out += '\nfont-weight: ' + wg + ';';
      out += '\nfont-stretch: ' + wd + '%;';
      out += '\nfont-variation-settings: "wght" ' + wg + ', "wdth" ' + wd + ';';
    } else {
      out += '\nfont-weight: ' + wg + ';';
      out += '\nfont-variation-settings: "wght" ' + wg + ';';
    }
    return out;
  }

  /* ---------- PNG export (2x, palette background or transparent) ---------- */
  var exporting = false;
  var FOOTER = 'fancyfonty.com/termina-font/';
  var UI_FONT = '"Archivo", "Segoe UI", Arial, sans-serif';
  var WF_SIZES = [24, 32, 44, 60, 80, 104];
  var PARAGRAPH = 'Wide geometric sans faces earn their space on posters, wayfinding, packaging and logotypes. Their round bowls and tall x-height hold up at a distance, and a wide capital H lets a single word carry a whole composition. At small sizes the same width eats lines quickly, so keep paragraph text in a narrower companion and reserve the extended cut for headlines, labels and numbers that need to arrive before the reader has time to think.';
  var GLYPH_LINES = ['ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz', '0123456789', '.,:;!?&@#%()[]{}<>+-=*/_\'"'];
  // Canvas 2D fontStretch accepts CSS keywords only (percent strings are ignored), and each keyword maps to a fixed wdth percent.
  // shortcut: PNG width snaps to those keyword stops (50-150%); on-screen preview uses the exact axis value. Upgrade only if browsers add arbitrary canvas font-variation support.
  var STRETCH_STOPS = [[50, 'ultra-condensed'], [62.5, 'extra-condensed'], [75, 'condensed'], [87.5, 'semi-condensed'], [100, 'normal'], [112.5, 'semi-expanded'], [125, 'expanded'], [150, 'extra-expanded']];
  function canvasStretch(face, wd) {
    if (face.single || !face.wdth) return { kw: 'normal', pct: 100 };
    var lo = face.wdth[0], hi = face.wdth[1], best = null;
    STRETCH_STOPS.forEach(function (s) {
      if (s[0] < lo || s[0] > hi) return;
      if (!best || Math.abs(s[0] - wd) < Math.abs(best[0] - wd)) best = s;
    });
    if (!best) return { kw: 'normal', pct: 100 };
    return { kw: best[1], pct: best[0] };
  }

  function setFont(ctx, face, wg, wd, px) {
    ctx.font = (face.single ? 400 : wg) + ' ' + px + 'px ' + face.css + ', sans-serif';
    if ('fontStretch' in ctx) { try { ctx.fontStretch = canvasStretch(face, wd).kw; } catch (e) {} }
  }
  function setUiFont(ctx, weight, px) {
    ctx.font = weight + ' ' + px + 'px ' + UI_FONT;
  }
  function axisLabel(face, wg, wd) {
    return face.single ? '400 only' : wg + ' wght' + (face.wdth ? ' / ' + wd + ' wdth' : '');
  }
  // Proportional faces vary in width per character, so every candidate line is measured with the active font.
  function wrapWords(ctx, line, maxWidth) {
    if (!line) return [''];
    if (ctx.measureText(line).width <= maxWidth) return [line];
    var out = [], current = '';
    line.split(' ').forEach(function (word) {
      if (!word) return;
      var candidate = current ? current + ' ' + word : word;
      if (ctx.measureText(candidate).width <= maxWidth) { current = candidate; return; }
      if (current) { out.push(current); current = ''; }
      if (ctx.measureText(word).width <= maxWidth) { current = word; return; }
      var piece = '';
      Array.from(word).forEach(function (ch) {
        if (piece && ctx.measureText(piece + ch).width > maxWidth) { out.push(piece); piece = ch; }
        else piece += ch;
      });
      current = piece;
    });
    if (current || !out.length) out.push(current);
    return out;
  }

  function exportPng() {
    if (exporting) return;
    var face = currentFace(), look = currentLook(), mode = currentMode();
    var btn = $('[data-download-png]');
    var text = state.text.replace(/[ \t]+$/gm, '') || 'WIDE GEOMETRY';
    var wg = clampWght(face, state.wght), wd = clampWdth(face, state.wdth);
    var wantTransparent = !!(transparentBox && transparentBox.checked);
    var transparent = wantTransparent && (mode.id === 'poster' || mode.id === 'glyphs');
    var stretch = canvasStretch(face, wd), effWd = stretch.pct;
    var snapNote = (!face.single && face.wdth && Math.abs(effWd - wd) > 0.01) ? '; width snapped to ' + effWd + '% for the PNG' : '';
    var scale = 2, basePx = state.size * scale;
    var pad = Math.max(36, Math.round(basePx * 0.4));
    var captionPx = Math.max(16, Math.round(basePx * 0.24));
    var footerPx = Math.max(15, Math.round(basePx * 0.22));
    var maxW = Math.round(basePx * 10);
    var measure = document.createElement('canvas').getContext('2d');
    exporting = true;
    if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); }

    function draw() {
      try {
        var canvas = document.createElement('canvas');
        var ctx = canvas.getContext('2d');
        if (!ctx) { throw new Error('Canvas is not available in this browser.'); }
        var rows = []; // {kind, text, px, wght, family, weight, color, lineH, gap, xoff}
        var truncated = false;
        var modeId = mode.id;
        if (modeId === 'poster') {
          setFont(measure, face, wg, wd, basePx);
          var lines = [];
          text.split('\n').forEach(function (line) { lines = lines.concat(wrapWords(measure, line.replace(/\s+$/, ''), maxW)); });
          truncated = lines.length > 18;
          if (truncated) lines = lines.slice(0, 18);
          var lineH = Math.round(basePx * 1.1);
          lines.forEach(function (l) { rows.push({ text: l, px: basePx, wght: wg, family: 'face', color: 'ink', lineH: lineH, gap: 0 }); });
        } else if (modeId === 'waterfall') {
          WF_SIZES.forEach(function (s) {
            var px = s * scale, line = text.split('\n')[0].replace(/\s+$/, '') || 'WIDE GEOMETRY';
            setFont(measure, face, wg, wd, px);
            var w0 = measure.measureText(line).width;
            if (w0 > maxW) { px = Math.max(18, Math.floor(px * maxW / w0)); setFont(measure, face, wg, wd, px); }
            rows.push({ text: line, px: px, wght: wg, family: 'face', color: 'ink', lineH: Math.round(px * 1.2), gap: Math.round(px * 0.12) });
          });
        } else if (modeId === 'ladder') {
          var stops = face.single ? [{ w: 400, name: 'Regular' }] : WEIGHT_STOPS.filter(function (s) { return s.w >= face.wght[0] && s.w <= face.wght[1]; });
          var lpx = Math.round(basePx * 0.72);
          var lLabelPx = Math.max(15, Math.round(lpx * 0.3));
          var lSample = (text.split('\n')[0] || 'WIDE GEOMETRY').slice(0, 28);
          rows.meta = { labelPx: lLabelPx, labelW: Math.round(lpx * 2.9) };
          stops.forEach(function (s) {
            rows.push({ text: lSample, label: s.name + ' ' + s.w, px: lpx, wght: face.single ? 400 : s.w, family: 'face', color: 'ink', lineH: Math.round(lpx * 1.12), gap: Math.round(lpx * 0.1) });
          });
        } else if (modeId === 'paragraph') {
          var ppx = 44;
          setFont(measure, face, wg, wd, ppx);
          var plines = wrapWords(measure, PARAGRAPH, maxW);
          var plh = Math.round(ppx * 1.5);
          plines.forEach(function (l) { rows.push({ text: l, px: ppx, wght: wg, family: 'face', color: 'ink', lineH: plh, gap: 0 }); });
          rows.push({ text: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789', px: ppx, wght: wg, family: 'face', color: 'accent', lineH: Math.round(ppx * 1.6), gap: 0, extraTop: 26 });
        } else if (modeId === 'glyphs') {
          var gpx = Math.max(40, Math.round(basePx * 0.5));
          setFont(measure, face, wg, wd, gpx);
          GLYPH_LINES.forEach(function (gl) {
            wrapWords(measure, gl, maxW).forEach(function (l) {
              rows.push({ text: l, px: gpx, wght: wg, family: 'face', color: 'ink', lineH: Math.round(gpx * 1.45), gap: 0 });
            });
          });
        }

        // Measure the content block.
        var contentW = basePx * 3;
        var contentH = 0;
        rows.forEach(function (r, i) {
          setFont(measure, face, r.wght, wd, r.px);
          var w0 = measure.measureText(r.text).width;
          if (r.label) w0 += rows.meta.labelW;
          if (w0 > contentW) contentW = w0;
          if (r.extraTop) contentH += r.extraTop;
          contentH += r.lineH + (r.gap || 0);
        });
        contentW = Math.ceil(contentW);
        contentH = Math.ceil(contentH);

        var metaText = ('SPECIMEN / ' + mode.name + ' / ' + face.name + ' / ' + axisLabel(face, wg, effWd) + ' / ' + look.name).toUpperCase();
        var tag = face.name + ' / ' + axisLabel(face, wg, effWd) + ' / ' + look.name + ' / ' + mode.name;
        setUiFont(measure, 600, captionPx); var metaW = measure.measureText(metaText).width;
        setUiFont(measure, 500, footerPx); var footW = measure.measureText(FOOTER).width; var tagW = measure.measureText(tag).width;

        var w, h, contentTop, footTop, ruleTop;
        if (transparent) {
          w = Math.ceil(pad * 2 + contentW);
          h = Math.ceil(pad * 2 + contentH);
          contentTop = pad;
        } else {
          w = Math.ceil(pad * 2 + Math.max(contentW, metaW, footW + 28 + tagW));
          var metaRowH = Math.round(captionPx * 1.9);
          ruleTop = pad + metaRowH;
          contentTop = ruleTop + 30;
          var afterContent = contentTop + contentH + 28;
          footTop = afterContent;
          h = Math.ceil(afterContent + Math.round(footerPx * 1.6) + Math.round(pad * 0.8));
        }
        if (w % 2) w += 1;
        if (h % 2) h += 1;
        canvas.width = w; canvas.height = h;
        ctx = canvas.getContext('2d');
        ctx.textBaseline = 'top';
        if (!transparent) {
          ctx.fillStyle = look.bg;
          ctx.fillRect(0, 0, w, h);
          // Top meta line + rule
          setUiFont(ctx, 600, captionPx);
          ctx.fillStyle = look.accent;
          ctx.fillText(metaText, pad, pad);
          ctx.fillStyle = look.accent;
          ctx.fillRect(pad, ruleTop, w - pad * 2, Math.max(2, Math.round(captionPx * 0.12)));
        }

        var y = contentTop;
        var labelW = rows.meta ? rows.meta.labelW : 0;
        rows.forEach(function (r) {
          if (r.extraTop) y += r.extraTop;
          setFont(ctx, face, r.wght, wd, r.px);
          if (r.label) {
            setUiFont(ctx, 500, rows.meta.labelPx);
            ctx.fillStyle = look.dim;
            ctx.fillText(r.label, pad, y + Math.round(r.px * 0.18));
          }
          setFont(ctx, face, r.wght, wd, r.px);
          ctx.fillStyle = r.color === 'accent' ? look.accent : look.ink;
          ctx.fillText(r.text, pad + labelW, y);
          y += r.lineH + (r.gap || 0);
        });

        if (!transparent) {
          var lineY = footTop - 14;
          ctx.fillStyle = look.dim;
          ctx.fillRect(pad, lineY, w - pad * 2, 1);
          setUiFont(ctx, 500, footerPx);
          ctx.fillStyle = look.dim;
          ctx.fillText(FOOTER, pad, footTop);
          ctx.fillText(tag, w - pad - tagW, footTop);
        }

        var name = 'termina-font-' + look.id + '-' + face.id + '-' + mode.id + '.png';
        var ignoredNote = wantTransparent && !transparent ? '; background kept for this layout' : '';
        function done(blob, saved) {
          exporting = false;
          if (btn) { btn.disabled = false; btn.removeAttribute('aria-busy'); }
          if (!blob && !saved) { toast('PNG export failed in this browser. Try a Chromium browser or take a screenshot instead.'); return; }
          if (blob) {
            var url = URL.createObjectURL(blob);
            var a = document.createElement('a');
            a.href = url; a.download = name;
            document.body.appendChild(a); a.click(); document.body.removeChild(a);
            window.setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
          }
          toast('PNG saved at 2x: ' + w + ' x ' + h + ' px' + (transparent ? ' (transparent background)' : '') + (truncated ? '; only the first 18 lines were exported' : '') + ignoredNote + snapNote + '.');
        }
        if (canvas.toBlob) canvas.toBlob(done, 'image/png');
        else {
          try {
            var a2 = document.createElement('a'); a2.href = canvas.toDataURL('image/png'); a2.download = name;
            document.body.appendChild(a2); a2.click(); document.body.removeChild(a2);
            done(null, true);
          } catch (e) { done(null); }
        }
      } catch (e) {
        exporting = false;
        if (btn) { btn.disabled = false; btn.removeAttribute('aria-busy'); }
        toast('PNG export failed: ' + e.message);
      }
    }

    var loaded = false;
    function run() { if (loaded) return; loaded = true; draw(); }
    if (document.fonts && document.fonts.load) {
      var faceSpec = (face.single ? 400 : wg) + ' ' + basePx + 'px ' + face.css;
      Promise.all([
        document.fonts.load(faceSpec).catch(function () {}),
        document.fonts.load('600 ' + captionPx + 'px "Archivo"').catch(function () {}),
        document.fonts.load('500 ' + footerPx + 'px "Archivo"').catch(function () {})
      ]).then(run, run);
      window.setTimeout(run, 1800);
    } else run();
  }

  /* ---------- Lab wiring ---------- */
  function bindLab() {
    if (textArea) {
      textArea.addEventListener('input', function () {
        state = sanitizeState(Object.assign({}, state, { text: cleanText(textArea.value) }));
        saveState();
        render();
      });
    }
    if (faceSel) faceSel.addEventListener('change', function () {
      setState({ face: faceSel.value }, { toast: 'Face: ' + (FACE_MAP[faceSel.value] ? FACE_MAP[faceSel.value].name : faceSel.value) + '.' });
    });
    if (lookSel) lookSel.addEventListener('change', function () {
      setState({ look: lookSel.value }, { toast: 'Palette: ' + (LOOK_MAP[lookSel.value] ? LOOK_MAP[lookSel.value].name : lookSel.value) + '.' });
    });
    $$('[data-frame-opt]').forEach(function (b) { b.addEventListener('click', function () { setState({ frame: b.dataset.frameOpt }); }); });
    $$('[data-mode-opt]').forEach(function (b) {
      b.addEventListener('click', function () {
        var m = MODE_MAP[b.dataset.modeOpt];
        setState({ mode: b.dataset.modeOpt }, { toast: 'Layout: ' + (m ? m.name : b.dataset.modeOpt) + '.' });
      });
    });
    $$('[data-size-opt]').forEach(function (b) { b.addEventListener('click', function () { setState({ size: Number(b.dataset.sizeOpt) }); }); });
    $$('[data-wght-opt]').forEach(function (b) {
      b.addEventListener('click', function () {
        var face = currentFace();
        if (face.single) return;
        var w = Number(b.dataset.wghtOpt);
        setState({ wght: w }, { toast: 'Weight: ' + w + ' ' + weightName(w) + '.' });
      });
    });
    $$('[data-wdth-opt]').forEach(function (b) {
      b.addEventListener('click', function () {
        var face = currentFace();
        if (face.single || !face.wdth) return;
        var v = clampWdth(face, Number(b.dataset.wdthOpt));
        setState({ wdth: v }, { toast: 'Width: ' + v + '%.' });
      });
    });
    if (wghtRange) {
      wghtRange.addEventListener('input', function () { setState({ wght: Number(wghtRange.value) }); });
      wghtRange.addEventListener('change', function () { var w = clampWght(currentFace(), Number(wghtRange.value)); if (!currentFace().single) toast('Weight: ' + w + ' ' + weightName(w) + '.'); });
    }
    if (wdthRange) {
      wdthRange.addEventListener('input', function () { setState({ wdth: Number(wdthRange.value) }); });
      wdthRange.addEventListener('change', function () { var f = currentFace(); if (f.wdth) toast('Width: ' + clampWdth(f, Number(wdthRange.value)) + '%.'); });
    }
    $$('[data-sample]').forEach(function (b) {
      b.addEventListener('click', function () {
        var idx = Number(b.dataset.sample);
        if (!SAMPLES[idx]) return;
        setState({ text: SAMPLES[idx] }, { toast: 'Sample loaded into the Specimen Press.' });
        if (textArea) textArea.focus({ preventScroll: true });
      });
    });
    $$('[data-look-apply]').forEach(function (b) {
      b.addEventListener('click', function () {
        var look = LOOK_MAP[b.dataset.lookApply];
        if (!look) return;
        var f = FACE_MAP[look.face];
        var patch = { look: look.id, face: look.face, frame: 'crop', mode: 'poster', wght: 700, wdth: f.wdth ? Math.min(125, f.wdth[1]) : 100 };
        setState(patch, { toast: 'Press set to ' + look.name + ' with ' + f.name + '.' });
        scrollToStage();
      });
    });
    var pinBtn = $('[data-pin-current]');
    if (pinBtn) pinBtn.addEventListener('click', pinCurrent);
    var clearBtn = $('[data-clear-pins]');
    if (clearBtn) clearBtn.addEventListener('click', function () {
      if (!pins.length) { toast('Compare tray is already empty.'); return; }
      pins = [];
      savePins();
      renderPins();
      toast('Compare tray cleared.');
    });
    var shuffleBtn = $('[data-sp-shuffle]');
    if (shuffleBtn) shuffleBtn.addEventListener('click', function () {
      var setup = null;
      for (var tries = 0; tries < 16; tries++) {
        var f = FACES[Math.floor(Math.random() * FACES.length)];
        var ws = WEIGHT_STOPS.filter(function (s) { return s.w >= f.wght[0] && s.w <= f.wght[1]; });
        var cand = {
          face: f.id,
          wght: f.single ? 400 : ws[Math.floor(Math.random() * ws.length)].w,
          wdth: f.wdth ? clampWdth(f, [f.wdth[0], 100, 112, 125, f.wdth[1]][Math.floor(Math.random() * 5)]) : 100,
          look: LOOKS[Math.floor(Math.random() * LOOKS.length)].id,
          frame: FRAMES[Math.floor(Math.random() * FRAMES.length)].id,
          mode: MODES[Math.floor(Math.random() * MODES.length)].id,
          size: SIZES[Math.floor(Math.random() * SIZES.length)]
        };
        if (!setup || cand.face !== state.face || cand.look !== state.look) setup = cand;
        if (cand.face !== state.face && cand.look !== state.look) { setup = cand; break; }
      }
      if (setup) {
        setState(setup, { toast: 'Shuffled: ' + FACE_MAP[setup.face].name + ' / ' + LOOK_MAP[setup.look].name + '.' });
        scrollToStage();
      }
    });
    var cssBtn = $('[data-copy-css]');
    if (cssBtn) cssBtn.addEventListener('click', function () {
      var face = currentFace();
      var wg = clampWght(face, state.wght), wd = clampWdth(face, state.wdth);
      copyText(cssFor(face, wg, wd), 'CSS copied: ' + face.name + ', weight ' + wg + (face.wdth && !face.single ? ', width ' + wd : '') + '.');
    });
    var pngBtn = $('[data-download-png]');
    if (pngBtn) pngBtn.addEventListener('click', exportPng);
    var printBtn = $('[data-sp-print]');
    if (printBtn) printBtn.addEventListener('click', function () { try { window.print(); } catch (e) {} });
  }

  function init() {
    try { document.documentElement.classList.add('js'); } catch (e) {}
    var savedTheme = safeGet(KEY_THEME);
    applyTheme(savedTheme === 'dark' ? 'dark' : 'light');
    render();
    renderPins();
    bindLab();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
