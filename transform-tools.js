/* FancyFonty Transformer Wing: shared engine for Upside Down, Strikethrough and Glitch text tools. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.FancyTransform = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const MAX_CHARS = 200;
  const STORE_PREFIX = 'ff-transform-';

  /* ---------- Flip / upside-down data ---------- */

  const FLIP_MAP = {
    A: '∀', B: '𐐒', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'Ⅎ', G: '⅁', H: 'H', I: 'I', J: 'ſ', K: 'ʞ',
    L: '˥', M: 'W', N: 'N', O: 'O', P: 'Ԁ', Q: 'Ό', R: 'ᴚ', S: 'S', T: '⊥', U: '∩', V: 'Λ',
    W: 'M', X: 'X', Y: '⅄', Z: 'Z',
    a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ', i: 'ᴉ', j: 'ɾ', k: 'ʞ',
    l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ', s: 's', t: 'ʇ', u: 'n', v: 'ʌ',
    w: 'ʍ', x: 'x', y: 'ʎ', z: 'z',
    '0': '0', '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ', '6': '9', '7': 'ㄥ', '8': '8', '9': '6',
    '.': '˙', ',': "'", '?': '¿', '!': '¡', "'": ',', '"': '„',
    '(': ')', ')': '(', '[': ']', ']': '[', '{': '}', '}': '{', '<': '>', '>': '<', '&': '⅋', '_': '‾'
  };

  const FLIP_ENGINES = [
    { id: 'flip-line', name: 'Flip Line', desc: 'Reverses the letter order and swaps every letter for its upside-down partner — a true 180° turn.' },
    { id: 'flip-words', name: 'Flip Words', desc: 'Keeps each word in its original position and flips the letters inside every word.' },
    { id: 'flip-letters', name: 'Flip Letters', desc: 'Swaps letters for inverted lookalikes while leaving the original letter order untouched.' },
    { id: 'reverse', name: 'Reverse', desc: 'Reverses character order without swapping any glyphs — useful for mirror-style captions.' }
  ];

  const FLIP_FINISHES = [
    { id: 'plain', name: 'Plain', note: 'No frame or separator — just the converted characters.', best: 'Bios' },
    { id: 'airy', name: 'Airy', note: 'Thin spaces separate each character for a lighter line.', best: 'Captions' },
    { id: 'dotted', name: 'Dotted', note: 'Middle dots sit between characters like a specimen strip.', best: 'Titles' },
    { id: 'bullet', name: 'Bullet', note: 'Round bullets anchor the line at both ends.', best: 'Chat' },
    { id: 'bracket', name: 'Bracket', note: 'Corner brackets wrap the converted line.', best: 'Usernames' },
    { id: 'star', name: 'Star', note: 'Four-point stars frame the line.', best: 'Bios' },
    { id: 'arrow', name: 'Arrow', note: 'Arrows point inward from both sides.', best: 'Captions' },
    { id: 'wave', name: 'Wave', note: 'Tildes sit on both ends for a loose, hand-set feel.', best: 'Chat' },
    { id: 'boxed', name: 'Boxed', note: 'Lenticular brackets enclose the whole line.', best: 'Titles' }
  ];

  /* ---------- Strikethrough data ---------- */

  const CP = { LONG: 0x0336, SHORT: 0x0335, LSLASH: 0x0338, SSLASH: 0x0337, TILDE: 0x0334, ABOVE_TILDE: 0x0303 };

  const STRIKE_FAMILIES = [
    { id: 'solid', name: 'Solid Strokes', desc: 'Horizontal strokes and short dashes — on every character, per word, or broken across alternate letters.' },
    { id: 'slash', name: 'Slash Marks', desc: 'Forward diagonal overlays built from long and short solidus marks.' },
    { id: 'tilde', name: 'Tilde Marks', desc: 'Wavy overlays, including a crown variant that adds a tilde above each letter.' },
    { id: 'combined', name: 'Combined Marks', desc: 'Two or three overlays stacked into heavier proof-sheet marks.' },
    { id: 'markup', name: 'Markdown & HTML', desc: 'Syntax that an app renders as strikethrough when it supports Markdown or HTML.' }
  ];

  const STRIKE_TREATMENTS = [
    { id: 'solid-long', group: 'solid', name: 'Long Stroke', kind: 'overlay', marks: [CP.LONG], mode: 'all', best: 'Classic cross-out', note: 'One continuous stroke through every character, including spaces.' },
    { id: 'solid-long-words', group: 'solid', name: 'Word-by-word Long', kind: 'overlay', marks: [CP.LONG], mode: 'all', skipSpaces: true, best: 'Readable lists', note: 'Marks each word separately so gaps stay open between words.' },
    { id: 'solid-short', group: 'solid', name: 'Short Stroke', kind: 'overlay', marks: [CP.SHORT], mode: 'all', best: 'Receipts', note: 'Short dash overlay on every character for a dashed-line look.' },
    { id: 'solid-short-words', group: 'solid', name: 'Word-by-word Short', kind: 'overlay', marks: [CP.SHORT], mode: 'all', skipSpaces: true, best: 'Captions', note: 'Short dashes break at every word gap.' },
    { id: 'solid-mixed', group: 'solid', name: 'Mixed Stroke', kind: 'overlay', marks: [CP.LONG, CP.SHORT], mode: 'all', best: 'Emphasis', note: 'Long and short strokes stack into a dense, slightly uneven line.' },
    { id: 'solid-mixed-words', group: 'solid', name: 'Word-by-word Mixed', kind: 'overlay', marks: [CP.LONG, CP.SHORT], mode: 'all', skipSpaces: true, best: 'Notes', note: 'Mixed strokes applied per word with open spaces between.' },
    { id: 'solid-heavy-short', group: 'solid', name: 'Heavy Short', kind: 'overlay', marks: [CP.SHORT, CP.SHORT], mode: 'all', best: 'Bold prices', note: 'Two short strokes per character for a heavier dashed rule.' },
    { id: 'solid-broken-long', group: 'solid', name: 'Broken Long', kind: 'overlay', marks: [CP.LONG], mode: 'alternate', best: 'Drafts', note: 'Applies the long stroke to alternate letters, leaving deliberate breaks.' },
    { id: 'solid-broken-short', group: 'solid', name: 'Broken Short', kind: 'overlay', marks: [CP.SHORT], mode: 'alternate', best: 'Draft marks', note: 'Applies the short stroke to alternate letters for a dotted proof mark.' },

    { id: 'slash-long', group: 'slash', name: 'Long Slash', kind: 'overlay', marks: [CP.LSLASH], mode: 'all', best: 'Price drops', note: 'Long forward slash through every character.' },
    { id: 'slash-short', group: 'slash', name: 'Short Slash', kind: 'overlay', marks: [CP.SSLASH], mode: 'all', best: 'Quick notes', note: 'Short forward slash per character — lighter than the long slash.' },
    { id: 'slash-long-words', group: 'slash', name: 'Word-by-word Long Slash', kind: 'overlay', marks: [CP.LSLASH], mode: 'all', skipSpaces: true, best: 'Menus', note: 'Long slashes stop at each word gap.' },
    { id: 'slash-short-words', group: 'slash', name: 'Word-by-word Short Slash', kind: 'overlay', marks: [CP.SSLASH], mode: 'all', skipSpaces: true, best: 'Lists', note: 'Short slashes applied per word with clean gaps.' },
    { id: 'slash-double', group: 'slash', name: 'Double Slash', kind: 'overlay', marks: [CP.LSLASH, CP.SSLASH], mode: 'all', best: 'Sale tags', note: 'Long and short slashes stacked for a denser diagonal cut.' },
    { id: 'slash-double-words', group: 'slash', name: 'Word-by-word Double Slash', kind: 'overlay', marks: [CP.LSLASH, CP.SSLASH], mode: 'all', skipSpaces: true, best: 'Receipts', note: 'Double slashes applied per word with open spaces.' },
    { id: 'slash-broken-long', group: 'slash', name: 'Alternating Long Slash', kind: 'overlay', marks: [CP.LSLASH], mode: 'alternate', best: 'Draft lines', note: 'Long slash on alternate letters for a broken diagonal rhythm.' },

    { id: 'tilde-overlay', group: 'tilde', name: 'Tilde Overlay', kind: 'overlay', marks: [CP.TILDE], mode: 'all', best: 'Soft cross-out', note: 'Wavy tilde overlay on every character.' },
    { id: 'tilde-words', group: 'tilde', name: 'Word-by-word Tilde', kind: 'overlay', marks: [CP.TILDE], mode: 'all', skipSpaces: true, best: 'Captions', note: 'Tilde overlays stop at each word gap.' },
    { id: 'tilde-crown', group: 'tilde', name: 'Tilde Crown', kind: 'overlay', marks: [CP.ABOVE_TILDE, CP.TILDE], mode: 'all', best: 'Decorative notes', note: 'Adds a tilde above each letter as well as the wavy overlay through it.' },
    { id: 'tilde-broken', group: 'tilde', name: 'Alternating Tilde', kind: 'overlay', marks: [CP.TILDE], mode: 'alternate', best: 'Draft marks', note: 'Tilde overlay on alternate letters for a broken wave.' },

    { id: 'combo-line-slash', group: 'combined', name: 'Line + Slash', kind: 'overlay', marks: [CP.LONG, CP.LSLASH], mode: 'all', best: 'Sale tags', note: 'Horizontal long stroke plus a long forward slash.' },
    { id: 'combo-line-short-slash', group: 'combined', name: 'Line + Short Slash', kind: 'overlay', marks: [CP.LONG, CP.SSLASH], mode: 'all', best: 'Old prices', note: 'Horizontal long stroke plus a short forward slash.' },
    { id: 'combo-line-tilde', group: 'combined', name: 'Line + Tilde', kind: 'overlay', marks: [CP.LONG, CP.TILDE], mode: 'all', best: 'Cancelled notes', note: 'Horizontal long stroke with a wavy tilde overlay.' },
    { id: 'combo-slash-tilde', group: 'combined', name: 'Slash + Tilde', kind: 'overlay', marks: [CP.LSLASH, CP.TILDE], mode: 'all', best: 'Decorative sale', note: 'Long slash and tilde overlay stacked together.' },
    { id: 'combo-short-slash-tilde', group: 'combined', name: 'Short Slash + Tilde', kind: 'overlay', marks: [CP.SSLASH, CP.TILDE], mode: 'all', best: 'Journal notes', note: 'Short slash and tilde overlay stacked together.' },
    { id: 'combo-full-stack', group: 'combined', name: 'Full Proof Stack', kind: 'overlay', marks: [CP.LONG, CP.LSLASH, CP.TILDE], mode: 'all', best: 'Heavy editorial marks', note: 'Long stroke, long slash and tilde overlay in one dense mark.' },

    { id: 'markup-markdown', group: 'markup', name: 'Markdown', kind: 'markdown', best: 'GitHub & Discord', note: 'Wraps your text in double tildes: ~~text~~. Renders where Markdown strikethrough is supported.' },
    { id: 'markup-html-s', group: 'markup', name: 'HTML <s>', kind: 'html-s', best: 'Web pages', note: 'Wraps escaped text in <s>…</s>, the HTML element for text that is no longer accurate.' },
    { id: 'markup-html-del', group: 'markup', name: 'HTML <del>', kind: 'html-del', best: 'Docs & CMS', note: 'Wraps escaped text in <del>…</del>, the HTML element for deleted text.' },
    { id: 'markup-md-bold', group: 'markup', name: 'Bold Markdown Strike', kind: 'markdown-bold', best: 'Discord & GitHub', note: 'Nests bold inside strikethrough as ~~**text**~~ where the app parses both Markdown marks.' }
  ];

  /* ---------- Glitch data ---------- */

  const GLITCH_INTENSITIES = [
    { id: 'soft', name: 'Soft', marks: 1, best: 'Bios', note: 'One mark per character — a barely-there shimmer.' },
    { id: 'mild', name: 'Mild', marks: 2, best: 'Captions', note: 'Two marks per character — light static.' },
    { id: 'medium', name: 'Medium', marks: 4, best: 'Display names', note: 'Four marks per character — clearly glitched but still readable.' },
    { id: 'heavy', name: 'Heavy', marks: 6, best: 'Gaming tags', note: 'Six marks per character — strong decay.' },
    { id: 'chaos', name: 'Chaos', marks: 9, best: 'Short posts', note: 'Nine marks per character — dense controlled noise.' },
    { id: 'cursed', name: 'Cursed', marks: 12, best: 'Novelty lines', note: 'Twelve marks per character — the heaviest controlled setting.' }
  ];

  const GLITCH_DISTS = [
    { id: 'above', name: 'Above', note: 'Marks stack above the letters.' },
    { id: 'below', name: 'Below', note: 'Marks hang below the baseline.' },
    { id: 'both', name: 'Both', note: 'Marks alternate above and below.' },
    { id: 'scatter', name: 'Scatter', note: 'Mixes marks above, below and through the letters.' },
    { id: 'top', name: 'Top-heavy', note: 'Most marks stack above the letters.' },
    { id: 'bottom', name: 'Bottom-heavy', note: 'Most marks hang below the baseline.' }
  ];

  const GLITCH_ABOVE = [];
  for (let cp = 0x0300; cp <= 0x0315; cp++) GLITCH_ABOVE.push(cp);
  GLITCH_ABOVE.push(0x033D, 0x033E, 0x033F, 0x0342, 0x0343, 0x0344, 0x0346, 0x034A, 0x034B, 0x034C);

  const GLITCH_BELOW = [];
  for (let cp = 0x0316; cp <= 0x0333; cp++) GLITCH_BELOW.push(cp);
  GLITCH_BELOW.push(0x0339, 0x033A, 0x033B, 0x033C, 0x0347, 0x0348, 0x0349, 0x034D, 0x034E);

  const GLITCH_MIDDLE = [0x0334, 0x0335, 0x0336, 0x0337, 0x0338];

  /* ---------- Treatment registry ---------- */

  const TOOLS = {
    flip: {
      id: 'flip', sample: 'Hello world', examples: ['Hello world', 'Good morning', 'I love you', 'See you soon'],
      groups: FLIP_ENGINES, treatments: []
    },
    strike: {
      id: 'strike', sample: 'Sold out', examples: ['Sold out', 'Old price $29', 'Draft', 'Done'],
      groups: STRIKE_FAMILIES, treatments: []
    },
    glitch: {
      id: 'glitch', sample: 'hello world', examples: ['hello', 'good luck', 'game over', 'error 404'],
      groups: GLITCH_INTENSITIES, treatments: []
    }
  };

  let flipOrdinal = 0;
  FLIP_ENGINES.forEach(engine => {
    FLIP_FINISHES.forEach(finish => {
      flipOrdinal++;
      TOOLS.flip.treatments.push({
        id: `${engine.id}-${finish.id}`,
        group: engine.id,
        groupName: engine.name,
        name: finish.name,
        fullName: `${engine.name} · ${finish.name}`,
        best: finish.best,
        note: finish.note,
        ordinal: flipOrdinal,
        config: { engine: engine.id, finish: finish.id }
      });
    });
  });

  STRIKE_TREATMENTS.forEach((item, index) => {
    const family = STRIKE_FAMILIES.find(f => f.id === item.group);
    TOOLS.strike.treatments.push({
      id: item.id,
      group: item.group,
      groupName: family.name,
      name: item.name,
      fullName: item.name,
      best: item.best,
      note: item.note,
      ordinal: index + 1,
      config: item
    });
  });

  let glitchOrdinal = 0;
  GLITCH_INTENSITIES.forEach(intensity => {
    GLITCH_DISTS.forEach(dist => {
      glitchOrdinal++;
      TOOLS.glitch.treatments.push({
        id: `${intensity.id}-${dist.id}`,
        group: intensity.id,
        groupName: intensity.name,
        name: dist.name,
        fullName: `${intensity.name} · ${dist.name}`,
        best: intensity.best,
        note: dist.note,
        ordinal: glitchOrdinal,
        config: { intensity: intensity.id, dist: dist.id }
      });
    });
  });

  function getTreatment(toolId, treatmentId) {
    const tool = TOOLS[toolId];
    return tool ? tool.treatments.find(t => t.id === treatmentId) || null : null;
  }

  /* ---------- Transform functions ---------- */

  function escapeHtml(value) {
    return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function wrapFlip(text, finish) {
    if (finish === 'plain') return text;
    if (finish === 'airy') return text.split('\n').map(line => Array.from(line).join('\u2009')).join('\n');
    if (finish === 'dotted') return text.split('\n').map(line => Array.from(line).join('·')).join('\n');
    if (finish === 'bullet') return `• ${text} •`;
    if (finish === 'bracket') return `「${text}」`;
    if (finish === 'star') return `✧ ${text} ✧`;
    if (finish === 'arrow') return `→ ${text} ←`;
    if (finish === 'wave') return `~ ${text} ~`;
    if (finish === 'boxed') return `【${text}】`;
    return text;
  }

  function flipText(text, engine) {
    const mapChar = ch => (Object.prototype.hasOwnProperty.call(FLIP_MAP, ch) ? FLIP_MAP[ch] : ch);
    if (engine === 'reverse') return text.split('\n').map(line => Array.from(line).reverse().join('')).join('\n');
    if (engine === 'flip-line') return text.split('\n').map(line => Array.from(line).map(mapChar).reverse().join('')).join('\n');
    if (engine === 'flip-letters') return text.split('\n').map(line => Array.from(line).map(mapChar).join('')).join('\n');
    if (engine === 'flip-words') {
      return text.split('\n').map(line => line.split(/(\s+)/).map(part => {
        if (/^\s+$/.test(part) || part === '') return part;
        return Array.from(part).map(mapChar).reverse().join('');
      }).join('')).join('\n');
    }
    return text;
  }

  function transformFlip(text, config) {
    return wrapFlip(flipText(text, config.engine), config.finish);
  }

  function transformStrike(text, config) {
    if (config.kind === 'markdown') return `~~${text}~~`;
    if (config.kind === 'markdown-bold') return `~~**${text}**~~`;
    const safe = escapeHtml(text);
    if (config.kind === 'html-s') return `<s>${safe}</s>`;
    if (config.kind === 'html-del') return `<del>${safe}</del>`;
    const marks = config.marks.map(cp => String.fromCodePoint(cp)).join('');
    let out = '';
    let unit = 0;
    for (const ch of Array.from(text)) {
      if (ch === '\n' || ch === '\r') { out += ch; continue; }
      const isSpace = /\s/.test(ch);
      if (config.mode === 'alternate') {
        if (isSpace) { out += ch; continue; }
        out += ch + (unit % 2 === 0 ? marks : '');
        unit++;
        continue;
      }
      if (isSpace && config.skipSpaces) { out += ch; continue; }
      out += ch + marks;
      if (!isSpace) unit++;
    }
    return out;
  }

  function hash32(value) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < value.length; i++) {
      h ^= value.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function pickGlitchMark(dist, rnd, i, letterIndex) {
    let pick;
    if (dist === 'above') pick = 'above';
    else if (dist === 'below') pick = 'below';
    else if (dist === 'both') pick = ((i + letterIndex) % 2 === 0) ? 'above' : 'below';
    else if (dist === 'scatter') {
      const r = rnd();
      pick = r < 0.4 ? 'above' : r < 0.8 ? 'below' : 'middle';
    } else if (dist === 'top') pick = rnd() < 0.75 ? 'above' : 'below';
    else pick = rnd() < 0.25 ? 'above' : 'below';
    const pool = pick === 'above' ? GLITCH_ABOVE : pick === 'middle' ? GLITCH_MIDDLE : GLITCH_BELOW;
    return String.fromCodePoint(pool[Math.floor(rnd() * pool.length)]);
  }

  function transformGlitch(text, config, nonce) {
    const intensity = GLITCH_INTENSITIES.find(x => x.id === config.intensity);
    const dist = GLITCH_DISTS.find(x => x.id === config.dist);
    if (!intensity || !dist) return text;
    const rnd = mulberry32(hash32(`${text}|${intensity.id}|${dist.id}|${nonce || 0}`));
    let out = '';
    let letterIndex = 0;
    for (const ch of Array.from(text)) {
      if (/\s/.test(ch)) { out += ch; continue; }
      let marks = '';
      for (let i = 0; i < intensity.marks; i++) {
        marks += pickGlitchMark(dist.id, rnd, i, letterIndex);
      }
      out += ch + marks;
      letterIndex++;
    }
    return out;
  }

  function transform(toolId, treatmentId, text, nonce) {
    const treatment = getTreatment(toolId, treatmentId);
    if (!treatment) return '';
    const source = String(text == null ? '' : text);
    if (toolId === 'flip') return transformFlip(source, treatment.config);
    if (toolId === 'strike') return transformStrike(source, treatment.config);
    if (toolId === 'glitch') return transformGlitch(source, treatment.config, nonce || 0);
    return '';
  }

  /* ---------- Browser workbench ---------- */

  function initWorkbench() {
    if (typeof document === 'undefined') return;
    const root = document.querySelector('[data-tt-tool]');
    if (!root) return;
    const toolId = root.dataset.ttTool;
    const tool = TOOLS[toolId];
    if (!tool) return;

    const input = root.querySelector('[data-tt-input]');
    const countEl = root.querySelector('[data-tt-count]');
    const statusEl = root.querySelector('[data-tt-status]');
    const tabs = Array.from(root.querySelectorAll('[data-tt-tab]'));
    const panels = Array.from(root.querySelectorAll('[data-tt-panel]'));
    const cardEls = Array.from(root.querySelectorAll('[data-tt-card]'));
    const copyPinsBtn = root.querySelector('[data-tt-copy-pins]');
    const clearPinsBtn = root.querySelector('[data-tt-clear-pins]');
    const pinCountEl = root.querySelector('[data-tt-pin-count]');
    const pinListEl = root.querySelector('[data-tt-pin-list]');
    const pinEmptyEl = root.querySelector('[data-tt-pin-empty]');
    const resetBtn = root.querySelector('[data-tt-reset]');
    const rerollBtn = root.querySelector('[data-tt-reroll]');
    const surfaceSection = document.querySelector('[data-tt-surface]');
    const surfaceSelect = surfaceSection ? surfaceSection.querySelector('[data-tt-style-select]') : null;
    const surfaceBtns = surfaceSection ? Array.from(surfaceSection.querySelectorAll('[data-tt-surface-btn]')) : [];
    const surfacePanes = surfaceSection ? Array.from(surfaceSection.querySelectorAll('[data-tt-pane]')) : [];
    const surfaceTexts = surfaceSection ? Array.from(surfaceSection.querySelectorAll('[data-tt-surface-text]')) : [];
    if (!input) return;

    const groups = tool.groups.map(g => g.id);
    const treatments = tool.treatments;
    const treatmentMap = new Map(treatments.map(t => [t.id, t]));
    const results = new Map();
    const storeKeys = {
      pins: `${STORE_PREFIX}${toolId}-pins`,
      tab: `${STORE_PREFIX}${toolId}-tab`
    };
    let activeGroup = groups[0];
    let pinned = [];
    let selectedId = treatments[0] ? treatments[0].id : '';
    let nonce = 0;
    let activeCopyBtn = null;
    let activeCopyTimer = 0;

    function readStore(key, fallback) {
      try {
        const raw = window.localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (error) {
        return fallback;
      }
    }

    function writeStore(key, value) {
      try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (error) { /* storage disabled */ }
    }

    function announce(message) {
      if (!statusEl) return;
      statusEl.textContent = '';
      window.setTimeout(() => { statusEl.textContent = message; }, 20);
    }

    function clampInput(raw) {
      const chars = Array.from(String(raw));
      if (chars.length <= MAX_CHARS) return { value: chars.join(''), clamped: false };
      return { value: chars.slice(0, MAX_CHARS).join(''), clamped: true };
    }

    function currentText() {
      return input.value;
    }

    function hasText() {
      return currentText().trim().length > 0;
    }

    function updateCount() {
      if (countEl) countEl.textContent = `${Array.from(input.value).length} / ${MAX_CHARS} characters`;
    }

    function renderSurface() {
      if (!surfaceSection) return;
      const treatment = treatmentMap.get(selectedId) || treatments[0];
      const out = treatment && hasText() ? results.get(treatment.id) || '' : '';
      const placeholder = 'Type something to preview';
      surfaceTexts.forEach(el => {
        el.textContent = out || placeholder;
        el.classList.toggle('is-placeholder', !out);
      });
      if (surfaceSelect && treatment && surfaceSelect.value !== treatment.id) surfaceSelect.value = treatment.id;
    }

    function renderPins() {
      if (pinCountEl) pinCountEl.textContent = `${pinned.length} / 3`;
      if (pinEmptyEl) pinEmptyEl.hidden = pinned.length > 0;
      if (pinListEl) {
        pinListEl.textContent = '';
        pinned.forEach(id => {
          const treatment = treatmentMap.get(id);
          if (!treatment) return;
          const li = document.createElement('li');
          li.className = 'tt-pin-item';
          const name = document.createElement('span');
          name.className = 'tt-pin-name';
          name.textContent = treatment.fullName;
          const remove = document.createElement('button');
          remove.type = 'button';
          remove.className = 'tt-pin-remove';
          remove.dataset.ttUnpin = id;
          remove.setAttribute('aria-label', `Remove ${treatment.fullName} from shortlist`);
          remove.textContent = 'Remove';
          li.append(name, remove);
          pinListEl.append(li);
        });
      }
      const hasPins = pinned.length > 0;
      if (copyPinsBtn) copyPinsBtn.disabled = !hasPins || !hasText();
      if (clearPinsBtn) clearPinsBtn.disabled = !hasPins;
    }

    function render() {
      const text = currentText();
      const empty = !hasText();
      updateCount();
      treatments.forEach(treatment => {
        const out = empty ? '' : transform(toolId, treatment.id, text, nonce);
        results.set(treatment.id, out);
        const card = cardEls.find(c => c.dataset.ttCard === treatment.id);
        if (!card) return;
        const outEl = card.querySelector('[data-tt-output]');
        if (outEl) {
          outEl.textContent = empty ? 'Type text to preview' : out;
          outEl.classList.toggle('is-placeholder', empty);
        }
        const copyBtn = card.querySelector('[data-tt-copy]');
        const pinBtn = card.querySelector('[data-tt-pin]');
        if (copyBtn) {
          copyBtn.disabled = empty;
          if (activeCopyBtn !== copyBtn) {
            copyBtn.textContent = 'Copy';
            copyBtn.removeAttribute('data-copied');
            copyBtn.setAttribute('aria-label', `Copy ${treatment.fullName}`);
          }
        }
        if (pinBtn) {
          const isPinned = pinned.includes(treatment.id);
          pinBtn.disabled = empty;
          pinBtn.textContent = isPinned ? 'Pinned' : 'Pin';
          pinBtn.setAttribute('aria-pressed', String(isPinned));
          pinBtn.setAttribute('aria-label', isPinned ? `Remove ${treatment.fullName} from shortlist` : `Pin ${treatment.fullName} to shortlist`);
        }
      });
      renderPins();
      renderSurface();
    }

    function activateTab(groupId, focusTab) {
      if (!groups.includes(groupId)) return;
      activeGroup = groupId;
      tabs.forEach(tab => {
        const isActive = tab.dataset.ttTab === groupId;
        tab.setAttribute('aria-selected', String(isActive));
        tab.tabIndex = isActive ? 0 : -1;
        if (isActive && focusTab) tab.focus();
      });
      panels.forEach(panel => { panel.hidden = panel.dataset.ttPanel !== groupId; });
      writeStore(storeKeys.tab, groupId);
    }

    async function copyText(text) {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
          return true;
        }
      } catch (error) { /* fall through to textarea copy */ }
      try {
        const helper = document.createElement('textarea');
        helper.value = text;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.top = '0';
        helper.style.left = '-9999px';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.focus();
        helper.select();
        helper.setSelectionRange(0, helper.value.length);
        const ok = document.execCommand('copy');
        helper.remove();
        return ok;
      } catch (error) {
        return false;
      }
    }

    function clearCopyState(button) {
      if (!button) return;
      button.textContent = button.dataset.ttLabel || 'Copy';
      button.removeAttribute('data-copied');
      const treatment = treatmentMap.get(button.dataset.ttCopy);
      if (treatment) button.setAttribute('aria-label', `Copy ${treatment.fullName}`);
    }

    function markCopied(button, label) {
      if (activeCopyBtn && activeCopyBtn !== button) clearCopyState(activeCopyBtn);
      window.clearTimeout(activeCopyTimer);
      if (!button.dataset.ttLabel) button.dataset.ttLabel = button.textContent;
      activeCopyBtn = button;
      button.textContent = label;
      button.setAttribute('data-copied', '');
      activeCopyTimer = window.setTimeout(() => {
        clearCopyState(button);
        if (activeCopyBtn === button) activeCopyBtn = null;
      }, 1800);
    }

    function handleCopy(button) {
      const id = button.dataset.ttCopy;
      const treatment = treatmentMap.get(id);
      const text = results.get(id) || '';
      if (!treatment || !text) return;
      copyText(text).then(ok => {
        if (!ok) {
          announce('Copy did not work in this browser. Select the preview text and copy it manually.');
          return;
        }
        markCopied(button, 'Copied');
        button.setAttribute('aria-label', `Copied ${treatment.fullName}`);
        selectedId = id;
        renderSurface();
        announce(`Copied ${treatment.fullName} to clipboard.`);
      });
    }

    function handlePin(button) {
      const id = button.dataset.ttPin;
      const treatment = treatmentMap.get(id);
      if (!treatment || !hasText()) return;
      const index = pinned.indexOf(id);
      if (index >= 0) {
        pinned.splice(index, 1);
        writeStore(storeKeys.pins, pinned);
        render();
        announce(`Removed ${treatment.fullName} from shortlist.`);
        return;
      }
      if (pinned.length >= 3) {
        announce('Shortlist is full. Remove one of your three pinned styles first.');
        return;
      }
      pinned.push(id);
      selectedId = id;
      writeStore(storeKeys.pins, pinned);
      render();
      announce(`Pinned ${treatment.fullName}. ${pinned.length} of 3 slots used.`);
    }

    // Input handling
    input.addEventListener('input', () => {
      const clamped = clampInput(input.value);
      if (clamped.clamped) {
        input.value = clamped.value;
        announce('Text is limited to 200 characters.');
      }
      nonce = 0;
      render();
    });

    const exampleBtns = Array.from(root.querySelectorAll('[data-example]'));
    exampleBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        input.value = clampInput(btn.dataset.example || '').value;
        nonce = 0;
        render();
        announce(`Example loaded: ${input.value}`);
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        input.value = tool.sample;
        nonce = 0;
        render();
        announce('Sample text restored.');
      });
    }

    if (rerollBtn) {
      rerollBtn.addEventListener('click', () => {
        nonce = (nonce + 1) % 1000000;
        render();
        announce('New glitch variant generated.');
      });
    }

    // Tabs: click and arrow-key navigation
    tabs.forEach(tab => {
      tab.addEventListener('click', () => activateTab(tab.dataset.ttTab, false));
      tab.addEventListener('keydown', event => {
        const index = tabs.indexOf(tab);
        let next = -1;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        if (next < 0) return;
        event.preventDefault();
        activateTab(tabs[next].dataset.ttTab, true);
      });
    });

    // Delegated card actions
    root.addEventListener('click', event => {
      const copyBtn = event.target.closest('[data-tt-copy]');
      if (copyBtn && root.contains(copyBtn)) { handleCopy(copyBtn); return; }
      const pinBtn = event.target.closest('[data-tt-pin]');
      if (pinBtn && root.contains(pinBtn)) { handlePin(pinBtn); return; }
      const unpinBtn = event.target.closest('[data-tt-unpin]');
      if (unpinBtn && root.contains(unpinBtn)) {
        const id = unpinBtn.dataset.ttUnpin;
        const treatment = treatmentMap.get(id);
        pinned = pinned.filter(x => x !== id);
        writeStore(storeKeys.pins, pinned);
        render();
        if (treatment) announce(`Removed ${treatment.fullName} from shortlist.`);
        const cardPin = root.querySelector(`[data-tt-pin="${id}"]`);
        if (cardPin) cardPin.focus();
      }
    });

    if (copyPinsBtn) {
      copyPinsBtn.addEventListener('click', () => {
        const lines = pinned.map(id => results.get(id) || '').filter(Boolean);
        if (!lines.length) return;
        copyText(lines.join('\n')).then(ok => {
          if (!ok) {
            announce('Copy did not work in this browser. Copy each pinned style from its card instead.');
            return;
          }
          markCopied(copyPinsBtn, 'Copied shortlist');
          announce(`Copied ${lines.length} shortlisted ${lines.length === 1 ? 'style' : 'styles'} to clipboard.`);
        });
      });
    }

    if (clearPinsBtn) {
      clearPinsBtn.addEventListener('click', () => {
        if (!pinned.length) return;
        pinned = [];
        writeStore(storeKeys.pins, []);
        render();
        announce('Shortlist cleared.');
      });
    }

    // Surface preview controls
    if (surfaceSelect) {
      surfaceSelect.addEventListener('change', () => {
        if (treatmentMap.has(surfaceSelect.value)) {
          selectedId = surfaceSelect.value;
          renderSurface();
        }
      });
    }

    if (surfaceSection) {
      surfaceBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const surface = btn.dataset.ttSurfaceBtn;
          surfaceBtns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
          surfacePanes.forEach(pane => { pane.hidden = pane.dataset.ttPane !== surface; });
          surfaceSection.dataset.surface = surface;
        });
      });
    }

    // Restore saved state
    const savedPins = readStore(storeKeys.pins, []);
    if (Array.isArray(savedPins)) {
      pinned = savedPins.filter((id, index) => treatmentMap.has(id) && savedPins.indexOf(id) === index).slice(0, 3);
    }
    const savedTab = readStore(storeKeys.tab, '');
    if (groups.includes(savedTab)) activeGroup = savedTab;
    activateTab(activeGroup, false);
    render();
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initWorkbench);
    else initWorkbench();
  }

  return {
    MAX_CHARS,
    TOOLS,
    FLIP_MAP,
    FLIP_ENGINES,
    FLIP_FINISHES,
    STRIKE_FAMILIES,
    GLITCH_INTENSITIES,
    GLITCH_DISTS,
    getTreatment,
    transform
  };
});
