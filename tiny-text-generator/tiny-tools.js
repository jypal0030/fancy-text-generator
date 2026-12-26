/* FancyFonty Tiny Text Generator - Pocket Mint lab engine and page-scoped workbench.
   Converts text with 32 styles: the 22 original tiny styles (outputs unchanged) plus 10 Tiny Lab originals. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.TinyLab = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const MAX_CHARS = 500;
  const MAX_PINS = 5;
  const DEFAULT_TEXT = 'Hello';
  const STORE_PREFIX = 'ff-tiny-';

  /* ---------- Legacy 22-style tables (same mapping as text-tools.js) ---------- */

  const RANGES = {
    bubble: [0x24B6, 0x24D0, '⓪①②③④⑤⑥⑦⑧⑨'],
    filled: [0x1F150, 0x1F150, '⓿❶❷❸❹❺❻❼❽❾'],
    square: [0x1F130, 0x1F130],
    script: [0x1D49C, 0x1D4B6],
    boldScript: [0x1D4D0, 0x1D4EA, '𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗'],
    boldSans: [0x1D5D4, 0x1D5EE, '𝟬𝟭𝟮𝟯𝟰𝟱𝟲𝟳𝟴𝟵'],
    boldSerif: [0x1D400, 0x1D41A, '𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗'],
    boldItalic: [0x1D468, 0x1D482, '𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗'],
    fraktur: [0x1D504, 0x1D51E],
    boldFraktur: [0x1D56C, 0x1D586, '𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗'],
    italic: [0x1D608, 0x1D622],
    doubleStruck: [0x1D538, 0x1D552, '𝟘𝟙𝟚𝟛𝟜𝟝𝟞𝟟𝟠𝟡'],
    mono: [0x1D670, 0x1D68A, '𝟶𝟷𝟸𝟹𝟺𝟻𝟼𝟽𝟾𝟿'],
    wide: [0xFF21, 0xFF41, '０１２３４５６７８９']
  };

  const SCRIPT_EXCEPTIONS = {
    B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ',
    e: 'ℯ', g: 'ℊ', o: 'ℴ'
  };
  const FRAKTUR_EXCEPTIONS = { C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ' };
  const DOUBLE_STRUCK_EXCEPTIONS = { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' };

  const TABLES = {
    tiny: {
      a: 'ᵃ', b: 'ᵇ', c: 'ᶜ', d: 'ᵈ', e: 'ᵉ', f: 'ᶠ', g: 'ᵍ', h: 'ʰ', i: 'ⁱ',
      j: 'ʲ', k: 'ᵏ', l: 'ˡ', m: 'ᵐ', n: 'ⁿ', o: 'ᵒ', p: 'ᵖ', r: 'ʳ',
      s: 'ˢ', t: 'ᵗ', u: 'ᵘ', v: 'ᵛ', w: 'ʷ', x: 'ˣ', y: 'ʸ', z: 'ᶻ',
      0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹',
      '+': '⁺', '-': '⁻', '=': '⁼', '(': '⁽', ')': '⁾'
    },
    sub: {
      a: 'ₐ', e: 'ₑ', h: 'ₕ', i: 'ᵢ', j: 'ⱼ', k: 'ₖ', l: 'ₗ', m: 'ₘ', n: 'ₙ',
      o: 'ₒ', p: 'ₚ', r: 'ᵣ', s: 'ₛ', t: 'ₜ', u: 'ᵤ', v: 'ᵥ', x: 'ₓ',
      0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉'
    },
    smallcaps: {
      A: 'ᴀ', B: 'ʙ', C: 'ᴄ', D: 'ᴅ', E: 'ᴇ', F: 'ꜰ', G: 'ɢ', H: 'ʜ', I: 'ɪ',
      J: 'ᴊ', K: 'ᴋ', L: 'ʟ', M: 'ᴍ', N: 'ɴ', O: 'ᴏ', P: 'ᴘ', Q: 'ǫ', R: 'ʀ',
      S: 'ꜱ', T: 'ᴛ', U: 'ᴜ', V: 'ᴠ', W: 'ᴡ', X: 'x', Y: 'ʏ', Z: 'ᴢ',
      a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ꜰ', g: 'ɢ', h: 'ʜ', i: 'ɪ',
      j: 'ᴊ', k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ', o: 'ᴏ', p: 'ᴘ', q: 'ǫ', r: 'ʀ',
      s: 'ꜱ', t: 'ᴛ', u: 'ᴜ', v: 'ᴠ', w: 'ᴡ', x: 'x', y: 'ʏ', z: 'ᴢ'
    }
  };

  /* ---------- Tiny Lab originals: base style + frame ---------- */

  const LAB = {
    'lab-crown': { base: 'smallcaps', left: '♛ ', right: ' ♛' },
    'lab-star': { base: 'superAll', left: '✩ ', right: ' ✩' },
    'lab-heart': { base: 'subAll', left: '♡ ', right: ' ♡' },
    'lab-flower': { base: 'spacedSmallCaps', left: '✿ ', right: ' ✿' },
    'lab-arrow': { base: 'smallcaps', left: '→ ', right: ' ←' },
    'lab-wave': { base: 'dottedSmallCaps', left: '~ ', right: ' ~' },
    'lab-dot': { base: 'smallcaps', left: '• ', right: ' •' },
    'lab-spark': { base: 'superAll', left: '✦ ', right: ' ✦' },
    'lab-leaf': { base: 'smallcaps', left: '❧ ', right: ' ☙' },
    'lab-moon': { base: 'smallcaps', left: '☾ ', right: ' ☽' }
  };

  function rangeConvert(text, style) {
    const [upper, lower, digits] = RANGES[style];
    return text.replace(/[A-Za-z0-9]/g, letter => {
      if (style === 'script' && Object.hasOwn(SCRIPT_EXCEPTIONS, letter)) return SCRIPT_EXCEPTIONS[letter];
      if (style === 'fraktur' && Object.hasOwn(FRAKTUR_EXCEPTIONS, letter)) return FRAKTUR_EXCEPTIONS[letter];
      if (style === 'doubleStruck' && Object.hasOwn(DOUBLE_STRUCK_EXCEPTIONS, letter)) return DOUBLE_STRUCK_EXCEPTIONS[letter];
      const code = letter.charCodeAt(0);
      if (code >= 97) return String.fromCodePoint(lower + code - 97);
      if (code >= 65) return String.fromCodePoint(upper + code - 65);
      return digits ? [...digits][code - 48] : letter;
    });
  }

  function convert(text, style) {
    if (Object.hasOwn(LAB, style)) return LAB[style].left + convert(text, LAB[style].base) + LAB[style].right;
    if (Object.hasOwn(TABLES, style)) {
      return Array.from(text).map(ch => TABLES[style][ch] ?? ch).join('');
    }
    if (style === 'superAll' || style === 'subAll') {
      const table = style === 'superAll' ? TABLES.tiny : TABLES.sub;
      return Array.from(text).map(ch => {
        const lower = ch >= 'A' && ch <= 'Z' ? ch.toLowerCase() : ch;
        return table[lower] ?? lower;
      }).join('');
    }
    if (style === 'spacedSmallCaps') {
      return text.split(/\r?\n/).map(line => line.trim().split(/\s+/).filter(Boolean).map(word => Array.from(word, ch => TABLES.smallcaps[ch] ?? ch).join(' ')).join('   ')).join('\n');
    }
    if (style === 'dottedSmallCaps') {
      return text.split(/(\s+)/).map(part => /^\s+$/.test(part) ? part : Array.from(part, ch => TABLES.smallcaps[ch] ?? ch).join('·')).join('');
    }
    if (style === 'bracketedSmallCaps') return `「${convert(text, 'smallcaps')}」`;
    return rangeConvert(text, style);
  }

  function clamp(value) {
    return Array.from(String(value == null ? '' : value)).slice(0, MAX_CHARS).join('');
  }

  function transform(id, text) {
    const input = String(text == null ? '' : text);
    if (!Object.hasOwn(BY_ID, id)) return input;
    if (!input.trim()) return '';
    return convert(input, id);
  }

  /* ---------- Style catalogue ---------- */

  const STYLES = [
    { id: 'smallcaps', name: 'Small caps', group: 'small', best: 'Bios & names', cov: 'A–Z', covLabel: 'A–Z · both cases',
      note: 'Small capital letters that sit on the normal line. The most readable tiny style and the safest pick for longer phrases.' },
    { id: 'tiny', name: 'Superscript', group: 'small', best: 'Raised labels', cov: 'a–z · 0–9', covLabel: 'a–z + digits · q plain',
      note: 'Lowercase letters, digits and a few operators rise above the line. Capitals stay full size, and q has no superscript form.' },
    { id: 'sub', name: 'Subscript', group: 'small', best: 'Formulas & tags', cov: 'partial', covLabel: 'partial a–z + digits',
      note: 'Lowercase letters and digits drop below the line. Letters without a subscript glyph, including b, c, d, f, g, q, w, y and z, stay plain.' },
    { id: 'superAll', name: 'Raised (any case)', group: 'small', best: 'Names with capitals', cov: 'any case', covLabel: 'any case → raised',
      note: 'Converts capitals to tiny raised lowercase letters wherever Unicode has a glyph, so names typed with capitals shrink too.' },
    { id: 'subAll', name: 'Lowered (any case)', group: 'small', best: 'Lowered names', cov: 'any case', covLabel: 'any case → lowered',
      note: 'Shrinks capitals into subscript lowercase forms; letters without a subscript form stay as plain lowercase.' },
    { id: 'spacedSmallCaps', name: 'Spaced small caps', group: 'small', best: 'Airy labels', cov: 'A–Z', covLabel: 'A–Z · both cases',
      note: 'Small caps opened with a space between every letter. Words stay separated by wider gaps, so the line reads as a label.' },
    { id: 'dottedSmallCaps', name: 'Dotted small caps', group: 'small', best: 'Specimen strips', cov: 'A–Z', covLabel: 'A–Z · both cases',
      note: 'Small caps joined by middle dots. Spaces stay as typed, so each word becomes its own dotted strip.' },
    { id: 'bracketedSmallCaps', name: 'Bracketed small caps', group: 'small', best: 'Framed titles', cov: 'A–Z', covLabel: 'A–Z · both cases',
      note: 'Small caps wrapped in corner brackets for callouts, short titles and list labels.' },

    { id: 'boldSans', name: 'Bold sans', group: 'fancy', best: 'Strong captions', cov: 'A–Z a–z 0–9', covLabel: 'A–Z · a–z · 0–9',
      note: 'Heavy sans-serif letters and digits for comments, headings and captions that need to stand out.' },
    { id: 'boldSerif', name: 'Bold serif', group: 'fancy', best: 'Bookish emphasis', cov: 'A–Z a–z 0–9', covLabel: 'A–Z · a–z · 0–9',
      note: 'Classic bold serif letters and digits for quotes, titles and a more editorial look.' },
    { id: 'italic', name: 'Italic', group: 'fancy', best: 'Light emphasis', cov: 'A–Z a–z', covLabel: 'A–Z · a–z · digits plain',
      note: 'Slanted sans-serif letters without extra weight. Digits stay plain because Unicode has no sans italic digits.' },
    { id: 'boldItalic', name: 'Bold italic', group: 'fancy', best: 'Punchy quotes', cov: 'A–Z a–z 0–9', covLabel: 'A–Z · a–z · 0–9',
      note: 'Bold slanted serif letters and digits for short labels, quotes and emphasis.' },
    { id: 'script', name: 'Cursive', group: 'fancy', best: 'Signatures & soft bios', cov: 'A–Z a–z', covLabel: 'A–Z · a–z · digits plain',
      note: 'Flowing regular-weight script. Some letters come from Letterlike Symbols, which is why a few glyphs look slightly taller.' },
    { id: 'boldScript', name: 'Bold cursive', group: 'fancy', best: 'Display names', cov: 'A–Z a–z 0–9', covLabel: 'A–Z · a–z · 0–9',
      note: 'Thick connected brush script for names, signatures and short display lines.' },
    { id: 'fraktur', name: 'Gothic', group: 'fancy', best: 'Old English titles', cov: 'A–Z a–z', covLabel: 'A–Z · a–z · digits plain',
      note: 'Regular blackletter with a few Letterlike Symbols exceptions. Best for a word or two.' },

    { id: 'boldFraktur', name: 'Bold gothic', group: 'shapes', best: 'Heavy blackletter', cov: 'A–Z a–z 0–9', covLabel: 'A–Z · a–z · 0–9',
      note: 'Bold blackletter letters and digits for usernames, merch and short titles.' },
    { id: 'doubleStruck', name: 'Outline', group: 'shapes', best: 'Badges & math', cov: 'A–Z a–z 0–9', covLabel: 'A–Z · a–z · 0–9',
      note: 'Hollow-looking double-struck letters and digits, with the classic ℂ ℍ ℕ ℙ ℚ ℝ ℤ exceptions.' },
    { id: 'mono', name: 'Typewriter', group: 'shapes', best: 'Code & retro', cov: 'A–Z a–z 0–9', covLabel: 'A–Z · a–z · 0–9',
      note: 'Monospace typewriter letters and digits for code-style captions and retro labels.' },
    { id: 'bubble', name: 'Bubble', group: 'shapes', best: 'Friendly bios', cov: 'A–Z a–z 0–9', covLabel: 'A–Z · a–z · 0–9',
      note: 'White circled letters; digits become matching circled numbers. Rounded and easy to read at small sizes.' },
    { id: 'filled', name: 'Dark bubble', group: 'shapes', best: 'High-contrast captions', cov: 'A–Z a–z 0–9', covLabel: 'A–Z · a–z · 0–9',
      note: 'Dark circled letters and numbers. They sit in a supplementary Unicode block, so a few older devices draw them as colour emoji.',
      risk: 'Uses emoji-style dark circles; some devices may draw them as colour emoji.' },
    { id: 'square', name: 'Squared', group: 'shapes', best: 'Gaming names', cov: 'A–Z a–z', covLabel: 'A–Z · a–z · digits plain',
      note: 'Squared capital-style letters for both cases. Digits and punctuation stay plain.' },
    { id: 'wide', name: 'Wide', group: 'shapes', best: 'Spaced-out aesthetic', cov: 'A–Z a–z 0–9', covLabel: 'A–Z · a–z · 0–9',
      note: 'Fullwidth letters and digits that occupy square cells, for a wide, airy display line.' },

    { id: 'lab-crown', name: 'Tiny Crown', group: 'lab', lab: true, best: 'Bios & winners', cov: 'A–Z + frame', covLabel: 'A–Z · both cases + crown frame',
      note: 'Small caps seated between two crowns (♛). A regal frame for names, winners and “top pick” lines.' },
    { id: 'lab-star', name: 'Tiny Star', group: 'lab', lab: true, best: 'Captions & tags', cov: 'any case + frame', covLabel: 'any case → raised + star frame',
      note: 'Raised lowercase letters under a pair of outlined stars (✩). Capitals shrink too, so mixed-case names stay even.' },
    { id: 'lab-heart', name: 'Tiny Heart', group: 'lab', lab: true, best: 'Soft bios', cov: 'any case + frame', covLabel: 'any case → lowered + heart frame',
      note: 'Lowered letters between two heart outlines (♡). A gentle pick for birthdays, couple posts and soft bios.' },
    { id: 'lab-flower', name: 'Tiny Flower', group: 'lab', lab: true, best: 'Spring captions', cov: 'A–Z + frame', covLabel: 'A–Z · spaced + flower frame',
      note: 'Spaced small caps with a flower at each end (✿). Each letter is separated, so the line reads as a label.' },
    { id: 'lab-arrow', name: 'Tiny Arrow', group: 'lab', lab: true, best: 'Pointing labels', cov: 'A–Z + frame', covLabel: 'A–Z · both cases + arrow frame',
      note: 'Small caps between inward-pointing arrows (→ ←). Handy for “swipe”, “tap here” and list markers.' },
    { id: 'lab-wave', name: 'Tiny Wave', group: 'lab', lab: true, best: 'Dotted titles', cov: 'A–Z + frame', covLabel: 'A–Z · dotted + wave frame',
      note: 'Dotted small caps held between two tildes (~). The middle dots give it a stitched, specimen-strip feel.' },
    { id: 'lab-dot', name: 'Tiny Dot', group: 'lab', lab: true, best: 'Minimal labels', cov: 'A–Z + frame', covLabel: 'A–Z · both cases + bullet frame',
      note: 'Small caps flanked by round bullets (•). The quietest of the Tiny Lab frames, and the easiest to read.' },
    { id: 'lab-spark', name: 'Tiny Spark', group: 'lab', lab: true, best: 'Celebration posts', cov: 'any case + frame', covLabel: 'any case → raised + spark frame',
      note: 'Raised letters between two four-point sparks (✦). Bright enough for milestones and party captions.' },
    { id: 'lab-leaf', name: 'Tiny Leaf', group: 'lab', lab: true, best: 'Cottage & nature bios', cov: 'A–Z + frame', covLabel: 'A–Z · both cases + leaf frame',
      note: 'Small caps framed by a leaf pair (❧ ☙). An asymmetric botanical frame for cottagecore bios and plant notes.' },
    { id: 'lab-moon', name: 'Tiny Moon', group: 'lab', lab: true, best: 'Night captions', cov: 'A–Z + frame', covLabel: 'A–Z · both cases + moon frame',
      note: 'Small caps between a waxing and waning crescent (☾ ☽). A soft frame for evening posts and calm bios.' }
  ];

  const GROUPS = [
    { id: 'small', name: 'Tiny & Small', blurb: 'The classic tiny styles: small caps, superscript, subscript, raised and lowered text, plus spaced, dotted and bracketed small caps. Eight looks that shrink or lift your text without changing the alphabet.' },
    { id: 'fancy', name: 'Fancy & Bold', blurb: 'Seven full-size display alphabets: bold sans, bold serif, italic, bold italic, cursive, bold cursive and Gothic blackletter. Weight and script for names, headings and quotes.' },
    { id: 'shapes', name: 'Boxes & Shapes', blurb: 'Seven decorative alphabets that wrap each letter in a shape or a heavier weight: bold gothic, outline, typewriter, bubble, dark bubble, squared and wide fullwidth.' },
    { id: 'lab', name: 'Tiny Lab Originals', blurb: 'Ten FancyFonty recipes that pair a tiny base with a frame: crowns, stars, hearts, flowers, arrows, waves, dots, sparks, leaves and moons. Built from public Unicode characters, not a font file.' }
  ];

  const BY_ID = {};
  STYLES.forEach(style => { BY_ID[style.id] = style; });

  /* ---------- Workbench ---------- */

  function readStore(key, fallback) {
    try {
      const raw = window.localStorage.getItem(STORE_PREFIX + key);
      return raw === null ? fallback : raw;
    } catch (error) {
      return fallback;
    }
  }

  function writeStore(key, value) {
    try { window.localStorage.setItem(STORE_PREFIX + key, value); } catch (error) { /* storage can be blocked; keep state in memory */ }
  }

  function initWorkbench() {
    const root = document.documentElement;
    const $ = (sel, scope) => (scope || document).querySelector(sel);
    const $$ = (sel, scope) => Array.from((scope || document).querySelectorAll(sel));
    const state = {
      input: DEFAULT_TEXT,
      group: readStore('group', 'small'),
      pins: []
    };
    if (!GROUPS.some(group => group.id === state.group)) state.group = 'small';
    try {
      const savedPins = JSON.parse(readStore('kit', '[]'));
      if (Array.isArray(savedPins)) state.pins = savedPins.filter((id, index, arr) => Object.hasOwn(BY_ID, id) && arr.indexOf(id) === index).slice(0, MAX_PINS);
    } catch (error) { state.pins = []; }

    const inputs = $$('[data-tl-input]');
    const counts = $$('[data-tl-count]');
    const statusEl = $('[data-tl-status]');
    const heroOuts = $$('[data-tl-hero]');
    const heroCopyBtns = $$('[data-tl-hero-copy]');
    const tabs = $$('[data-tl-tab]');
    const panels = $$('[data-tl-panel]');
    const cards = $$('[data-tl-card]').map(card => ({
      el: card,
      id: card.dataset.tlCard,
      out: $('[data-tl-output]', card),
      copy: $('[data-tl-copy]', card),
      pin: $('[data-tl-pin]', card)
    }));
    const pinCount = $('[data-tl-pin-count]');
    const pinEmpty = $('[data-tl-pin-empty]');
    const pinList = $('[data-tl-pin-list]');
    const copyPinsBtn = $('[data-tl-copy-pins]');
    const clearPinsBtn = $('[data-tl-clear-pins]');
    const themeBtn = $('[data-tl-theme]');
    const themeLabel = $('[data-tl-theme-label]');
    const themeIcon = $('[data-tl-theme-icon]');
    const luckyOut = $('[data-tl-lucky-out]');
    const luckyCopy = $('[data-tl-lucky-copy]');
    const luckyName = $('[data-tl-lucky-name]');
    let luckyId = '';
    let statusTimer = 0;

    function announce(message) {
      if (!statusEl) return;
      statusEl.textContent = message;
      statusEl.classList.add('is-on');
      window.clearTimeout(statusTimer);
      statusTimer = window.setTimeout(() => statusEl.classList.remove('is-on'), 2600);
    }

    function copyText(text, onDone) {
      const value = String(text == null ? '' : text);
      if (!value) return;
      const done = () => { if (typeof onDone === 'function') onDone(); };
      const fallback = () => {
        const area = document.createElement('textarea');
        try {
          area.value = value;
          area.setAttribute('readonly', 'readonly');
          area.style.position = 'fixed';
          area.style.left = '-9999px';
          area.style.top = '0';
          document.body.appendChild(area);
          area.select();
          if (document.execCommand('copy')) done();
          else announce('Could not copy automatically. Select the text and copy it manually.');
        } catch (error) {
          announce('Could not copy automatically. Select the text and copy it manually.');
        } finally {
          if (area.parentNode) area.parentNode.removeChild(area);
        }
      };
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(value).then(done, fallback);
      } else {
        fallback();
      }
    }

    function flashButton(button, label) {
      if (!button) return;
      const original = button.dataset.tlLabel || button.textContent;
      button.dataset.tlLabel = original;
      button.textContent = label;
      button.classList.add('is-done');
      window.clearTimeout(button._tlTimer);
      button._tlTimer = window.setTimeout(() => { button.textContent = original; button.classList.remove('is-done'); }, 1400);
    }

    function renderInputs() {
      const value = clamp(state.input);
      inputs.forEach(input => { if (input.value !== value) input.value = value; });
      const length = Array.from(value).length;
      counts.forEach(el => { el.textContent = length + ' / ' + MAX_CHARS + ' characters'; });
    }

    function renderHero() {
      heroOuts.forEach(el => {
        const id = el.dataset.tlHero;
        const out = transform(id, state.input);
        el.textContent = out || '—';
      });
      heroCopyBtns.forEach(btn => {
        const id = btn.dataset.tlHeroCopy;
        const out = transform(id, state.input);
        btn.dataset.tlValue = out;
        btn.disabled = !out;
        btn.setAttribute('aria-label', 'Copy ' + (BY_ID[id] ? BY_ID[id].name : 'tiny text') + ' result');
      });
    }

    function renderCards() {
      cards.forEach(card => {
        if (!BY_ID[card.id]) return;
        const out = transform(card.id, state.input);
        card.out.textContent = out || '—';
        card.copy.dataset.tlValue = out;
        card.copy.disabled = !out;
      });
    }

    function renderLucky() {
      if (!luckyOut) return;
      const style = luckyId ? BY_ID[luckyId] : null;
      if (!style) {
        luckyOut.textContent = 'Press Lucky Mix to draw a style.';
        if (luckyName) luckyName.textContent = 'No pick yet';
        if (luckyCopy) { luckyCopy.disabled = true; luckyCopy.dataset.tlValue = ''; }
        return;
      }
      const out = transform(style.id, state.input);
      luckyOut.textContent = out || '—';
      if (luckyName) luckyName.textContent = style.name;
      if (luckyCopy) { luckyCopy.disabled = !out; luckyCopy.dataset.tlValue = out; }
    }

    function renderPinUI() {
      if (pinCount) pinCount.textContent = state.pins.length + ' / ' + MAX_PINS;
      if (pinEmpty) pinEmpty.hidden = state.pins.length > 0;
      if (pinList) {
        pinList.hidden = state.pins.length === 0;
        pinList.innerHTML = '';
        state.pins.forEach(id => {
          const style = BY_ID[id];
          if (!style) return;
          const li = document.createElement('li');
          li.className = 'tl-pin';
          const name = document.createElement('span');
          name.className = 'tl-pin-name';
          name.textContent = style.name;
          const out = document.createElement('span');
          out.className = 'tl-pin-out';
          out.textContent = transform(id, state.input);
          const remove = document.createElement('button');
          remove.type = 'button';
          remove.className = 'tl-pin-remove';
          remove.dataset.tlUnpin = id;
          remove.setAttribute('aria-label', 'Remove ' + style.name + ' from Pocket Kit');
          remove.textContent = '×';
          li.append(name, out, remove);
          pinList.appendChild(li);
        });
      }
      if (copyPinsBtn) copyPinsBtn.disabled = state.pins.length === 0 || !state.input.trim();
      if (clearPinsBtn) clearPinsBtn.disabled = state.pins.length === 0;
      cards.forEach(card => {
        if (!card.pin) return;
        const pinned = state.pins.includes(card.id);
        card.pin.setAttribute('aria-pressed', pinned ? 'true' : 'false');
        card.pin.textContent = pinned ? 'Pinned' : 'Pin';
        card.pin.setAttribute('aria-label', (pinned ? 'Remove ' : 'Pin ') + (BY_ID[card.id] ? BY_ID[card.id].name : 'style') + (pinned ? ' from Pocket Kit' : ' to Pocket Kit'));
      });
    }

    function togglePin(id) {
      if (!BY_ID[id]) return;
      const index = state.pins.indexOf(id);
      if (index >= 0) {
        state.pins.splice(index, 1);
        announce(BY_ID[id].name + ' removed from Pocket Kit.');
      } else if (state.pins.length >= MAX_PINS) {
        announce('Pocket Kit holds five styles. Remove one before pinning ' + BY_ID[id].name + '.');
        return;
      } else {
        state.pins.push(id);
        announce(BY_ID[id].name + ' pinned. Your pinned looks are ready in Pocket Kit.');
      }
      writeStore('kit', JSON.stringify(state.pins));
      renderPinUI();
    }

    function activateTab(groupId, focus) {
      if (!GROUPS.some(group => group.id === groupId)) return;
      state.group = groupId;
      writeStore('group', groupId);
      tabs.forEach(tab => {
        const selected = tab.dataset.tlTab === groupId;
        tab.setAttribute('aria-selected', selected ? 'true' : 'false');
        tab.tabIndex = selected ? 0 : -1;
        if (selected && focus) tab.focus();
      });
      panels.forEach(panel => { panel.hidden = panel.dataset.tlPanel !== groupId; });
    }

    function renderAll() {
      renderInputs();
      renderHero();
      renderCards();
      renderLucky();
      renderPinUI();
    }

    function setInput(value) {
      state.input = clamp(value);
      writeStore('last', state.input);
      renderInputs();
      renderHero();
      renderCards();
      renderLucky();
      renderPinUI();
    }

    inputs.forEach(input => {
      input.addEventListener('input', () => setInput(input.value));
    });
    $$('[data-tl-example]').forEach(button => {
      button.addEventListener('click', () => { setInput(button.dataset.tlExample); announce('Example loaded: ' + button.dataset.tlExample); });
    });
    $$('[data-tl-reset]').forEach(button => {
      button.addEventListener('click', () => { setInput(DEFAULT_TEXT); announce('Reset to Hello.'); });
    });

    document.addEventListener('click', event => {
      const copyBtn = event.target.closest('[data-tl-copy], [data-tl-hero-copy], [data-tl-copy-pins], [data-tl-lucky-copy]');
      if (copyBtn) {
        const kind = copyBtn.hasAttribute('data-tl-copy-pins') ? 'pins'
          : copyBtn.hasAttribute('data-tl-hero-copy') ? 'hero'
          : copyBtn.hasAttribute('data-tl-lucky-copy') ? 'lucky'
          : 'card';
        if (kind === 'pins') {
          const lines = state.pins.map(id => BY_ID[id].name + ': ' + transform(id, state.input));
          if (!lines.length) return;
          copyText(lines.join('\n'), () => {
            flashButton(copyBtn, 'Copied');
            announce('Copied ' + lines.length + ' pinned styles as labelled lines.');
          });
          return;
        }
        const value = copyBtn.dataset.tlValue || '';
        if (!value) return;
        copyText(value, () => {
          flashButton(copyBtn, 'Copied');
          const id = kind === 'hero' ? copyBtn.dataset.tlHeroCopy : kind === 'card' ? copyBtn.dataset.tlCopy : luckyId;
          const name = BY_ID[id] ? BY_ID[id].name : '';
          announce((name ? name + ' copied. ' : 'Copied. ') + 'Paste it into a bio, caption or message.');
        });
        return;
      }
      const pinBtn = event.target.closest('[data-tl-pin]');
      if (pinBtn) {
        const card = pinBtn.closest('[data-tl-card]');
        if (card) togglePin(card.dataset.tlCard);
        return;
      }
      const unpinBtn = event.target.closest('[data-tl-unpin]');
      if (unpinBtn) {
        togglePin(unpinBtn.dataset.tlUnpin);
        return;
      }
      const clearBtn = event.target.closest('[data-tl-clear-pins]');
      if (clearBtn) {
        state.pins = [];
        writeStore('kit', '[]');
        renderPinUI();
        announce('Pocket Kit cleared.');
      }
    });

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activateTab(tab.dataset.tlTab, false));
      tab.addEventListener('keydown', event => {
        let next = -1;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        if (next >= 0) {
          event.preventDefault();
          activateTab(tabs[next].dataset.tlTab, true);
        }
      });
    });

    const luckyBtn = $('[data-tl-lucky]');
    if (luckyBtn) {
      luckyBtn.addEventListener('click', () => {
        const pool = STYLES.filter(style => style.id !== luckyId);
        const pick = pool[Math.floor(Math.random() * pool.length)] || STYLES[0];
        luckyId = pick.id;
        activateTab(pick.group, false);
        cards.forEach(card => card.el.classList.toggle('is-lucky', card.id === pick.id));
        renderLucky();
        announce('Lucky Mix picked ' + pick.name + '.');
      });
    }

    function applyTheme(theme, persist) {
      const next = theme === 'dark' ? 'dark' : 'light';
      if (next === 'dark') root.dataset.theme = 'dark';
      else delete root.dataset.theme;
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta) themeMeta.content = next === 'dark' ? '#0C1714' : '#EAF7F1';
      if (themeLabel) themeLabel.textContent = next === 'dark' ? 'Pocket Mint' : 'Midnight Mint';
      if (themeIcon) themeIcon.textContent = next === 'dark' ? '☀' : '☾';
      if (themeBtn) {
        themeBtn.setAttribute('aria-pressed', next === 'dark' ? 'true' : 'false');
        themeBtn.setAttribute('aria-label', next === 'dark' ? 'Switch to Pocket Mint light theme' : 'Switch to Midnight Mint dark theme');
      }
      if (persist) writeStore('theme', next);
    }
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const current = root.dataset.theme === 'dark' ? 'dark' : 'light';
        applyTheme(current === 'dark' ? 'light' : 'dark', true);
      });
    }
    applyTheme(readStore('theme', '') === 'dark' ? 'dark' : 'light', false);

    const spotlight = $('[data-tl-spotlight]');
    if (spotlight && typeof window.matchMedia === 'function') {
      const finePointer = window.matchMedia('(pointer: fine)');
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
      let pointerX = 0;
      let pointerY = 0;
      let frame = 0;
      const paint = () => {
        frame = 0;
        spotlight.style.setProperty('--tl-mx', pointerX + 'px');
        spotlight.style.setProperty('--tl-my', pointerY + 'px');
        spotlight.classList.add('is-live');
      };
      window.addEventListener('pointermove', event => {
        if (event.pointerType && event.pointerType !== 'mouse') return;
        if (!finePointer.matches || reducedMotion.matches) return;
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (!frame) frame = window.requestAnimationFrame(paint);
      }, { passive: true });
      const stop = () => spotlight.classList.remove('is-live');
      if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) stop(); });
      if (finePointer.addEventListener) finePointer.addEventListener('change', () => { if (!finePointer.matches) stop(); });
    }

    // Restore the last typed text if it fits the limit; otherwise keep the Hello sample.
    const last = readStore('last', '');
    if (last && Array.from(last).length <= MAX_CHARS) state.input = last;
    else state.input = DEFAULT_TEXT;

    renderInputs();
    activateTab(state.group, false);
    renderAll();
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initWorkbench);
    else initWorkbench();
  }

  return {
    MAX_CHARS,
    MAX_PINS,
    DEFAULT_TEXT,
    GROUPS,
    STYLES,
    BY_ID,
    LAB,
    TABLES,
    RANGES,
    transform,
    convert,
    initWorkbench
  };
});
