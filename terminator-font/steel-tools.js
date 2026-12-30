/* Steel Foundry Lab controller - page-scoped to /terminator-font/. No user text is ever sent anywhere. */
(function () {
  'use strict';
  var DATA = {"FACES":[{"id":"anton","name":"Anton","css":"\"Anton\"","stack":"\"Anton\", Impact, \"Haettenschweiler\", \"Arial Narrow Bold\", sans-serif","weight":"400"},{"id":"bebas-neue","name":"Bebas Neue","css":"\"Bebas Neue\"","stack":"\"Bebas Neue\", \"Arial Narrow\", \"Helvetica Neue\", Impact, sans-serif","weight":"400"},{"id":"russo-one","name":"Russo One","css":"\"Russo One\"","stack":"\"Russo One\", \"Trebuchet MS\", \"Segoe UI\", sans-serif","weight":"400"},{"id":"black-ops-one","name":"Black Ops One","css":"\"Black Ops One\"","stack":"\"Black Ops One\", Impact, \"Arial Black\", sans-serif","weight":"400"},{"id":"saira-stencil-one","name":"Saira Stencil One","css":"\"Saira Stencil One\"","stack":"\"Saira Stencil One\", \"Arial Narrow\", \"Segoe UI\", sans-serif","weight":"400"},{"id":"wallpoet","name":"Wallpoet","css":"\"Wallpoet\"","stack":"\"Wallpoet\", Impact, \"Arial Narrow Bold\", sans-serif","weight":"400"},{"id":"teko","name":"Teko","css":"\"Teko\"","stack":"\"Teko\", \"Arial Narrow\", \"Segoe UI\", sans-serif","weight":"700"},{"id":"chakra-petch","name":"Chakra Petch","css":"\"Chakra Petch\"","stack":"\"Chakra Petch\", \"Segoe UI\", Tahoma, sans-serif","weight":"700"},{"id":"rajdhani","name":"Rajdhani","css":"\"Rajdhani\"","stack":"\"Rajdhani\", \"Segoe UI\", Tahoma, sans-serif","weight":"700"},{"id":"orbitron","name":"Orbitron","css":"\"Orbitron\"","stack":"\"Orbitron\", \"Eurostile\", \"Segoe UI\", sans-serif","weight":"800"},{"id":"michroma","name":"Michroma","css":"\"Michroma\"","stack":"\"Michroma\", \"Arial Black\", \"Segoe UI\", sans-serif","weight":"400"},{"id":"oxanium","name":"Oxanium","css":"\"Oxanium\"","stack":"\"Oxanium\", \"Segoe UI\", Tahoma, sans-serif","weight":"700"}],"LOOKS":[{"id":"molten-orange","name":"Molten Orange","group":"molten","face":"anton","theme":"dark","bg":"#0C0806","panel":"#1A110C","bar":"#261810","ink":"#FFF3E6","dim":"#D8B79E","accent":"#FF7A1A","accent2":"#FFC24B"},{"id":"furnace-glow","name":"Furnace Glow","group":"molten","face":"russo-one","theme":"dark","bg":"#140A04","panel":"#241207","bar":"#32190A","ink":"#FFF1DC","dim":"#DDB68E","accent":"#FF9E2C","accent2":"#FFD66B"},{"id":"slag-red","name":"Slag Red","group":"molten","face":"black-ops-one","theme":"dark","bg":"#120607","panel":"#210B0D","bar":"#2E1013","ink":"#FFE8E5","dim":"#D9A6A2","accent":"#FF5A45","accent2":"#FFB36B"},{"id":"white-heat","name":"White Heat","group":"molten","face":"bebas-neue","theme":"dark","bg":"#0D0E10","panel":"#181B1E","bar":"#23272B","ink":"#F7F9FA","dim":"#AEB8C0","accent":"#FFE7C2","accent2":"#FF8C42"},{"id":"ember-core","name":"Ember Core","group":"molten","face":"oxanium","theme":"dark","bg":"#100805","panel":"#1D0F09","bar":"#2A160D","ink":"#FFEEDF","dim":"#D3AE95","accent":"#FF6B2C","accent2":"#FFD166"},{"id":"crucible","name":"Crucible","group":"molten","face":"saira-stencil-one","theme":"dark","bg":"#0B0A09","panel":"#171512","bar":"#221F1A","ink":"#F7F0E4","dim":"#C0B29A","accent":"#F2A33A","accent2":"#FF6A3D"},{"id":"gunmetal","name":"Gunmetal","group":"gunmetal","face":"chakra-petch","theme":"dark","bg":"#0F1215","panel":"#181D22","bar":"#222930","ink":"#EEF2F5","dim":"#A6B2BC","accent":"#8FB3D9","accent2":"#FFB454"},{"id":"cold-rolled","name":"Cold Rolled","group":"gunmetal","face":"rajdhani","theme":"dark","bg":"#10151A","panel":"#1A222A","bar":"#24303A","ink":"#F1F6FA","dim":"#AAB9C6","accent":"#6FC3E8","accent2":"#FFD166"},{"id":"blued-steel","name":"Blued Steel","group":"gunmetal","face":"orbitron","theme":"dark","bg":"#0A0F1A","panel":"#111A2B","bar":"#18243A","ink":"#EAF1FF","dim":"#A3B3D1","accent":"#6C9BFF","accent2":"#FFB86B"},{"id":"graphite","name":"Graphite","group":"gunmetal","face":"anton","theme":"dark","bg":"#111214","panel":"#1B1D20","bar":"#26292D","ink":"#F2F3F4","dim":"#B0B5BB","accent":"#D7DEE5","accent2":"#FF8A3D"},{"id":"brushed-alloy","name":"Brushed Alloy","group":"gunmetal","face":"michroma","theme":"dark","bg":"#14171A","panel":"#20252A","bar":"#2C333A","ink":"#F5F7F8","dim":"#B5BEC6","accent":"#C9D6E0","accent2":"#FFB347"},{"id":"shot-blast","name":"Shot Blast","group":"gunmetal","face":"teko","theme":"dark","bg":"#0D0F11","panel":"#171A1D","bar":"#21262A","ink":"#F0F3F4","dim":"#A9B2B9","accent":"#FF7A1A","accent2":"#9AD5FF"},{"id":"liquid-chrome","name":"Liquid Chrome","group":"chrome","face":"russo-one","theme":"dark","bg":"#0B0D10","panel":"#15191E","bar":"#20262E","ink":"#F7FAFC","dim":"#B4C0CB","accent":"#E8F3FF","accent2":"#7FD3FF"},{"id":"mirror-plate","name":"Mirror Plate","group":"chrome","face":"anton","theme":"dark","bg":"#101215","panel":"#1B1F24","bar":"#272C33","ink":"#FAFBFC","dim":"#BBC4CC","accent":"#FFFFFF","accent2":"#FFB35C"},{"id":"blue-chrome","name":"Blue Chrome","group":"chrome","face":"oxanium","theme":"dark","bg":"#08111F","panel":"#0F1D33","bar":"#162846","ink":"#ECF4FF","dim":"#A0B9D9","accent":"#66C7FF","accent2":"#FFD166"},{"id":"rose-alloy","name":"Rose Alloy","group":"chrome","face":"bebas-neue","theme":"dark","bg":"#150B10","panel":"#24121B","bar":"#321A25","ink":"#FFF0F5","dim":"#D6AEBE","accent":"#FF8FB8","accent2":"#FFD27D"},{"id":"neon-edge","name":"Neon Edge","group":"chrome","face":"chakra-petch","theme":"dark","bg":"#07080E","panel":"#10121F","bar":"#181B2E","ink":"#F3F4FF","dim":"#AFB4D6","accent":"#FF3D81","accent2":"#39E7FF"},{"id":"black-chrome","name":"Black Chrome","group":"chrome","face":"wallpoet","theme":"dark","bg":"#070809","panel":"#111314","bar":"#1B1E20","ink":"#F4F6F7","dim":"#AEB5B9","accent":"#D7E1E8","accent2":"#FF7A1A"},{"id":"oxide","name":"Oxide","group":"rust","face":"saira-stencil-one","theme":"dark","bg":"#140B07","panel":"#22130C","bar":"#301B11","ink":"#FFF0E4","dim":"#D2AC94","accent":"#E0662E","accent2":"#E8B04A"},{"id":"primer-red","name":"Primer Red","group":"rust","face":"black-ops-one","theme":"dark","bg":"#150808","panel":"#241010","bar":"#321717","ink":"#FFEDEA","dim":"#D6A7A0","accent":"#E14B3B","accent2":"#F5C26B"},{"id":"scrap-yard","name":"Scrap Yard","group":"rust","face":"teko","theme":"dark","bg":"#100E0A","panel":"#1C1912","bar":"#28231A","ink":"#F5EFE2","dim":"#C5B79E","accent":"#D9A441","accent2":"#8FBF8A"},{"id":"salt-air","name":"Salt Air","group":"rust","face":"rajdhani","theme":"dark","bg":"#0C1213","panel":"#142021","bar":"#1C2C2D","ink":"#EAF6F3","dim":"#A3BFBA","accent":"#4FC3B4","accent2":"#E6A15C"},{"id":"weld-seam","name":"Weld Seam","group":"rust","face":"wallpoet","theme":"dark","bg":"#0D0C0B","panel":"#191715","bar":"#25221F","ink":"#F8F2E9","dim":"#C0B4A4","accent":"#FF8C42","accent2":"#FFE08A"},{"id":"old-iron","name":"Old Iron","group":"rust","face":"michroma","theme":"dark","bg":"#0E0F0D","panel":"#191B17","bar":"#242720","ink":"#F0F2E9","dim":"#B4BBA8","accent":"#C98B4A","accent2":"#9FC49A"},{"id":"night-ops","name":"Night Ops","group":"night-ops","face":"chakra-petch","theme":"dark","bg":"#06090D","panel":"#0D141C","bar":"#14202C","ink":"#EAF2FB","dim":"#9CB0C4","accent":"#3DDC97","accent2":"#FFB547"},{"id":"tactical-black","name":"Tactical Black","group":"night-ops","face":"anton","theme":"dark","bg":"#080909","panel":"#131515","bar":"#1D2020","ink":"#F1F4F3","dim":"#A9B3B0","accent":"#D5E0DA","accent2":"#FF6B4A"},{"id":"alert-red","name":"Alert Red","group":"night-ops","face":"black-ops-one","theme":"dark","bg":"#100607","panel":"#1D0B0D","bar":"#2A1013","ink":"#FFE9E7","dim":"#D4A09D","accent":"#FF4D4D","accent2":"#FFC24B"},{"id":"hazard-yellow","name":"Hazard Yellow","group":"night-ops","face":"bebas-neue","theme":"dark","bg":"#0C0C08","panel":"#17170F","bar":"#242417","ink":"#FBF8E4","dim":"#C6C0A0","accent":"#FFD23F","accent2":"#FF7A1A"},{"id":"radar-green","name":"Radar Green","group":"night-ops","face":"oxanium","theme":"dark","bg":"#05100A","panel":"#0A1B11","bar":"#0F2719","ink":"#E6FFF0","dim":"#96C5A9","accent":"#4DFF9A","accent2":"#FFE066"},{"id":"steel-blue","name":"Steel Blue","group":"night-ops","face":"orbitron","theme":"dark","bg":"#08101A","panel":"#101D2E","bar":"#172A42","ink":"#EBF3FF","dim":"#9FB6D0","accent":"#5CB8FF","accent2":"#FFC857"},{"id":"blueprint","name":"Blueprint","group":"foundry-print","face":"michroma","theme":"light","bg":"#E8F0F8","panel":"#F7FAFD","bar":"#D7E4F2","ink":"#0B2239","dim":"#405F7C","accent":"#0A5CAD","accent2":"#9A4200"},{"id":"spec-sheet","name":"Spec Sheet","group":"foundry-print","face":"chakra-petch","theme":"light","bg":"#F2F1EC","panel":"#FBFAF7","bar":"#E4E2DA","ink":"#1B1D1F","dim":"#52565A","accent":"#B4441C","accent2":"#0D5C63"},{"id":"stencil-cream","name":"Stencil Cream","group":"foundry-print","face":"saira-stencil-one","theme":"light","bg":"#F5EEDF","panel":"#FCF8EF","bar":"#E9DFC9","ink":"#291F12","dim":"#65543E","accent":"#A33B12","accent2":"#1F5A44"},{"id":"telex","name":"Telex","group":"foundry-print","face":"rajdhani","theme":"light","bg":"#EEF0EC","panel":"#F9FBF7","bar":"#DEE3DB","ink":"#151B17","dim":"#4B554E","accent":"#155E4B","accent2":"#8A3B12"},{"id":"newsprint-steel","name":"Newsprint Steel","group":"foundry-print","face":"bebas-neue","theme":"light","bg":"#EEECE6","panel":"#F8F7F3","bar":"#DFDCD4","ink":"#171717","dim":"#4F4E4A","accent":"#264D73","accent2":"#8F3A1C"},{"id":"silver-gelatin","name":"Silver Gelatin","group":"foundry-print","face":"teko","theme":"light","bg":"#E9EBEE","panel":"#F7F8FA","bar":"#D7DBE0","ink":"#15181C","dim":"#4A525B","accent":"#284B7A","accent2":"#8C3A2A"}],"FRAMES":[{"id":"rivet","name":"Rivet Plate","note":"Heavy plate border with four corner rivets."},{"id":"hazard","name":"Hazard Stripe","note":"Diagonal caution stripes across the top edge."},{"id":"hud","name":"HUD Bracket","note":"Corner brackets and a small readout strip."},{"id":"spec","name":"Spec Plate","note":"Engineering spec plate with header and footer cells."},{"id":"stamp","name":"Stamp Border","note":"Double-rule border with an inked stamp offset."},{"id":"bare","name":"Bare","note":"Just the text on the chosen background."}],"EFFECTS":[{"id":"clean","name":"Clean","note":"No overlay. Crisp edges for reading and screenshots."},{"id":"brushed","name":"Brushed","note":"Fine horizontal grain and a soft metallic sheen."},{"id":"heat","name":"Heat","note":"Warm bloom and halftone shimmer, like hot metal under a work light."}],"COPY_STYLES":[{"id":"a-slug","group":"ascii","name":"Lowercase Slug","safe":true,"prefix":"","suffix":"","case":"lower","spaces":"-"},{"id":"a-tag","group":"ascii","name":"Colon Tag","safe":true,"prefix":"font:","suffix":"","case":"lower","spaces":"-"},{"id":"a-env","group":"ascii","name":"Env Key","safe":true,"prefix":"FONT=","suffix":"","case":"upper","spaces":"_"},{"id":"a-file","group":"ascii","name":"Font File","safe":true,"prefix":"","suffix":".ttf","case":"lower","spaces":"-"},{"id":"a-path","group":"ascii","name":"Stack Path","safe":true,"prefix":"fonts/","suffix":"","case":"lower","spaces":"-"},{"id":"a-ident","group":"ascii","name":"Dotted ID","safe":true,"prefix":"steel.","suffix":".v1","case":"lower","spaces":"-"},{"id":"a-ready","group":"ascii","name":"Status Token","safe":true,"prefix":"READY-","suffix":"","case":"upper","spaces":"-"},{"id":"a-channel","group":"ascii","name":"Channel Key","safe":true,"prefix":"ch_","suffix":"","case":"lower","spaces":"_"},{"id":"u-sansbold","group":"heavy","name":"Sans Bold Plate","map":"sansBold"},{"id":"u-boldserif","group":"heavy","name":"Bold Serif Slab","map":"boldSerif"},{"id":"u-bolditalic","group":"heavy","name":"Bold Italic Script","map":"boldItalic"},{"id":"u-monobold","group":"heavy","name":"Mono Bold Stamp","map":"monoBold"},{"id":"u-double","group":"heavy","name":"Double-Struck Blueprint","map":"double"},{"id":"u-fullwidth","group":"heavy","name":"Fullwidth Steel","map":"fullwidth"},{"id":"u-squared","group":"heavy","name":"Squared Title Blocks","map":"squared","case":"upper"},{"id":"u-fraktur","group":"heavy","name":"Blackletter Plate","map":"fraktur"},{"id":"k-slash","group":"marks","name":"Slash Frame","prefix":"╱ ","suffix":" ╱"},{"id":"k-heavy","group":"marks","name":"Heavy Slash","prefix":"⟋ ","suffix":" ⟍"},{"id":"k-strike","group":"marks","name":"Strike Through","strike":"long"},{"id":"k-short","group":"marks","name":"Short Strike","strike":"short"},{"id":"k-spark","group":"marks","name":"High Voltage","prefix":"⚡ ","suffix":" ⚡"},{"id":"k-fire","group":"marks","name":"Forge Flames","prefix":"🔥 ","suffix":" 🔥"},{"id":"k-gear","group":"marks","name":"Gear Mark","prefix":"⚙ ","suffix":" ⚙"},{"id":"k-warning","group":"marks","name":"Hazard Sign","prefix":"⚠ ","suffix":" ⚠"},{"id":"s-billing","group":"scene","name":"Billing Tag","prefix":"STARRING: ","suffix":"","case":"upper"},{"id":"s-reel","group":"scene","name":"Reel Label","prefix":"REEL 01 / ","suffix":"","case":"upper"},{"id":"s-plate","group":"scene","name":"Plate Bracket","prefix":"【 ","suffix":" 】"},{"id":"s-bolt","group":"scene","name":"Bolt Frame","prefix":"▚ ","suffix":" ▞"},{"id":"s-hud","group":"scene","name":"HUD Alert","prefix":"[!] ","suffix":" [!]","case":"upper"},{"id":"s-serial","group":"scene","name":"Serial Unit","prefix":"UNIT-","suffix":"-01","case":"upper","spaces":"-"},{"id":"s-scene","group":"scene","name":"Scene Slate","prefix":"SCENE 01 :: ","suffix":"","case":"upper"},{"id":"s-credit","group":"scene","name":"Credit Rule","prefix":"── ","suffix":" ──"}]};
  var FACES = DATA.FACES, LOOKS = DATA.LOOKS, FRAMES = DATA.FRAMES, EFFECTS = DATA.EFFECTS, COPY_STYLES = DATA.COPY_STYLES;
  var KEY_STATE = 'ff-steel-state', KEY_PINS = 'ff-steel-pins', KEY_THEME = 'ff-steel-theme';
  var MAX_TEXT = 200, MAX_PINS = 3, SIZES = [40, 56, 72];
  var DEFAULT_TEXT = 'STEEL FOUNDRY';
  var DEFAULT_STATE = { text: DEFAULT_TEXT, face: 'anton', look: 'molten-orange', frame: 'rivet', effect: 'clean', size: 56 };
  var SAMPLES = ['STEEL FOUNDRY', 'MACHINE AGE', 'HEAVY PLATE', 'FORGE 1991'];
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function has(obj, key) { return typeof key === 'string' && Object.prototype.hasOwnProperty.call(obj, key); }
  function mapById(list) { var m = {}; list.forEach(function (x) { m[x.id] = x; }); return m; }
  var FACE_MAP = mapById(FACES), LOOK_MAP = mapById(LOOKS), FRAME_MAP = mapById(FRAMES), EFFECT_MAP = mapById(EFFECTS), STYLE_MAP = mapById(COPY_STYLES);

  function safeGet(key) {
    try { var raw = window.localStorage.getItem(key); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
  }
  function safeSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) {}
  }
  function cleanText(value) { return String(value).replace(/\r\n?/g, '\n').slice(0, MAX_TEXT); }

  function sanitizeState(raw) {
    var s = { text: DEFAULT_STATE.text, face: DEFAULT_STATE.face, look: DEFAULT_STATE.look, frame: DEFAULT_STATE.frame, effect: DEFAULT_STATE.effect, size: DEFAULT_STATE.size };
    if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
      if (typeof raw.text === 'string') s.text = cleanText(raw.text);
      if (has(FACE_MAP, raw.face)) s.face = raw.face;
      if (has(LOOK_MAP, raw.look)) s.look = raw.look;
      if (has(FRAME_MAP, raw.frame)) s.frame = raw.frame;
      if (has(EFFECT_MAP, raw.effect)) s.effect = raw.effect;
      if (SIZES.indexOf(Number(raw.size)) >= 0) s.size = Number(raw.size);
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
      out.push({ text: s.text, face: s.face, look: s.look, frame: s.frame, effect: s.effect, size: s.size });
    }
    return out;
  }

  var state = sanitizeState(safeGet(KEY_STATE));
  var pins = sanitizePins(safeGet(KEY_PINS));
  var toastTimer = 0;

  function toast(message) {
    var el = $('[data-sf-toast]');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('is-on'); }, 2800);
  }

  /* Theme */
  var themeBtn = $('[data-sf-theme]');
  function applyTheme(theme) {
    var light = theme === 'light';
    document.documentElement.dataset.theme = light ? 'light' : 'dark';
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(light));
      themeBtn.setAttribute('aria-label', light ? 'Switch to Steel Foundry dark theme' : 'Switch to Blueprint Proof light theme');
      var label = $('[data-sf-theme-label]', themeBtn);
      if (label) label.textContent = light ? 'Steel dark' : 'Blueprint light';
    }
    var meta = document.getElementById('sf-theme-color');
    if (meta) meta.setAttribute('content', light ? '#E8EEF4' : '#0A0C0E');
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      applyTheme(next);
      safeSet(KEY_THEME, JSON.stringify(next));
    });
  }

  /* Lab elements */
  var stage = $('#sf-stage'), screen = $('#sf-screen'), output = $('#sf-output');
  var stageMeta = $('#sf-stage-meta'), chromeTitle = $('#sf-chrome-title');
  var textArea = $('#sf-text'), countEl = $('#sf-count');
  var faceSel = $('#sf-face'), lookSel = $('#sf-look');
  var copyInput = $('#sf-copy-input'), pinGrid = $('#sf-pin-grid'), pinCount = $('#sf-pin-count');
  var transparentBox = $('#sf-transparent');

  function currentFace() { return FACE_MAP[state.face]; }
  function currentLook() { return LOOK_MAP[state.look]; }
  function currentFrame() { return FRAME_MAP[state.frame]; }
  function currentEffect() { return EFFECT_MAP[state.effect]; }
  function saveState() { safeSet(KEY_STATE, JSON.stringify(state)); }
  function savePins() { safeSet(KEY_PINS, JSON.stringify(pins)); }

  function render() {
    var face = currentFace(), look = currentLook(), frame = currentFrame(), effect = currentEffect();
    if (!stage || !screen || !output) return;
    stage.dataset.look = look.id;
    stage.dataset.frame = frame.id;
    stage.dataset.effect = effect.id;
    stage.style.setProperty('--sf-face-size', state.size + 'px');
    stage.style.setProperty('--sf-face', face.stack);
    stage.style.setProperty('--sf-face-weight', face.weight);
    output.textContent = state.text;
    if (chromeTitle) chromeTitle.textContent = face.name + ' / ' + look.name;
    // Live region: write only on change so typing does not re-announce the same setup on every keystroke.
    if (stageMeta) {
      var metaText = face.name + ' · ' + state.size + 'px · ' + look.name + ' · ' + frame.name + ' · ' + effect.name;
      if (stageMeta.textContent !== metaText) stageMeta.textContent = metaText;
    }
    if (countEl) countEl.textContent = state.text.length + ' / ' + MAX_TEXT;
    if (textArea && textArea.value !== state.text) textArea.value = state.text;
    if (faceSel && faceSel.value !== state.face) faceSel.value = state.face;
    if (lookSel && lookSel.value !== state.look) lookSel.value = state.look;
    $$('[data-frame-opt]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.frameOpt === state.frame)); });
    $$('[data-effect-opt]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.effectOpt === state.effect)); });
    $$('[data-size-opt]').forEach(function (b) { b.setAttribute('aria-pressed', String(Number(b.dataset.sizeOpt) === state.size)); });
  }

  function setState(patch, opts) {
    var next = sanitizeState(Object.assign({}, state, patch));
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
      empty.className = 'sf-pin-empty';
      empty.textContent = 'No pins yet. Set up the Lab above and choose "Pin current". Up to three setups sit side by side here so you can compare faces, sizes, frames, finishes and palettes without losing your place.';
      pinGrid.appendChild(empty);
      return;
    }
    pins.forEach(function (pin, index) {
      var face = FACE_MAP[pin.face], look = LOOK_MAP[pin.look], frame = FRAME_MAP[pin.frame], effect = EFFECT_MAP[pin.effect];
      var card = document.createElement('article');
      card.className = 'sf-pin';
      card.dataset.look = look.id;
      card.dataset.effect = effect.id;

      var pinScreen = document.createElement('div');
      pinScreen.className = 'sf-pin-screen';
      pinScreen.style.setProperty('--sf-pin-size', pin.size + 'px');
      pinScreen.style.fontFamily = face.stack;
      pinScreen.style.fontWeight = face.weight;
      var text = document.createElement('p');
      text.className = 'sf-pin-text';
      text.textContent = pin.text || '(empty text)';
      pinScreen.appendChild(text);

      var body = document.createElement('div');
      body.className = 'sf-pin-body';
      var title = document.createElement('p');
      title.className = 'sf-pin-title';
      title.textContent = face.name + ' · ' + pin.size + 'px';
      var sub = document.createElement('p');
      sub.className = 'sf-pin-sub';
      sub.textContent = look.name + ' · ' + frame.name + ' · ' + effect.name;
      var actions = document.createElement('div');
      actions.className = 'sf-pin-actions';
      var loadBtn = document.createElement('button');
      loadBtn.type = 'button';
      loadBtn.className = 'sf-pin-btn';
      loadBtn.textContent = 'Load';
      loadBtn.setAttribute('aria-label', 'Load pin ' + (index + 1) + ' into the Lab');
      loadBtn.addEventListener('click', function () {
        state = sanitizeState({ text: pin.text, face: pin.face, look: pin.look, frame: pin.frame, effect: pin.effect, size: pin.size });
        saveState();
        render();
        toast('Pin ' + (index + 1) + ' loaded into the Lab.');
        scrollToStage();
      });
      var removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'sf-pin-btn';
      removeBtn.textContent = 'Remove';
      removeBtn.setAttribute('aria-label', 'Remove pin ' + (index + 1));
      removeBtn.addEventListener('click', function () {
        pins.splice(index, 1);
        savePins();
        renderPins();
        toast('Pin removed. Compare tray: ' + pins.length + ' / ' + MAX_PINS + '.');
        // Cards were rebuilt: keep keyboard focus in the tray instead of dropping it to <body>.
        var btns = pinGrid ? pinGrid.querySelectorAll('.sf-pin-btn') : [];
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
    var snapshot = { text: state.text, face: state.face, look: state.look, frame: state.frame, effect: state.effect, size: state.size };
    for (var i = 0; i < pins.length; i++) {
      if (pins[i].text === snapshot.text && pins[i].face === snapshot.face && pins[i].look === snapshot.look && pins[i].frame === snapshot.frame && pins[i].effect === snapshot.effect && pins[i].size === snapshot.size) {
        toast('That exact setup is already pinned.'); return;
      }
    }
    pins.push(snapshot);
    savePins();
    renderPins();
    toast('Pinned. Compare tray: ' + pins.length + ' / ' + MAX_PINS + '.');
  }

  /* ---------- Copy styles ---------- */
  var DOUBLE_EXCEPTIONS = { C: 0x2102, H: 0x210D, N: 0x2115, P: 0x2119, Q: 0x211A, R: 0x211D, Z: 0x2124 };
  var SMALL_CAPS = { a: '\u1D00', b: '\u0299', c: '\u1D04', d: '\u1D05', e: '\u1D07', f: '\uA730', g: '\u0262', h: '\u029C', i: '\u026A', j: '\u1D0A', k: '\u1D0B', l: '\u029F', m: '\u1D0D', n: '\u0274', o: '\u1D0F', p: '\u1D18', q: 'q', r: '\u0280', s: '\uA731', t: '\u1D1B', u: '\u1D1C', v: '\u1D20', w: '\u1D21', x: 'x', y: '\u028F', z: '\u1D22' };
  function mapChar(map, ch) {
    var c = ch.codePointAt(0);
    var isUpper = c >= 65 && c <= 90, isLower = c >= 97 && c <= 122, isDigit = c >= 48 && c <= 57;
    var cp = function (start, code) { return String.fromCodePoint(start + code); };
    switch (map) {
      case 'sansBold': return isUpper ? cp(0x1D5D4, c - 65) : isLower ? cp(0x1D5EE, c - 97) : isDigit ? cp(0x1D7EC, c - 48) : ch;
      case 'boldSerif': return isUpper ? cp(0x1D400, c - 65) : isLower ? cp(0x1D41A, c - 97) : isDigit ? cp(0x1D7CE, c - 48) : ch;
      case 'boldItalic': return isUpper ? cp(0x1D468, c - 65) : isLower ? cp(0x1D482, c - 97) : isDigit ? cp(0x1D7CE, c - 48) : ch;
      case 'monoBold': return isUpper ? cp(0x1D63C, c - 65) : isLower ? cp(0x1D656, c - 97) : isDigit ? cp(0x1D7CE, c - 48) : ch;
      case 'fraktur': return isUpper ? cp(0x1D56C, c - 65) : isLower ? cp(0x1D586, c - 97) : isDigit ? cp(0x1D7CE, c - 48) : ch;
      case 'double': return isUpper ? String.fromCodePoint(DOUBLE_EXCEPTIONS[ch] || (0x1D538 + c - 65)) : isLower ? cp(0x1D552, c - 97) : isDigit ? cp(0x1D7D8, c - 48) : ch;
      case 'fullwidth': return c >= 33 && c <= 126 ? String.fromCodePoint(c + 0xFEE0) : c === 32 ? '\u3000' : ch;
      case 'squared': return isUpper ? cp(0x1F130, c - 65) : isLower ? cp(0x1F130, c - 97) : ch;
      case 'smallcaps': { var l = ch.toLowerCase(); return SMALL_CAPS[l] || ch; }
      default: return ch;
    }
  }
  function transformCopy(style, raw) {
    var t = String(raw || '').replace(/\s+/g, ' ').trim();
    if (style.safe) t = t.replace(/[^A-Za-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
    if (!t) t = DEFAULT_TEXT;
    if (style.case === 'upper') t = t.toUpperCase();
    if (style.case === 'lower') t = t.toLowerCase();
    if (style.spaces) t = t.replace(/ /g, style.spaces);
    if (style.map) t = Array.from(t).map(function (ch) { return mapChar(style.map, ch); }).join('');
    if (style.strike === 'long') t = Array.from(t).map(function (ch) { return ch === ' ' ? ch : ch + '\u0338'; }).join('');
    if (style.strike === 'short') t = Array.from(t).map(function (ch) { return ch === ' ' ? ch : ch + '\u0337'; }).join('');
    return (style.prefix || '') + t + (style.suffix || '');
  }
  function updateCopyOutputs() {
    var raw = copyInput ? copyInput.value : '';
    $$('.sf-copy-card').forEach(function (card) {
      var style = STYLE_MAP[card.dataset.styleId];
      var out = $('.sf-copy-out', card);
      if (style && out) out.textContent = transformCopy(style, raw);
    });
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

  /* ---------- PNG export (2x, palette background or transparent) ---------- */
  var exporting = false;
  var PROMPT = 'foundry@anvil:~$ ';
  var PNG_FOOTER = 'fancyfonty.com/terminator-font/';
  var UI_FONT = '"Chakra Petch", "Segoe UI", sans-serif';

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
      // A single word wider than the card: break it by character.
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
    var face = currentFace(), look = currentLook();
    var btn = $('[data-download-png]');
    var text = state.text.replace(/\s+$/, '') || DEFAULT_TEXT;
    var transparent = !!(transparentBox && transparentBox.checked);
    var scale = 2, px = state.size * scale;
    var pad = Math.max(34, Math.round(px * 0.42));
    var promptPx = Math.max(18, Math.round(px * 0.26));
    var footerPx = Math.max(16, Math.round(px * 0.22));
    var lineH = Math.round(px * 1.14);
    var promptRowH = Math.round(promptPx * 1.7);
    var footerH = Math.round(footerPx * 1.6);
    var footerGap = Math.round(px * 0.36);
    var maxTextW = Math.round(px * 12);
    var fontSpec = face.weight + ' ' + px + 'px ' + face.css + ', sans-serif';
    var promptFont = '700 ' + promptPx + 'px ' + UI_FONT;
    var footerFont = '500 ' + footerPx + 'px ' + UI_FONT;
    var fontLoadSpec = face.weight + ' ' + px + 'px ' + face.css;
    exporting = true;
    if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); }

    function draw() {
      var canvas = document.createElement('canvas');
      var ctx = canvas.getContext('2d');
      if (!ctx) { exporting = false; if (btn) { btn.disabled = false; btn.removeAttribute('aria-busy'); } toast('Canvas is not available in this browser.'); return; }

      // Measure title lines in the real display face, then prompt and footer in the UI face.
      ctx.font = fontSpec;
      var lines = [];
      text.split('\n').forEach(function (line) {
        lines = lines.concat(wrapWords(ctx, line.replace(/\s+$/, ''), maxTextW));
      });
      var truncated = lines.length > 18;
      if (truncated) lines = lines.slice(0, 18);
      var titleW = 0;
      lines.forEach(function (line) { titleW = Math.max(titleW, ctx.measureText(line).width); });

      ctx.font = promptFont;
      var promptW = ctx.measureText(PROMPT).width;
      ctx.font = footerFont;
      var footerW = ctx.measureText(PNG_FOOTER).width;
      var tag = face.name + ' / ' + look.name;
      var tagW = transparent ? 0 : ctx.measureText(tag).width;

      var contentW = Math.ceil(Math.max(titleW, promptW, footerW + (transparent ? 0 : footerGap + tagW), px * 5));
      // Keep the footer URL and tag on one row; widen the card slightly if the two would collide.
      if (!transparent) contentW = Math.max(contentW, Math.ceil(footerW + 20 + tagW));
      var w = Math.ceil(pad * 2 + contentW);
      var titleTop = pad + promptRowH;
      var footerTop = titleTop + lines.length * lineH + footerGap;
      var h = Math.ceil(footerTop + footerH + Math.round(pad * 0.85));

      canvas.width = w; canvas.height = h;
      ctx = canvas.getContext('2d');
      ctx.textBaseline = 'top';
      if (!transparent) {
        ctx.fillStyle = look.bg;
        ctx.fillRect(0, 0, w, h);
      }

      ctx.font = promptFont;
      ctx.fillStyle = look.accent;
      ctx.fillText(PROMPT, pad, pad);

      ctx.font = fontSpec;
      ctx.fillStyle = look.ink;
      lines.forEach(function (line, index) {
        ctx.fillText(line, pad, titleTop + index * lineH);
      });

      // Footer sits on its own row under the title so it can never overlap the last line.
      ctx.font = footerFont;
      ctx.globalAlpha = transparent ? 0.78 : 1;
      ctx.fillStyle = look.dim;
      ctx.fillText(PNG_FOOTER, pad, footerTop + Math.round((footerH - footerPx) * 0.5));
      if (!transparent) {
        ctx.fillText(tag, w - pad - tagW, footerTop + Math.round((footerH - footerPx) * 0.5));
      }
      ctx.globalAlpha = 1;

      var name = 'terminator-font-' + look.id + '-' + face.id + '.png';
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
        toast('PNG saved at 2x: ' + w + ' x ' + h + ' px' + (transparent ? ' (transparent background)' : '') + (truncated ? '; only the first 18 lines were exported' : '') + '.');
      }
      if (canvas.toBlob) canvas.toBlob(done, 'image/png');
      else {
        try {
          var a2 = document.createElement('a'); a2.href = canvas.toDataURL('image/png'); a2.download = name;
          document.body.appendChild(a2); a2.click(); document.body.removeChild(a2);
          done(null, true);
        } catch (e) { done(null); }
      }
    }

    var loaded = false;
    function run() { if (loaded) return; loaded = true; try { draw(); } catch (e) { exporting = false; if (btn) { btn.disabled = false; btn.removeAttribute('aria-busy'); } toast('PNG export failed: ' + e.message); } }
    if (document.fonts && document.fonts.load) {
      Promise.all([
        document.fonts.load(fontLoadSpec).catch(function () {}),
        document.fonts.load(promptFont).catch(function () {}),
        document.fonts.load(footerFont).catch(function () {})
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
    $$('[data-effect-opt]').forEach(function (b) { b.addEventListener('click', function () { setState({ effect: b.dataset.effectOpt }); }); });
    $$('[data-size-opt]').forEach(function (b) { b.addEventListener('click', function () { setState({ size: Number(b.dataset.sizeOpt) }); }); });
    $$('[data-sample]').forEach(function (b) {
      b.addEventListener('click', function () {
        var idx = Number(b.dataset.sample);
        if (!SAMPLES[idx]) return;
        setState({ text: SAMPLES[idx] }, { toast: 'Sample loaded into the Lab.' });
        if (textArea) textArea.focus({ preventScroll: true });
      });
    });
    $$('[data-look-apply]').forEach(function (b) {
      b.addEventListener('click', function () {
        var look = LOOK_MAP[b.dataset.lookApply];
        if (!look) return;
        // Palette cards apply the look's default face, Rivet Plate and a room-appropriate finish.
        setState({ look: look.id, face: look.face, frame: 'rivet', effect: look.theme === 'light' ? 'clean' : 'brushed' }, { toast: 'Lab set to ' + look.name + ' with ' + (FACE_MAP[look.face] ? FACE_MAP[look.face].name : 'its default face') + '.' });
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
    var shuffleBtn = $('[data-sf-shuffle]');
    if (shuffleBtn) shuffleBtn.addEventListener('click', function () {
      var setup = null;
      for (var tries = 0; tries < 12; tries++) {
        var cand = {
          face: FACES[Math.floor(Math.random() * FACES.length)].id,
          look: LOOKS[Math.floor(Math.random() * LOOKS.length)].id,
          frame: FRAMES[Math.floor(Math.random() * FRAMES.length)].id,
          effect: EFFECTS[Math.floor(Math.random() * EFFECTS.length)].id,
          size: SIZES[Math.floor(Math.random() * SIZES.length)]
        };
        if (!setup || cand.face !== state.face || cand.look !== state.look || cand.frame !== state.frame || cand.effect !== state.effect || cand.size !== state.size) { setup = cand; if (cand.look !== state.look) break; }
      }
      if (setup) {
        setState(setup, { toast: 'Shuffled: ' + FACE_MAP[setup.face].name + ' / ' + LOOK_MAP[setup.look].name + ' / ' + FRAME_MAP[setup.frame].name + '.' });
        scrollToStage();
      }
    });
    var cssBtn = $('[data-copy-css]');
    if (cssBtn) cssBtn.addEventListener('click', function () {
      var face = currentFace();
      copyText('font-family: ' + face.stack + ';', 'CSS font stack copied: ' + face.name + '.');
    });
    var promptBtn = $('[data-copy-prompt]');
    if (promptBtn) promptBtn.addEventListener('click', function () {
      copyText(PROMPT + state.text, 'Prompt line copied.');
    });
    var pngBtn = $('[data-download-png]');
    if (pngBtn) pngBtn.addEventListener('click', exportPng);
  }

  /* ---------- Copy style wiring ---------- */
  function bindCopyStyles() {
    if (copyInput) copyInput.addEventListener('input', updateCopyOutputs);
    $$('[data-copy-style]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var card = btn.closest('.sf-copy-card');
        var out = card ? $('.sf-copy-out', card) : null;
        if (!out) return;
        var style = STYLE_MAP[btn.dataset.copyStyle];
        copyText(out.textContent, (style ? style.name : 'Style') + ' copied.');
      });
    });
  }

  function init() {
    try { document.documentElement.classList.add('js'); } catch (e) {}
    var savedTheme = safeGet(KEY_THEME);
    applyTheme(savedTheme === 'light' ? 'light' : 'dark');
    render();
    renderPins();
    updateCopyOutputs();
    bindLab();
    bindCopyStyles();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
