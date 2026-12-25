/* FancyFonty Digit Foundry: 48 copy-and-paste number styles, the Digit Mixer and the page workbench. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.NumberLab = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const MAX_CHARS = 200;
  const MAX_PINS = 5;
  const STORE_PREFIX = 'ff-number-';
  const DEFAULT_TEXT = '2026';

  /* ---------- Digit maps ---------- */

  const cp = n => String.fromCodePoint(n);
  const digitsFrom = start => {
    const map = {};
    for (let i = 0; i < 10; i++) map[String(i)] = cp(start + i);
    return map;
  };
  const digitsFromString = str => {
    const chars = Array.from(str);
    const map = {};
    chars.forEach((ch, i) => { if (i < 10) map[String(i)] = ch; });
    return map;
  };

  const MAPS = {
    boldSerif: digitsFrom(0x1D7CE),
    doubleStruck: digitsFrom(0x1D7D8),
    sans: digitsFrom(0x1D7E2),
    sansBold: digitsFrom(0x1D7EC),
    mono: digitsFrom(0x1D7F6),
    fullwidth: digitsFrom(0xFF10),
    superscript: digitsFromString('⁰¹²³⁴⁵⁶⁷⁸⁹'),
    subscript: digitsFromString('₀₁₂₃₄₅₆₇₈₉'),
    circled: (() => { const m = digitsFrom(0x2460); m['0'] = '\u24EA'; for (let i = 1; i <= 9; i++) m[String(i)] = cp(0x2460 + i - 1); return m; })(),
    blackCircled: (() => { const m = {}; m['0'] = '\u24FF'; for (let i = 1; i <= 9; i++) m[String(i)] = cp(0x2776 + i - 1); return m; })(),
    keycap: (() => { const m = {}; for (let i = 0; i < 10; i++) m[String(i)] = String(i) + '\uFE0F\u20E3'; return m; })(),
    arabicIndic: digitsFrom(0x0660),
    persian: digitsFrom(0x06F0),
    devanagari: digitsFrom(0x0966),
    bengali: digitsFrom(0x09E6),
    gurmukhi: digitsFrom(0x0A66),
    gujarati: digitsFrom(0x0AE6),
    odia: digitsFrom(0x0B66),
    tamil: digitsFrom(0x0BE6),
    telugu: digitsFrom(0x0C66),
    kannada: digitsFrom(0x0CE6),
    malayalam: digitsFrom(0x0D66),
    thai: digitsFrom(0x0E50),
    lao: digitsFrom(0x0ED0),
    tibetan: digitsFrom(0x0F20),
    myanmar: digitsFrom(0x1040),
    khmer: digitsFrom(0x17E0),
    mongolian: digitsFrom(0x1810)
  };

  const SINGLE_10 = {
    parenthesized: '⑴⑵⑶⑷⑸⑹⑺⑻⑼⑽',
    digitFullStop: '⒈⒉⒊⒋⒌⒍⒎⒏⒐⒑',
    doubleCircled: '⓵⓶⓷⓸⓹⓺⓻⓼⓽⓾',
    dingbatCircled: '➀➁➂➃➄➅➆➇➈➉',
    dingbatBlack: '➊➋➌➍➎➏➐➑➒➓'
  };

  const ROMAN_12 = {
    upper: 'ⅠⅡⅢⅣⅤⅥⅦⅧⅨⅩⅪⅫ',
    lower: 'ⅰⅱⅲⅳⅴⅵⅶⅷⅸⅹⅺⅻ'
  };

  /* ---------- Style metadata ---------- */

  const BASIC_META = [
    ['bold-serif', 'Bold Serif', 'boldSerif', 'Heavy serif digits that sit well in titles, jerseys and prices.', 'Titles & jerseys'],
    ['double-struck', 'Double-Struck', 'doubleStruck', 'Outline-style blackboard digits with an academic, maths-paper look.', 'Maths & headers'],
    ['clean-sans', 'Clean Sans', 'sans', 'Light, tidy sans-serif digits for clean bios and captions.', 'Bios & captions'],
    ['heavy-sans', 'Heavy Sans', 'sansBold', 'Thick sans-serif digits with the most visual punch in this group.', 'Bold labels'],
    ['monospace', 'Monospace', 'mono', 'Fixed-width digits for codes, serials and terminal-style captions.', 'Codes & serials'],
    ['fullwidth', 'Fullwidth', 'fullwidth', 'Wide CJK-style digits that give a retro digital-display feel.', 'Retro displays'],
    ['superscript', 'Superscript', 'superscript', 'Small raised digits for footnotes, dates and quick accents.', 'Dates & notes'],
    ['subscript', 'Subscript', 'subscript', 'Small lowered digits for formulas, notes and playful captions.', 'Formulas & notes']
  ];

  const BADGE_META = [
    ['circled', 'Circled', 'circled', 'Every digit inside a clean circle: ⓪ to ⑨, all ten covered.', 'Lists & dates'],
    ['black-circled', 'Black Circled', 'blackCircled', 'Bold white digits on solid dark circles: ⓿ to ❾.', 'Scores & picks'],
    ['keycap', 'Keycap', 'keycap', 'Emoji-style keycaps 0️⃣ to 9️⃣; appearance follows the device emoji font.', 'Chat & reactions'],
    ['parenthesized', 'Parenthesized', null, 'Digits 1–10 inside parentheses: ⑴ to ⑽. Zero has no glyph, so it stays plain.', 'Numbered lists'],
    ['digit-full-stop', 'Digit Full Stop', null, 'Digits 1–10 followed by a full stop: ⒈ to ⒑. No zero in this Unicode set.', 'Step markers'],
    ['double-circled', 'Double Circled', null, 'Digits 1–10 inside a double ring: ⓵ to ⓾. Zero stays plain.', 'Rankings'],
    ['dingbat-circled', 'Dingbat Circled', null, 'Open-ring dingbat digits ➀ to ➉ for 1–10; zero is not included.', 'List bullets'],
    ['dingbat-black', 'Dingbat Black Circled', null, 'Solid dingbat digits ➊ to ➓ for 1–10; zero is not included.', 'Checklists']
  ];

  const WORLD1_META = [
    ['arabic-indic', 'Arabic-Indic', 'arabicIndic', 'Everyday Arabic-script digits ٠ to ٩, with all ten digits covered.', 'Arabic text'],
    ['persian', 'Persian / Urdu', 'persian', 'Eastern Arabic digits ۰ to ۹ used for Persian, Urdu and related scripts.', 'Persian & Urdu'],
    ['devanagari', 'Devanagari', 'devanagari', 'Hindi and Marathi digits ० to ९, full zero-to-nine coverage.', 'Hindi & Marathi'],
    ['bengali', 'Bengali', 'bengali', 'Bengali and Assamese digits ০ to ৯, all ten covered.', 'Bengali & Assamese'],
    ['gurmukhi', 'Gurmukhi', 'gurmukhi', 'Punjabi digits ੦ to ੯, all ten covered.', 'Punjabi'],
    ['gujarati', 'Gujarati', 'gujarati', 'Gujarati digits ૦ to ૯, all ten covered.', 'Gujarati'],
    ['odia', 'Odia', 'odia', 'Odia digits ୦ to ୯, all ten covered.', 'Odia'],
    ['tamil', 'Tamil', 'tamil', 'Tamil digits ௦ to ௯, all ten covered.', 'Tamil']
  ];

  const WORLD2_META = [
    ['telugu', 'Telugu', 'telugu', 'Telugu digits ౦ to ౯, all ten covered.', 'Telugu'],
    ['kannada', 'Kannada', 'kannada', 'Kannada digits ೦ to ೯, all ten covered.', 'Kannada'],
    ['malayalam', 'Malayalam', 'malayalam', 'Malayalam digits ൦ to ൯, all ten covered.', 'Malayalam'],
    ['thai', 'Thai', 'thai', 'Thai digits ๐ to ๙, all ten covered.', 'Thai'],
    ['lao', 'Lao', 'lao', 'Lao digits ໐ to ໙, all ten covered.', 'Lao'],
    ['tibetan', 'Tibetan', 'tibetan', 'Tibetan digits ༠ to ༩, all ten covered; check your device font.', 'Tibetan'],
    ['myanmar', 'Myanmar', 'myanmar', 'Myanmar digits ၀ to ၉, all ten covered.', 'Burmese'],
    ['khmer', 'Khmer', 'khmer', 'Khmer digits ០ to ៩, all ten covered.', 'Khmer']
  ];

  const RETRO_META = [
    ['roman-upper', 'Roman Upper', null, 'Single Unicode Roman glyphs Ⅰ to Ⅻ for 1–12. Zero and 13+ stay plain.', 'Roman dates'],
    ['roman-lower', 'Roman Lower', null, 'Lowercase Roman glyphs ⅰ to ⅻ for 1–12. Zero and 13+ stay plain.', 'Roman titles'],
    ['mongolian', 'Mongolian', 'mongolian', 'Mongolian digits ᠐ to ᠙; some devices lack a font for this block and show boxes.', 'Rare scripts'],
    ['serial-plate', 'Serial Plate', 'boldSerif', 'Bold serif digits inside lenticular brackets, like a stamped machine plate.', 'Serial labels', '【', '】'],
    ['arcade-score', 'Arcade Score', 'sansBold', 'Heavy digits between two arrowheads for high-score and scoreboard captions.', 'Scores', '▸', '◂'],
    ['terminal-readout', 'Terminal Readout', 'mono', 'Monospace digits in angle quotes, styled like a command-line readout.', 'Codes', '›', '‹'],
    ['ticket-punch', 'Ticket Punch', 'doubleStruck', 'Double-struck digits inside tortoise-shell brackets for ticket and queue numbers.', 'Queue numbers', '〔', '〕'],
    ['vault-dial', 'Vault Dial', 'boldSerif', 'Bold serif digits framed by fisheye marks, like a dial window.', 'Codes', '◉', '◉']
  ];

  const LAB_META = [
    ['star-rank', 'Star Rank', 'sansBold', 'Heavy digits between two solid stars for ranks, ratings and top-three picks.', 'Ranks', '★', '★'],
    ['heart-seal', 'Heart Seal', 'boldSerif', 'Bold serif digits inside a soft heart outline for dates and bios.', 'Dates & bios', '♡', '♡'],
    ['flower-pop', 'Flower Pop', 'sansBold', 'Chunky digits between two flower marks for cute captions and usernames.', 'Cute captions', '✿', '✿'],
    ['ribbon-loop', 'Ribbon Loop', 'boldSerif', 'Serif digits wrapped in bow-tie loops for gift and anniversary posts.', 'Anniversaries', '⋈', '⋈'],
    ['barcode-edge', 'Barcode Edge', 'mono', 'Mono digits edged with half blocks, like a barcode label.', 'Labels & codes', '▌', '▐'],
    ['pin-code', 'Pin Code', 'sansBold', 'Heavy digits split by a middle dot, like digits read out one at a time.', 'Dates & codes', '', '', '·'],
    ['ink-stamp', 'Ink Stamp', 'fullwidth', 'Wide fullwidth digits inside corner brackets, like an inked date stamp.', 'Stamps & dates', '『', '』'],
    ['neon-sign', 'Neon Sign', 'boldSerif', 'Bold serif digits between four-point sparkles for a lit-sign feel.', 'Bios & titles', '✧', '✧']
  ];

  const GROUPS = [
    { id: 'basics', name: 'Foundry Basics', blurb: 'Eight everyday digit sets with full zero-to-nine coverage. These are the safest picks for bios, captions and titles.' },
    { id: 'badges', name: 'Stamps & Badges', blurb: 'Circled, keycap and numbered-list digits. The last five styles cover 1–10 only, and every card tells you so.' },
    { id: 'world1', name: 'World Numerals I', blurb: 'Arabic-Indic, Persian, Devanagari, Bengali, Gurmukhi, Gujarati, Odia and Tamil digits, each with all ten digits.' },
    { id: 'world2', name: 'World Numerals II', blurb: 'Telugu, Kannada, Malayalam, Thai, Lao, Tibetan, Myanmar and Khmer digits, each with all ten digits.' },
    { id: 'retro', name: 'Roman, Rare & Retro', blurb: 'Roman glyphs for 1–12, Mongolian digits, and five Digit Lab originals that frame bold, mono and double-struck digits.' },
    { id: 'lab', name: 'Digit Lab Originals', blurb: 'Eight original signed recipes built for FancyFonty: frames, joiners and surfaces you can copy in one tap.' }
  ];

  function buildStyle(id, name, group, opts) {
    return Object.assign({
      id,
      name,
      group,
      lab: false,
      kind: 'base',
      base: null,
      map: null,
      frame: null,
      joiner: '',
      single: null,
      roman: null,
      note: '',
      use: '',
      risk: ''
    }, opts);
  }

  const STYLES = [];

  BASIC_META.forEach(([id, name, base, note, use]) => {
    STYLES.push(buildStyle(id, name, 'basics', { base, map: MAPS[base], note, use }));
  });

  const SINGLE_KEYS = {
    'parenthesized': 'parenthesized',
    'digit-full-stop': 'digitFullStop',
    'double-circled': 'doubleCircled',
    'dingbat-circled': 'dingbatCircled',
    'dingbat-black': 'dingbatBlack'
  };

  BADGE_META.forEach(([id, name, base, note, use]) => {
    if (base) STYLES.push(buildStyle(id, name, 'badges', { base, map: MAPS[base], note, use }));
    else STYLES.push(buildStyle(id, name, 'badges', { kind: 'single', single: SINGLE_10[SINGLE_KEYS[id]], note, use }));
  });

  WORLD1_META.forEach(([id, name, base, note, use]) => {
    STYLES.push(buildStyle(id, name, 'world1', { base, map: MAPS[base], note, use }));
  });
  WORLD2_META.forEach(([id, name, base, note, use]) => {
    STYLES.push(buildStyle(id, name, 'world2', { base, map: MAPS[base], note, use, risk: base === 'mongolian' ? 'Some devices show boxes' : '' }));
  });

  RETRO_META.forEach(([id, name, base, note, use, left, right]) => {
    if (id === 'roman-upper' || id === 'roman-lower') {
      const roman = id === 'roman-upper' ? ROMAN_12.upper : ROMAN_12.lower;
      STYLES.push(buildStyle(id, name, 'retro', { kind: 'roman', roman, note, use }));
    } else if (id === 'mongolian') {
      STYLES.push(buildStyle(id, name, 'retro', { base, map: MAPS[base], note, use, risk: 'Some devices show boxes' }));
    } else {
      STYLES.push(buildStyle(id, name, 'retro', { base, map: MAPS[base], frame: [left, right], note, use, lab: true }));
    }
  });

  LAB_META.forEach(([id, name, base, note, use, left, right, joiner]) => {
    STYLES.push(buildStyle(id, name, 'lab', { base, map: MAPS[base], frame: left || right ? [left || '', right || ''] : null, joiner: joiner || '', note, use, lab: true }));
  });

  const RISK_NOTES = {
    'keycap': 'Keycap look depends on the device emoji font.',
    'tibetan': 'Tibetan digits are missing from some device fonts.',
    'mongolian': 'Mongolian digits are missing from some device fonts.'
  };
  STYLES.forEach(style => { if (RISK_NOTES[style.id]) style.risk = RISK_NOTES[style.id]; });

  const BY_ID = {};
  STYLES.forEach(style => { BY_ID[style.id] = style; });

  /* ---------- Transform ---------- */

  const isDigit = ch => ch >= '0' && ch <= '9';

  function mapPlain(text, map) {
    let out = '';
    for (const ch of String(text)) out += (isDigit(ch) && map[ch]) ? map[ch] : ch;
    return out;
  }

  function mapJoined(text, map, joiner) {
    let out = '';
    let prevMapped = false;
    for (const ch of String(text)) {
      if (isDigit(ch) && map[ch]) {
        if (prevMapped) out += joiner;
        out += map[ch];
        prevMapped = true;
      } else {
        out += ch;
        prevMapped = false;
      }
    }
    return out;
  }

  function mapSingle(text, glyphs) {
    const chars = Array.from(String(text));
    let out = '';
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if (ch === '1' && chars[i + 1] === '0') {
        out += glyphs[9];
        i += 1;
      } else if (ch >= '1' && ch <= '9') {
        out += glyphs[Number(ch) - 1];
      } else {
        out += ch;
      }
    }
    return out;
  }

  function mapRoman(text, glyphs) {
    // A standalone 2-digit run 10, 11 or 12 maps to its single Roman glyph; longer runs map digit by digit.
    return String(text).replace(/\d+/g, run => {
      if (run.length === 2 && run >= '10' && run <= '12') return glyphs[Number(run) - 1];
      let out = '';
      for (const ch of run) out += (ch >= '1' && ch <= '9') ? glyphs[Number(ch) - 1] : ch;
      return out;
    });
  }

  function convertWith(style, text) {
    const input = String(text == null ? '' : text);
    if (!input) return '';
    let out;
    if (style.kind === 'single') out = mapSingle(input, Array.from(style.single));
    else if (style.kind === 'roman') out = mapRoman(input, Array.from(style.roman));
    else if (style.joiner) out = mapJoined(input, style.map, style.joiner);
    else out = mapPlain(input, style.map);
    if (style.frame) out = style.frame[0] + out + style.frame[1];
    return out;
  }

  function transform(id, text) {
    const style = BY_ID[id];
    const input = String(text == null ? '' : text);
    if (!style) return input;
    if (!input.trim()) return '';
    return convertWith(style, input);
  }

  function coverageFor(id) {
    const style = BY_ID[id];
    if (!style) return { full: false, digits: [], label: 'Unknown', short: '—' };
    if (style.kind === 'single') return { full: false, digits: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], label: '1–10 only · no 0', short: '1–10' };
    if (style.kind === 'roman') return { full: false, digits: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], label: '1–12 only · no 0', short: '1–12' };
    const digits = [];
    for (let i = 0; i <= 9; i++) if (style.map && style.map[String(i)]) digits.push(String(i));
    return { full: digits.length === 10, digits, label: digits.length === 10 ? 'Full 0–9' : 'Partial', short: digits.length === 10 ? '0–9' : digits[0] + '–' + digits[digits.length - 1] };
  }

  /* ---------- Digit Mixer ---------- */

  const MIXER = {
    bases: [
      { id: 'boldSerif', name: 'Bold Serif' },
      { id: 'doubleStruck', name: 'Double-Struck' },
      { id: 'sans', name: 'Clean Sans' },
      { id: 'sansBold', name: 'Heavy Sans' },
      { id: 'mono', name: 'Monospace' },
      { id: 'fullwidth', name: 'Fullwidth' },
      { id: 'circled', name: 'Circled' },
      { id: 'blackCircled', name: 'Black Circled' }
    ],
    frames: [
      { id: 'none', name: 'No frame', left: '', right: '' },
      { id: 'lenticular', name: 'Lenticular 【 】', left: '【', right: '】' },
      { id: 'tortoise', name: 'Tortoise 〔 〕', left: '〔', right: '〕' },
      { id: 'corner', name: 'Corner 『 』', left: '『', right: '』' },
      { id: 'arrows', name: 'Arrowheads ▸ ◂', left: '▸', right: '◂' },
      { id: 'angles', name: 'Angle quotes › ‹', left: '›', right: '‹' },
      { id: 'stars', name: 'Stars ★ ★', left: '★', right: '★' },
      { id: 'hearts', name: 'Hearts ♡ ♡', left: '♡', right: '♡' },
      { id: 'flowers', name: 'Flowers ✿ ✿', left: '✿', right: '✿' },
      { id: 'blocks', name: 'Half blocks ▌ ▐', left: '▌', right: '▐' },
      { id: 'sparkles', name: 'Sparkles ✧ ✧', left: '✧', right: '✧' },
      { id: 'diamonds', name: 'Diamonds ◈ ◈', left: '◈', right: '◈' }
    ],
    joiners: [
      { id: 'none', name: 'No joiner', sep: '' },
      { id: 'dot', name: 'Dot ·', sep: '·' },
      { id: 'bullet', name: 'Bullet •', sep: '•' },
      { id: 'dash', name: 'Dash -', sep: '-' },
      { id: 'underscore', name: 'Underscore _', sep: '_' }
    ]
  };
  const MIX_COUNT = MIXER.bases.length * MIXER.frames.length * MIXER.joiners.length;

  function findMix(list, id) { return list.find(item => item.id === id) || list[0]; }

  function mix(baseId, frameId, joinerId, text) {
    const base = findMix(MIXER.bases, baseId);
    const frame = findMix(MIXER.frames, frameId);
    const joiner = findMix(MIXER.joiners, joinerId);
    const input = String(text == null ? '' : text);
    if (!input.trim()) return '';
    const map = MAPS[base.id];
    let out = joiner.sep ? mapJoined(input, map, joiner.sep) : mapPlain(input, map);
    if (frame.left || frame.right) out = frame.left + out + frame.right;
    return out;
  }

  /* ---------- Roman numeral converter ---------- */

  const ROMAN_TABLE = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
    [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
  ];

  function toRoman(value) {
    let n = Math.trunc(Number(value));
    if (!Number.isFinite(n) || n < 1 || n > 3999) return '';
    let out = '';
    for (const [num, sym] of ROMAN_TABLE) {
      while (n >= num) { out += sym; n -= num; }
    }
    return out;
  }

  function romanUnicode(standard) {
    return String(standard).replace(/[IVXLCDM]/g, ch => ({
      I: 'Ⅰ', V: 'Ⅴ', X: 'Ⅹ', L: 'Ⅼ', C: 'Ⅽ', D: 'Ⅾ', M: 'Ⅿ'
    }[ch] || ch));
  }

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
      group: readStore('group', 'basics'),
      pins: [],
      surface: readStore('surface', 'bold-serif'),
      mix: { base: 'boldSerif', frame: 'none', joiner: 'none' }
    };
    if (!GROUPS.some(group => group.id === state.group)) state.group = 'basics';
    if (!BY_ID[state.surface]) state.surface = 'bold-serif';
    try {
      const savedPins = JSON.parse(readStore('kit', '[]'));
      if (Array.isArray(savedPins)) state.pins = savedPins.filter((id, index, arr) => BY_ID[id] && arr.indexOf(id) === index).slice(0, MAX_PINS);
    } catch (error) { state.pins = []; }
    const savedMix = readStore('mix', '');
    if (savedMix) {
      const parts = savedMix.split('|');
      if (parts.length === 3 && MAPS[parts[0]]) {
        state.mix = { base: findMix(MIXER.bases, parts[0]).id, frame: findMix(MIXER.frames, parts[1]).id, joiner: findMix(MIXER.joiners, parts[2]).id };
      }
    }

    const inputs = $$('[data-nf-input]');
    const counts = $$('[data-nf-count]');
    const statusEl = $('[data-nf-status]');
    const heroOuts = $$('[data-nf-hero]');
    const heroCopyBtns = $$('[data-nf-hero-copy]');
    const tabs = $$('[data-nf-tab]');
    const panels = $$('[data-nf-panel]');
    const cards = $$('[data-nf-card]').map(card => ({
      el: card,
      id: card.dataset.nfCard,
      out: $('[data-nf-output]', card),
      copy: $('[data-nf-copy]', card),
      pin: $('[data-nf-pin]', card)
    }));
    const pinCount = $('[data-nf-pin-count]');
    const pinEmpty = $('[data-nf-pin-empty]');
    const pinList = $('[data-nf-pin-list]');
    const copyPinsBtn = $('[data-nf-copy-pins]');
    const clearPinsBtn = $('[data-nf-clear-pins]');
    const themeBtn = $('[data-nf-theme]');
    const themeLabel = $('[data-nf-theme-label]');
    const themeIcon = $('[data-nf-theme-icon]');
    const luckyOut = $('[data-nf-lucky-out]');
    const luckyCopy = $('[data-nf-lucky-copy]');
    const luckyName = $('[data-nf-lucky-name]');
    const surfaceSel = $('[data-nf-surface-style]');
    const surfaceTexts = $$('[data-nf-surface-text]');
    const mixBase = $('[data-nf-mix-base]');
    const mixFrame = $('[data-nf-mix-frame]');
    const mixJoiner = $('[data-nf-mix-joiner]');
    const mixOut = $('[data-nf-mix-out]');
    const mixCopy = $('[data-nf-mix-copy]');
    const mixSurprise = $('[data-nf-mix-surprise]');
    const romanInput = $('[data-nf-roman-input]');
    const romanOut = $('[data-nf-roman-out]');
    const romanUni = $('[data-nf-roman-unicode]');
    const romanNote = $('[data-nf-roman-note]');
    const romanCopy = $('[data-nf-roman-copy]');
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
        try {
          const area = document.createElement('textarea');
          area.value = value;
          area.setAttribute('readonly', 'readonly');
          area.style.position = 'fixed';
          area.style.left = '-9999px';
          area.style.top = '0';
          document.body.appendChild(area);
          area.select();
          const ok = document.execCommand('copy');
          document.body.removeChild(area);
          if (ok) done();
          else announce('Could not copy automatically. Select the text and copy it manually.');
        } catch (error) {
          announce('Could not copy automatically. Select the text and copy it manually.');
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
      const original = button.dataset.nfLabel || button.textContent;
      button.dataset.nfLabel = original;
      button.textContent = label;
      button.classList.add('is-done');
      window.setTimeout(() => { button.textContent = original; button.classList.remove('is-done'); }, 1400);
    }

    function renderInputs() {
      const value = state.input.slice(0, MAX_CHARS);
      inputs.forEach(input => { if (input.value !== value) input.value = value; });
      const length = Array.from(value).length;
      counts.forEach(el => { el.textContent = length + ' / ' + MAX_CHARS + ' characters'; });
    }

    function renderHero() {
      heroOuts.forEach(el => {
        const id = el.dataset.nfHero;
        const out = transform(id, state.input);
        el.textContent = out || '—';
      });
      heroCopyBtns.forEach(btn => {
        const id = btn.dataset.nfHeroCopy;
        const out = transform(id, state.input);
        btn.dataset.nfValue = out;
        btn.disabled = !out;
        btn.setAttribute('aria-label', 'Copy ' + (BY_ID[id] ? BY_ID[id].name : 'number') + ' result');
      });
    }

    function renderCards() {
      cards.forEach(card => {
        if (!BY_ID[card.id]) return;
        const out = transform(card.id, state.input);
        card.out.textContent = out || '—';
        card.copy.dataset.nfValue = out;
        card.copy.disabled = !out;
      });
    }

    function mixState() {
      return mix(state.mix.base, state.mix.frame, state.mix.joiner, state.input);
    }

    function renderMixer() {
      if (mixBase) mixBase.value = state.mix.base;
      if (mixFrame) mixFrame.value = state.mix.frame;
      if (mixJoiner) mixJoiner.value = state.mix.joiner;
      const out = mixState();
      if (mixOut) mixOut.textContent = out || '—';
      if (mixCopy) { mixCopy.dataset.nfValue = out; mixCopy.disabled = !out; }
    }

    function renderSurface() {
      if (surfaceSel) surfaceSel.value = state.surface;
      const out = transform(state.surface, state.input);
      surfaceTexts.forEach(el => { el.textContent = out || state.input || '2026'; });
    }

    function renderLucky() {
      if (!luckyOut) return;
      const style = luckyId ? BY_ID[luckyId] : null;
      if (!style) {
        luckyOut.textContent = 'Press Lucky Mix to draw a style.';
        if (luckyName) luckyName.textContent = 'No pick yet';
        if (luckyCopy) { luckyCopy.disabled = true; luckyCopy.dataset.nfValue = ''; }
        return;
      }
      const out = transform(style.id, state.input);
      luckyOut.textContent = out || '—';
      if (luckyName) luckyName.textContent = style.name;
      if (luckyCopy) { luckyCopy.disabled = !out; luckyCopy.dataset.nfValue = out; }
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
          li.className = 'nf-pin';
          const name = document.createElement('span');
          name.className = 'nf-pin-name';
          name.textContent = style.name;
          const out = document.createElement('span');
          out.className = 'nf-pin-out';
          out.textContent = transform(id, state.input);
          const remove = document.createElement('button');
          remove.type = 'button';
          remove.className = 'nf-pin-remove';
          remove.dataset.nfUnpin = id;
          remove.setAttribute('aria-label', 'Remove ' + style.name + ' from Digit Kit');
          remove.textContent = '×';
          li.append(name, out, remove);
          pinList.appendChild(li);
        });
      }
      if (copyPinsBtn) copyPinsBtn.disabled = state.pins.length === 0;
      if (clearPinsBtn) clearPinsBtn.disabled = state.pins.length === 0;
      cards.forEach(card => {
        if (!card.pin) return;
        const pinned = state.pins.includes(card.id);
        card.pin.setAttribute('aria-pressed', pinned ? 'true' : 'false');
        card.pin.textContent = pinned ? 'Pinned' : 'Pin';
        card.pin.setAttribute('aria-label', (pinned ? 'Remove ' : 'Pin ') + (BY_ID[card.id] ? BY_ID[card.id].name : 'style') + (pinned ? ' from Digit Kit' : ' to Digit Kit'));
      });
    }

    function togglePin(id) {
      if (!BY_ID[id]) return;
      const index = state.pins.indexOf(id);
      if (index >= 0) {
        state.pins.splice(index, 1);
        announce(BY_ID[id].name + ' removed from Digit Kit.');
      } else if (state.pins.length >= MAX_PINS) {
        announce('Digit Kit holds five styles. Remove one before pinning ' + BY_ID[id].name + '.');
        return;
      } else {
        state.pins.push(id);
        announce(BY_ID[id].name + ' pinned. Your pinned looks are ready in Digit Kit.');
      }
      writeStore('kit', JSON.stringify(state.pins));
      renderPinUI();
    }

    function activateTab(groupId, focus) {
      if (!BY_ID[groupId] && !panels.some(p => p.dataset.nfPanel === groupId)) return;
      state.group = groupId;
      writeStore('group', groupId);
      tabs.forEach(tab => {
        const selected = tab.dataset.nfTab === groupId;
        tab.setAttribute('aria-selected', selected ? 'true' : 'false');
        tab.tabIndex = selected ? 0 : -1;
        if (selected && focus) tab.focus();
      });
      panels.forEach(panel => { panel.hidden = panel.dataset.nfPanel !== groupId; });
    }

    function renderAll() {
      renderInputs();
      renderHero();
      renderCards();
      renderMixer();
      renderSurface();
      renderLucky();
      renderPinUI();
    }

    function setInput(value) {
      state.input = String(value == null ? '' : value).slice(0, MAX_CHARS);
      writeStore('last', state.input);
      renderInputs();
      renderHero();
      renderCards();
      renderMixer();
      renderSurface();
      renderLucky();
    }

    inputs.forEach(input => {
      input.addEventListener('input', () => setInput(input.value));
    });
    $$('[data-nf-example]').forEach(button => {
      button.addEventListener('click', () => { setInput(button.dataset.nfExample); announce('Example loaded: ' + button.dataset.nfExample); });
    });
    $$('[data-nf-reset]').forEach(button => {
      button.addEventListener('click', () => { setInput(DEFAULT_TEXT); announce('Reset to 2026.'); });
      button.dataset.nfLabel = button.textContent;
    });

    document.addEventListener('click', event => {
      const copyBtn = event.target.closest('[data-nf-copy], [data-nf-hero-copy], [data-nf-copy-pins], [data-nf-lucky-copy], [data-nf-mix-copy], [data-nf-roman-copy]');
      if (copyBtn) {
        const kind = copyBtn.hasAttribute('data-nf-copy-pins') ? 'pins'
          : copyBtn.hasAttribute('data-nf-hero-copy') ? 'hero'
          : copyBtn.hasAttribute('data-nf-lucky-copy') ? 'lucky'
          : copyBtn.hasAttribute('data-nf-mix-copy') ? 'mix'
          : copyBtn.hasAttribute('data-nf-roman-copy') ? 'roman'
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
        const value = copyBtn.dataset.nfValue || '';
        if (!value) return;
        copyText(value, () => {
          flashButton(copyBtn, 'Copied');
          const id = kind === 'hero' ? copyBtn.dataset.nfHeroCopy : copyBtn.dataset.nfCopy;
          const name = (kind === 'card' || kind === 'hero') && BY_ID[id] ? BY_ID[id].name : '';
          announce((name ? name + ' copied. ' : 'Copied. ') + 'Paste it into a bio, caption or message.');
        });
        return;
      }
      const pinBtn = event.target.closest('[data-nf-pin]');
      if (pinBtn) {
        const card = pinBtn.closest('[data-nf-card]');
        if (card) togglePin(card.dataset.nfCard);
        return;
      }
      const unpinBtn = event.target.closest('[data-nf-unpin]');
      if (unpinBtn) {
        togglePin(unpinBtn.dataset.nfUnpin);
        return;
      }
      const clearBtn = event.target.closest('[data-nf-clear-pins]');
      if (clearBtn) {
        state.pins = [];
        writeStore('kit', '[]');
        renderPinUI();
        announce('Digit Kit cleared.');
      }
    });

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activateTab(tab.dataset.nfTab, false));
      tab.addEventListener('keydown', event => {
        let next = -1;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        if (next >= 0) {
          event.preventDefault();
          activateTab(tabs[next].dataset.nfTab, true);
        }
      });
    });

    const luckyBtn = $('[data-nf-lucky]');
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

    if (surfaceSel) {
      surfaceSel.addEventListener('change', () => {
        state.surface = BY_ID[surfaceSel.value] ? surfaceSel.value : 'bold-serif';
        writeStore('surface', state.surface);
        renderSurface();
      });
    }

    [mixBase, mixFrame, mixJoiner].forEach(select => {
      if (!select) return;
      select.addEventListener('change', () => {
        state.mix = {
          base: findMix(MIXER.bases, mixBase ? mixBase.value : 'boldSerif').id,
          frame: findMix(MIXER.frames, mixFrame ? mixFrame.value : 'none').id,
          joiner: findMix(MIXER.joiners, mixJoiner ? mixJoiner.value : 'none').id
        };
        writeStore('mix', state.mix.base + '|' + state.mix.frame + '|' + state.mix.joiner);
        renderMixer();
      });
    });
    if (mixSurprise) {
      mixSurprise.addEventListener('click', () => {
        state.mix = {
          base: MIXER.bases[Math.floor(Math.random() * MIXER.bases.length)].id,
          frame: MIXER.frames[Math.floor(Math.random() * MIXER.frames.length)].id,
          joiner: MIXER.joiners[Math.floor(Math.random() * MIXER.joiners.length)].id
        };
        writeStore('mix', state.mix.base + '|' + state.mix.frame + '|' + state.mix.joiner);
        renderMixer();
        announce('Digit Mixer rolled a new combination.');
      });
    }

    function renderRoman() {
      if (!romanInput || !romanOut) return;
      const raw = romanInput.value.trim();
      const n = Number(raw);
      if (!raw) {
        romanOut.textContent = '—';
        if (romanUni) romanUni.textContent = '—';
        if (romanNote) romanNote.textContent = 'Type a whole number from 1 to 3,999. Roman numerals have no zero.';
        if (romanCopy) { romanCopy.dataset.nfValue = ''; romanCopy.disabled = true; }
        return;
      }
      if (!Number.isInteger(n) || n < 1 || n > 3999) {
        romanOut.textContent = '—';
        if (romanUni) romanUni.textContent = '—';
        if (romanNote) romanNote.textContent = 'Roman numerals need a whole number from 1 to 3,999; zero and negative numbers have no Roman form.';
        if (romanCopy) { romanCopy.dataset.nfValue = ''; romanCopy.disabled = true; }
        return;
      }
      const standard = toRoman(n);
      romanOut.textContent = standard;
      const uni = n <= 12 ? transform('roman-upper', String(n)) : romanUnicode(standard);
      if (romanUni) romanUni.textContent = uni;
      if (romanNote) romanNote.textContent = n <= 12
        ? '1–12 each have a single Unicode glyph (Ⅰ to Ⅻ). This result is safe to copy.'
        : '13 and above are built by composing standard Roman letters; single Unicode glyphs stop at Ⅻ (12).';
      if (romanCopy) {
        romanCopy.dataset.nfValue = standard + (uni && uni !== standard ? ' · ' + uni : '');
        romanCopy.disabled = false;
      }
    }
    if (romanInput) {
      romanInput.addEventListener('input', renderRoman);
      renderRoman();
    }

    function applyTheme(theme, persist) {
      const next = theme === 'light' ? 'light' : 'dark';
      if (next === 'light') root.dataset.theme = 'light';
      else delete root.dataset.theme;
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta) themeMeta.content = next === 'light' ? '#EEF3F7' : '#0B0F14';
      if (themeLabel) themeLabel.textContent = next === 'light' ? 'Blueprint' : 'Pressed Carbon';
      if (themeIcon) themeIcon.textContent = next === 'light' ? '◐' : '◑';
      if (themeBtn) {
        themeBtn.setAttribute('aria-pressed', next === 'light' ? 'true' : 'false');
        themeBtn.setAttribute('aria-label', next === 'light' ? 'Switch to Pressed Carbon dark theme' : 'Switch to Blueprint light theme');
      }
      if (persist) writeStore('theme', next);
    }
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const current = root.dataset.theme === 'light' ? 'light' : 'dark';
        applyTheme(current === 'light' ? 'dark' : 'light', true);
      });
    }
    applyTheme(readStore('theme', '') === 'light' ? 'light' : 'dark', false);

    const spotlight = $('[data-nf-spotlight]');
    if (spotlight && typeof window.matchMedia === 'function') {
      const finePointer = window.matchMedia('(pointer: fine)');
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
      let pointerX = 0;
      let pointerY = 0;
      let frame = 0;
      const paint = () => {
        frame = 0;
        spotlight.style.setProperty('--nf-mx', pointerX + 'px');
        spotlight.style.setProperty('--nf-my', pointerY + 'px');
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

    // Restore the last typed number if the saved value is sensible; otherwise keep the 2026 sample.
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
    MAPS,
    SINGLE_10,
    MIXER,
    MIX_COUNT,
    transform,
    coverageFor,
    mix,
    toRoman,
    romanUnicode,
    initWorkbench
  };
});
