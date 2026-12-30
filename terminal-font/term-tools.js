/* Terminal Type Lab controller — page-scoped to /terminal-font/. No user text is ever sent anywhere. */
(function () {
  'use strict';
  var DATA = {"FACES":[{"id":"jetbrains","name":"JetBrains Mono","css":"\"JetBrains Mono\"","stack":"\"JetBrains Mono\", ui-monospace, SFMono-Regular, Consolas, \"Liberation Mono\", Menlo, monospace"},{"id":"cascadia","name":"Cascadia Code","css":"\"Cascadia Code\"","stack":"\"Cascadia Code\", \"Cascadia Mono\", ui-monospace, Consolas, \"Liberation Mono\", monospace"},{"id":"fira","name":"Fira Code","css":"\"Fira Code\"","stack":"\"Fira Code\", ui-monospace, SFMono-Regular, Consolas, \"Liberation Mono\", monospace"},{"id":"source","name":"Source Code Pro","css":"\"Source Code Pro\"","stack":"\"Source Code Pro\", ui-monospace, SFMono-Regular, Consolas, \"Liberation Mono\", monospace"},{"id":"plex","name":"IBM Plex Mono","css":"\"IBM Plex Mono\"","stack":"\"IBM Plex Mono\", ui-monospace, SFMono-Regular, Consolas, \"Liberation Mono\", monospace"},{"id":"inconsolata","name":"Inconsolata","css":"\"Inconsolata\"","stack":"Inconsolata, ui-monospace, SFMono-Regular, Consolas, \"Liberation Mono\", monospace"},{"id":"sharetech","name":"Share Tech Mono","css":"\"Share Tech Mono\"","stack":"\"Share Tech Mono\", ui-monospace, Consolas, \"Liberation Mono\", monospace"},{"id":"vt323","name":"VT323","css":"\"VT323\"","stack":"VT323, ui-monospace, Consolas, \"Liberation Mono\", monospace"},{"id":"terminus","name":"Terminus","css":"Terminus","stack":"Terminus, ui-monospace, Consolas, \"Liberation Mono\", monospace"},{"id":"bigblue","name":"BigBlue Terminal","css":"\"BigBlue Terminal\"","stack":"\"BigBlue Terminal\", ui-monospace, Consolas, \"Liberation Mono\", monospace"},{"id":"atkinson","name":"Atkinson Hyperlegible Mono","css":"\"Atkinson Hyperlegible Mono\"","stack":"\"Atkinson Hyperlegible Mono\", ui-monospace, SFMono-Regular, Consolas, \"Liberation Mono\", monospace"},{"id":"martian","name":"Martian Mono","css":"\"Martian Mono\"","stack":"\"Martian Mono\", ui-monospace, SFMono-Regular, Consolas, \"Liberation Mono\", monospace"}],"LOOKS":[{"id":"green-screen","name":"Green Screen","group":"phosphor","face":"jetbrains","theme":"dark","bg":"#050D08","panel":"#0A1A0F","bar":"#0E2A18","ink":"#DFFFE8","dim":"#93C7A3","accent":"#4DFF88","accent2":"#B6FF6B"},{"id":"amber-relay","name":"Amber Relay","group":"phosphor","face":"terminus","theme":"dark","bg":"#120B02","panel":"#1D1305","bar":"#2A1A06","ink":"#FFEBC2","dim":"#D8B574","accent":"#FFB627","accent2":"#FF8A5C"},{"id":"paper-white","name":"Paper White","group":"phosphor","face":"source","theme":"dark","bg":"#0B0E10","panel":"#141A1D","bar":"#1C2428","ink":"#F3F7F8","dim":"#A9B8BF","accent":"#E8F1F4","accent2":"#7FD8FF"},{"id":"cobalt-terminal","name":"Cobalt Terminal","group":"phosphor","face":"cascadia","theme":"dark","bg":"#050B1C","panel":"#0B1430","bar":"#101D42","ink":"#E4EDFF","dim":"#93A7D6","accent":"#6AA8FF","accent2":"#8CF0FF"},{"id":"red-alert","name":"Red Alert","group":"phosphor","face":"sharetech","theme":"dark","bg":"#120506","panel":"#1E0A0C","bar":"#2A0D10","ink":"#FFE3E1","dim":"#D99C99","accent":"#FF6B6B","accent2":"#FFB4A8"},{"id":"phosphor-ice","name":"Phosphor Ice","group":"phosphor","face":"martian","theme":"dark","bg":"#04100F","panel":"#081B1A","bar":"#0C2725","ink":"#E3FFFA","dim":"#8FC9C2","accent":"#5FF5E0","accent2":"#B4FFD9"},{"id":"midnight-sonar","name":"Midnight Sonar","group":"afterhours","face":"plex","theme":"dark","bg":"#061016","panel":"#0B1C27","bar":"#0E2836","ink":"#E6F6FF","dim":"#8FB3C4","accent":"#4AD9FF","accent2":"#9DFFEA"},{"id":"neon-ramen","name":"Neon Ramen","group":"afterhours","face":"fira","theme":"dark","bg":"#100612","panel":"#1D0B20","bar":"#2A0F2E","ink":"#FFE9F6","dim":"#D3A2C8","accent":"#FF5EC8","accent2":"#FFD166"},{"id":"ultraviolet","name":"Ultraviolet","group":"afterhours","face":"atkinson","theme":"dark","bg":"#0A0618","panel":"#140D2E","bar":"#1D1340","ink":"#EFEAFF","dim":"#B0A3DC","accent":"#B18CFF","accent2":"#66E0FF"},{"id":"ember-lounge","name":"Ember Lounge","group":"afterhours","face":"bigblue","theme":"dark","bg":"#0F0906","panel":"#1C110B","bar":"#291810","ink":"#FFEFE0","dim":"#D4AF97","accent":"#FF8A4C","accent2":"#FFD08A"},{"id":"moss-copper","name":"Moss & Copper","group":"afterhours","face":"inconsolata","theme":"dark","bg":"#08100B","panel":"#101C14","bar":"#16261B","ink":"#ECF5E6","dim":"#A8BFA4","accent":"#B7E36B","accent2":"#E0A46A"},{"id":"deep-sea-lab","name":"Deep Sea Lab","group":"afterhours","face":"jetbrains","theme":"dark","bg":"#041018","panel":"#081D2B","bar":"#0C2839","ink":"#E4F3FF","dim":"#94B5C9","accent":"#57C7FF","accent2":"#7CFFCB"},{"id":"vellum-proof","name":"Vellum Proof","group":"dayshift","face":"jetbrains","theme":"light","bg":"#F4F0E2","panel":"#FBF8EE","bar":"#E6E0CC","ink":"#18211B","dim":"#4C5B52","accent":"#0B6B3A","accent2":"#8A4B00"},{"id":"blueprint-desk","name":"Blueprint Desk","group":"dayshift","face":"plex","theme":"light","bg":"#EAF1F8","panel":"#F7FAFD","bar":"#D8E5F1","ink":"#10243A","dim":"#435C75","accent":"#0B559F","accent2":"#8A3B00"},{"id":"amber-memo","name":"Amber Memo","group":"dayshift","face":"source","theme":"light","bg":"#F8F0DD","panel":"#FFF9EB","bar":"#EEE1C5","ink":"#2A1D08","dim":"#65523A","accent":"#8A4A00","accent2":"#1F5E3A"},{"id":"lab-notebook","name":"Lab Notebook","group":"dayshift","face":"atkinson","theme":"light","bg":"#EEF2EA","panel":"#F9FBF5","bar":"#DFE7D9","ink":"#1B271E","dim":"#4F6053","accent":"#1F6B4A","accent2":"#6B3FA0"},{"id":"rose-carbon","name":"Rose Carbon","group":"dayshift","face":"fira","theme":"light","bg":"#F8EEF0","panel":"#FFF8F9","bar":"#EEDCE0","ink":"#2A161B","dim":"#66464E","accent":"#A3214A","accent2":"#125E6E"},{"id":"mint-report","name":"Mint Report","group":"dayshift","face":"terminus","theme":"light","bg":"#EBF5F1","panel":"#F8FCFA","bar":"#D9EAE3","ink":"#12261F","dim":"#456157","accent":"#0A6B5A","accent2":"#7A3E00"},{"id":"arcade-cabinet","name":"Arcade Cabinet","group":"arcade","face":"bigblue","theme":"dark","bg":"#0B0714","panel":"#171026","bar":"#221736","ink":"#FFF4DC","dim":"#C7B5DE","accent":"#FFD23F","accent2":"#FF6B84"},{"id":"crt-aqua","name":"CRT Aqua","group":"arcade","face":"vt323","theme":"dark","bg":"#031213","panel":"#071F21","bar":"#0B2A2C","ink":"#E1FFFA","dim":"#8BC7C3","accent":"#3FF5E0","accent2":"#FFE066"},{"id":"synth-dusk","name":"Synth Dusk","group":"arcade","face":"cascadia","theme":"dark","bg":"#15081A","panel":"#24102E","bar":"#31163E","ink":"#FFE9FF","dim":"#D0A7D8","accent":"#FF7AF2","accent2":"#5CE1FF"},{"id":"pcb-solder","name":"PCB Solder","group":"arcade","face":"inconsolata","theme":"dark","bg":"#07100A","panel":"#0E1B11","bar":"#142618","ink":"#E9F5E5","dim":"#9FB9A3","accent":"#D6FF5C","accent2":"#FFB000"},{"id":"vapor-mall","name":"Vapor Mall","group":"arcade","face":"martian","theme":"dark","bg":"#0C0A1C","panel":"#171433","bar":"#1F1B45","ink":"#F4EEFF","dim":"#B8B0DC","accent":"#7DF9FF","accent2":"#FF9BDB"},{"id":"arcade-amber-plus","name":"Arcade Amber Plus","group":"arcade","face":"terminus","theme":"dark","bg":"#120A03","panel":"#211307","bar":"#2D1A09","ink":"#FFF0D2","dim":"#D9B37C","accent":"#FFC24B","accent2":"#7CE0FF"},{"id":"field-recorder","name":"Field Recorder","group":"craft","face":"sharetech","theme":"dark","bg":"#0C0F0A","panel":"#171C12","bar":"#202718","ink":"#F1F5E3","dim":"#B6C0A0","accent":"#D7E36B","accent2":"#F0A85C"},{"id":"newspaper-ink","name":"Newspaper Ink","group":"craft","face":"source","theme":"light","bg":"#F1EEE6","panel":"#FAF8F2","bar":"#E4E0D5","ink":"#171717","dim":"#53504A","accent":"#1D4E89","accent2":"#9A3412"},{"id":"coffee-ring","name":"Coffee Ring","group":"craft","face":"plex","theme":"light","bg":"#F3E9DA","panel":"#FCF5EA","bar":"#E8D9C4","ink":"#2B1D12","dim":"#675241","accent":"#7A431D","accent2":"#245E57"},{"id":"olive-ledger","name":"Olive Ledger","group":"craft","face":"inconsolata","theme":"light","bg":"#EEF0E2","panel":"#F9FAF1","bar":"#E0E3D0","ink":"#1F2414","dim":"#565D43","accent":"#4A6415","accent2":"#8C3B20"},{"id":"slate-workshop","name":"Slate Workshop","group":"craft","face":"cascadia","theme":"dark","bg":"#12161A","panel":"#1C232A","bar":"#252E36","ink":"#EEF3F7","dim":"#A9B6C0","accent":"#F2B544","accent2":"#6FD3C7"},{"id":"clay-studio","name":"Clay Studio","group":"craft","face":"atkinson","theme":"light","bg":"#F5ECE6","panel":"#FDF7F2","bar":"#EADDD4","ink":"#2B1B15","dim":"#6B5348","accent":"#9C3B1E","accent2":"#28666E"},{"id":"teletype-cream","name":"Teletype Cream","group":"signal","face":"jetbrains","theme":"light","bg":"#F5F1E6","panel":"#FCFAF2","bar":"#E8E3D5","ink":"#1A1A1A","dim":"#54534E","accent":"#1A4F8A","accent2":"#8E3B12"},{"id":"fax-gray","name":"Fax Gray","group":"signal","face":"source","theme":"light","bg":"#E9EAE8","panel":"#F7F8F6","bar":"#DADCDA","ink":"#16191A","dim":"#4B5154","accent":"#0B5D6B","accent2":"#7A3A86"},{"id":"microfiche-blue","name":"Microfiche Blue","group":"signal","face":"martian","theme":"dark","bg":"#061321","panel":"#0B2036","bar":"#0F2A45","ink":"#E6F2FF","dim":"#98B5CE","accent":"#7CC7FF","accent2":"#FFD166"},{"id":"radar-sweep","name":"Radar Sweep","group":"signal","face":"terminus","theme":"dark","bg":"#04110B","panel":"#082016","bar":"#0B2A1C","ink":"#E4FFF0","dim":"#8FC2A6","accent":"#52FFA8","accent2":"#FFE066"},{"id":"printout-black","name":"Printout Black","group":"signal","face":"plex","theme":"dark","bg":"#0A0A0A","panel":"#141414","bar":"#1C1C1C","ink":"#F5F5F0","dim":"#B4B4AD","accent":"#FFFFFF","accent2":"#FFD166"},{"id":"terminal-zine","name":"Terminal Zine","group":"signal","face":"fira","theme":"dark","bg":"#13110A","panel":"#201D12","bar":"#2B2718","ink":"#FFF8DF","dim":"#CFC39F","accent":"#FFE24A","accent2":"#FF7A9C"}],"FRAMES":[{"id":"bare","name":"Bare","note":"Just the text on the chosen background."},{"id":"prompt","name":"Prompt Card","note":"Window dots and a quiet title strip."},{"id":"tabs","name":"Tabbed Deck","note":"One active tab, two standby tabs."},{"id":"bezel","name":"Bezel CRT","note":"Thick rounded bezel, inset screen and power LED."},{"id":"split","name":"Split Pane","note":"A narrow shortcut rail beside the main pane."},{"id":"printout","name":"Printout","note":"Tractor-feed paper edges for a hard-copy feel."}],"EFFECTS":[{"id":"clean","name":"Clean","note":"No overlay. Best for reading and screenshots."},{"id":"scan","name":"Soft scan","note":"Light scanlines and mild phosphor glow."},{"id":"crt","name":"Deep CRT","note":"Dense scanlines, vignette and stronger bloom."}],"COPY_STYLES":[{"id":"colon","group":"shell","name":"Colon Tag","prefix":"term: ","suffix":""},{"id":"device","group":"shell","name":"Device Path","prefix":"/dev/","suffix":"","case":"lower","spaces":"-"},{"id":"host","group":"shell","name":"Hostname","prefix":"","suffix":"@fancyfonty","case":"lower","spaces":"-"},{"id":"flag","group":"shell","name":"CLI Flag","prefix":"--","suffix":"","case":"lower","spaces":"-"},{"id":"kv","group":"shell","name":"Key=Value","prefix":"font=","suffix":"","case":"lower","spaces":"-"},{"id":"dotted","group":"shell","name":"Dotted ID","prefix":"app.","suffix":".v1","case":"lower","spaces":"-"},{"id":"status","group":"shell","name":"Status Line","prefix":"","suffix":" :: READY","case":"upper"},{"id":"stackpath","group":"shell","name":"Path Stack","prefix":"root/","suffix":"/home","case":"lower","spaces":"-"},{"id":"u-mono","group":"mono","name":"Phosphor Mono","map":"mono","prefix":"","suffix":""},{"id":"u-sansbold","group":"mono","name":"Sans Bold Relay","map":"sansBold","prefix":"","suffix":""},{"id":"u-double","group":"mono","name":"Double-Struck Blueprint","map":"double","prefix":"","suffix":""},{"id":"u-wide","group":"mono","name":"Fullwidth Console","map":"fullwidth","prefix":"","suffix":""},{"id":"u-circled","group":"mono","name":"Circled Badge","map":"circled","prefix":"","suffix":""},{"id":"u-squared","group":"mono","name":"Squared Caps Block","map":"squared","prefix":"","suffix":"","case":"upper"},{"id":"u-smallcaps","group":"mono","name":"Small Caps Caption","map":"smallcaps","prefix":"","suffix":""},{"id":"u-boldserif","group":"mono","name":"Bold Serif Print","map":"boldSerif","prefix":"","suffix":""},{"id":"f-rails","group":"frames","name":"Block Rails","prefix":"▌ ","suffix":" ▌"},{"id":"f-dither","group":"frames","name":"Dither Fade","prefix":"░▒▓ ","suffix":" ▓▒░"},{"id":"f-tape","group":"frames","name":"Tape Label","prefix":"⟦ ","suffix":" ⟧"},{"id":"f-lens","group":"frames","name":"Lens Bracket","prefix":"【","suffix":"】"},{"id":"f-corner","group":"frames","name":"Corner Quote","prefix":"「","suffix":"」"},{"id":"f-double","group":"frames","name":"Double Rule","prefix":"╔══ ","suffix":" ══╗"},{"id":"f-pulse","group":"frames","name":"Angle Pulse","prefix":"◄ ","suffix":" ►"},{"id":"f-hex","group":"frames","name":"Hex Beacon","prefix":"⬢ ","suffix":" ⬢"},{"id":"s-sys","group":"scene","name":"System Log","prefix":"[SYS] ","suffix":"","case":"upper"},{"id":"s-root","group":"scene","name":"Root Prompt","prefix":"root@","suffix":":~#","case":"lower","spaces":"-"},{"id":"s-lock","group":"scene","name":"Signal Lock","prefix":"◉ ","suffix":" ◉"},{"id":"s-exe","group":"scene","name":"Executable","prefix":"","suffix":".EXE","case":"upper","spaces":"-"},{"id":"s-access","group":"scene","name":"Access Line","prefix":"> ACCESS: ","suffix":" _"},{"id":"s-ssh","group":"scene","name":"Socket Link","prefix":"ssh://","suffix":".local","case":"lower","spaces":"-"},{"id":"s-live","group":"scene","name":"Telemetry","prefix":":: ","suffix":" :: LIVE","case":"upper"},{"id":"s-log","group":"scene","name":"Archive Tag","prefix":"","suffix":".log","case":"lower","spaces":"_"}]};
  var FACES = DATA.FACES, LOOKS = DATA.LOOKS, FRAMES = DATA.FRAMES, EFFECTS = DATA.EFFECTS, COPY_STYLES = DATA.COPY_STYLES;
  var KEY_STATE = 'ff-term-state', KEY_PINS = 'ff-term-pins', KEY_THEME = 'ff-term-theme';
  var MAX_TEXT = 200, MAX_PINS = 3, SIZES = [13, 16, 20];
  var DEFAULT_TEXT = 'Boot sequence: 0O 1lI| 5S 8B rn m — type here.';
  var DEFAULT_STATE = { text: DEFAULT_TEXT, face: 'jetbrains', look: 'green-screen', frame: 'prompt', effect: 'clean', size: 16 };
  var SAMPLES = [
    DEFAULT_TEXT,
    'fancyfonty@lab:~$ ssh lab --face jetbrains --size 16',
    '0O 1lI| 5S 8B rn m → 2Z ce uv ij gq',
    ' _  _____ ____  __  __ \n| ||_   _|  _ \\|  \\/  |\n| |  | | | |_) | |\\/| |\n|_|  |_| |____/|_|  |_|'
  ];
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
    var el = $('[data-tm-toast]');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('is-on'); }, 2800);
  }

  /* Theme */
  var themeBtn = $('[data-tm-theme]');
  function applyTheme(theme) {
    var light = theme === 'light';
    document.documentElement.dataset.theme = light ? 'light' : 'dark';
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(light));
      themeBtn.setAttribute('aria-label', light ? 'Switch to Phosphor Lab dark theme' : 'Switch to Vellum Proof light theme');
      var label = $('[data-tm-theme-label]', themeBtn);
      if (label) label.textContent = light ? 'Phosphor dark' : 'Vellum light';
    }
    var meta = document.getElementById('tm-theme-color');
    if (meta) meta.setAttribute('content', light ? '#F4F0E2' : '#060B08');
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      applyTheme(next);
      safeSet(KEY_THEME, JSON.stringify(next));
    });
  }

  /* Lab elements */
  var stage = $('#tm-stage'), screen = $('#tm-screen'), output = $('#tm-output');
  var stageMeta = $('#tm-stage-meta'), chromeTitle = $('#tm-chrome-title');
  var textArea = $('#tm-text'), countEl = $('#tm-count');
  var faceSel = $('#tm-face'), lookSel = $('#tm-look');
  var copyInput = $('#tm-copy-input'), pinGrid = $('#tm-pin-grid'), pinCount = $('#tm-pin-count');
  var transparentBox = $('#tm-transparent');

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
    stage.style.setProperty('--tm-sample-size', state.size + 'px');
    screen.style.fontFamily = face.css + ', ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", Menlo, monospace';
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
      empty.className = 'tm-pin-empty';
      empty.textContent = 'No pins yet. Set up the Lab above and choose "Pin current" — up to three setups sit side by side here so you can compare faces, sizes and palettes without losing your place.';
      pinGrid.appendChild(empty);
      return;
    }
    pins.forEach(function (pin, index) {
      var face = FACE_MAP[pin.face], look = LOOK_MAP[pin.look], frame = FRAME_MAP[pin.frame], effect = EFFECT_MAP[pin.effect];
      var card = document.createElement('article');
      card.className = 'tm-pin';
      card.dataset.look = look.id;
      card.dataset.effect = effect.id;

      var pinScreen = document.createElement('div');
      pinScreen.className = 'tm-pin-screen';
      pinScreen.style.setProperty('--tm-pin-size', pin.size + 'px');
      pinScreen.style.fontFamily = face.css + ', ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", Menlo, monospace';
      var text = document.createElement('p');
      text.className = 'tm-pin-text';
      text.textContent = pin.text || '(empty text)';
      pinScreen.appendChild(text);

      var body = document.createElement('div');
      body.className = 'tm-pin-body';
      var title = document.createElement('p');
      title.className = 'tm-pin-title';
      title.textContent = face.name + ' · ' + pin.size + 'px';
      var sub = document.createElement('p');
      sub.className = 'tm-pin-sub';
      sub.textContent = look.name + ' · ' + frame.name + ' · ' + effect.name;
      var actions = document.createElement('div');
      actions.className = 'tm-pin-actions';
      var loadBtn = document.createElement('button');
      loadBtn.type = 'button';
      loadBtn.className = 'tm-pin-btn';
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
      removeBtn.className = 'tm-pin-btn';
      removeBtn.textContent = 'Remove';
      removeBtn.setAttribute('aria-label', 'Remove pin ' + (index + 1));
      removeBtn.addEventListener('click', function () {
        pins.splice(index, 1);
        savePins();
        renderPins();
        toast('Pin removed. Compare tray: ' + pins.length + ' / ' + MAX_PINS + '.');
        // Cards were rebuilt: keep keyboard focus in the tray instead of dropping it to <body>.
        var btns = pinGrid ? pinGrid.querySelectorAll('.tm-pin-btn') : [];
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
    switch (map) {
      case 'mono': return isUpper ? String.fromCodePoint(0x1D670 + c - 65) : isLower ? String.fromCodePoint(0x1D68A + c - 97) : isDigit ? String.fromCodePoint(0x1D7F6 + c - 48) : ch;
      case 'sansBold': return isUpper ? String.fromCodePoint(0x1D5D4 + c - 65) : isLower ? String.fromCodePoint(0x1D5EE + c - 97) : isDigit ? String.fromCodePoint(0x1D7EC + c - 48) : ch;
      case 'double': return isUpper ? String.fromCodePoint(DOUBLE_EXCEPTIONS[ch] || (0x1D538 + c - 65)) : isLower ? String.fromCodePoint(0x1D552 + c - 97) : isDigit ? String.fromCodePoint(0x1D7D8 + c - 48) : ch;
      case 'fullwidth': return c >= 33 && c <= 126 ? String.fromCodePoint(c + 0xFEE0) : c === 32 ? '\u3000' : ch;
      case 'circled': return isUpper ? String.fromCodePoint(0x24B6 + c - 65) : isLower ? String.fromCodePoint(0x24D0 + c - 97) : c === 48 ? '\u24EA' : isDigit ? String.fromCodePoint(0x2460 + c - 49) : ch;
      case 'squared': return isUpper ? String.fromCodePoint(0x1F130 + c - 65) : isLower ? String.fromCodePoint(0x1F130 + c - 97) : ch;
      case 'smallcaps': { var l = ch.toLowerCase(); return SMALL_CAPS[l] || ch; }
      case 'boldSerif': return isUpper ? String.fromCodePoint(0x1D400 + c - 65) : isLower ? String.fromCodePoint(0x1D41A + c - 97) : isDigit ? String.fromCodePoint(0x1D7CE + c - 48) : ch;
      default: return ch;
    }
  }
  function transformCopy(style, raw) {
    var t = String(raw || '').replace(/\s+/g, ' ').trim();
    if (!t) t = 'terminal';
    if (style.case === 'upper') t = t.toUpperCase();
    if (style.case === 'lower') t = t.toLowerCase();
    if (style.spaces) t = t.split(' ').join(style.spaces);
    if (style.map) t = Array.from(t).map(function (ch) { return mapChar(style.map, ch); }).join('');
    return (style.prefix || '') + t + (style.suffix || '');
  }
  function updateCopyOutputs() {
    var raw = copyInput ? copyInput.value : '';
    $$('.tm-copy-card').forEach(function (card) {
      var style = STYLE_MAP[card.dataset.styleId];
      var out = $('.tm-copy-out', card);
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

  /* ---------- PNG export (2x, look background or transparent) ---------- */
  var exporting = false;
  function wrapLine(ctx, line, maxWidth) {
    var out = [], current = '';
    Array.from(line).forEach(function (ch) {
      if (ctx.measureText(current + ch).width > maxWidth && current) { out.push(current); current = ch; }
      else current += ch;
    });
    out.push(current);
    return out;
  }
  function exportPng() {
    if (exporting) return;
    var face = currentFace(), look = currentLook();
    var btn = $('[data-download-png]');
    var text = state.text.replace(/\s+$/, '') || DEFAULT_TEXT;
    var transparent = !!(transparentBox && transparentBox.checked);
    var scale = 2, px = state.size * scale, pad = 38, footerH = 38;
    var footerPx = Math.max(14, Math.round(px * 0.44));
    var fontSpec = '400 ' + px + 'px ' + face.css + ', ui-monospace, monospace';
    var footerFace = '400 ' + footerPx + 'px "JetBrains Mono", ui-monospace, monospace';
    var prompt = 'fancyfonty@lab:~$ ';
    exporting = true;
    if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); }

    function draw() {
      var canvas = document.createElement('canvas');
      var ctx = canvas.getContext('2d');
      if (!ctx) { exporting = false; if (btn) { btn.disabled = false; btn.removeAttribute('aria-busy'); } toast('Canvas is not available in this browser.'); return; }
      // Lay out every row first so the canvas height always fits the prompt row, all text rows and the footer.
      ctx.font = fontSpec;
      var advance = ctx.measureText('M').width || px * 0.6;
      var maxTextW = Math.round(advance * 48);
      var contentW = Math.max(maxTextW, Math.round(advance * 22));
      var promptW = ctx.measureText(prompt).width;
      var promptRoom = Math.max(advance * 6, contentW - promptW);
      var lines = [];
      text.split('\n').forEach(function (line) { lines = lines.concat(wrapLine(ctx, line, maxTextW)); });
      if (lines.length > 13) lines = lines.slice(0, 13);
      var rows = [];
      var first = lines[0] || '';
      if (first && ctx.measureText(first).width <= promptRoom) {
        rows.push([{ t: prompt, color: look.accent, x: 0 }, { t: first, color: look.ink, x: promptW }]);
      } else {
        rows.push([{ t: prompt, color: look.accent, x: 0 }]);
        if (first) rows.push([{ t: first, color: look.ink, x: 0 }]);
      }
      for (var i = 1; i < lines.length; i++) rows.push([{ t: lines[i], color: look.ink, x: 0 }]);
      var lineH = Math.round(px * 1.55);
      var w = Math.ceil(pad * 2 + contentW), h = Math.ceil(pad + rows.length * lineH + footerH + pad * 0.55);
      canvas.width = w; canvas.height = h;
      ctx = canvas.getContext('2d');
      ctx.textBaseline = 'top';
      if (!transparent) {
        ctx.fillStyle = look.bg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = look.panel;
        ctx.fillRect(0, 0, w, Math.round(pad * 0.55));
      }
      ctx.font = fontSpec;
      rows.forEach(function (row, index) {
        var rowY = pad + index * lineH;
        row.forEach(function (seg) { ctx.fillStyle = seg.color; ctx.fillText(seg.t, pad + seg.x, rowY); });
      });
      // Footer sits on its own row under the text so it can never overlap the last line.
      ctx.font = footerFace;
      var footY = h - pad * 0.55 - footerPx - 4;
      ctx.globalAlpha = transparent ? 0.72 : 1;
      ctx.fillStyle = look.dim;
      ctx.fillText('fancyfonty.com/terminal-font/', pad, footY);
      if (!transparent) {
        var tag = face.name + ' / ' + look.name;
        var tw = ctx.measureText(tag).width;
        ctx.fillText(tag, w - pad - tw, footY);
      }
      ctx.globalAlpha = 1;
      var name = 'terminal-font-' + look.id + '-' + face.id + '.png';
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
        toast('PNG saved at 2x: ' + w + ' x ' + h + ' px' + (transparent ? ' (transparent background).' : '.'));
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
        document.fonts.load('400 ' + px + 'px ' + face.css).catch(function () {}),
        document.fonts.load('400 ' + footerPx + 'px "JetBrains Mono"').catch(function () {})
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
        setState({ look: look.id, face: look.face, frame: 'prompt', effect: look.theme === 'light' ? 'clean' : 'scan' }, { toast: 'Lab set to ' + look.name + ' with ' + (FACE_MAP[look.face] ? FACE_MAP[look.face].name : 'its default face') + '.' });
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
    var shuffleBtn = $('[data-tm-shuffle]');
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
      copyText('fancyfonty@lab:~$ ' + state.text, 'Prompt line copied.');
    });
    var pngBtn = $('[data-download-png]');
    if (pngBtn) pngBtn.addEventListener('click', exportPng);
  }

  /* ---------- Copy style wiring ---------- */
  function bindCopyStyles() {
    if (copyInput) copyInput.addEventListener('input', updateCopyOutputs);
    $$('[data-copy-style]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var card = btn.closest('.tm-copy-card');
        var out = card ? $('.tm-copy-out', card) : null;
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
