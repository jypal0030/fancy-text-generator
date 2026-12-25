/* FancyFonty Freak Lab: 48 copy-and-paste freaky font recipes and the page workbench. */
(function (root, factory) {
  const ft = (typeof module === 'object' && module.exports) ? require('../transform-tools.js') : root.FancyTransform;
  const api = factory(ft);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.FreakyLab = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (FT) {
  'use strict';

  const MAX_CHARS = 200;
  const MAX_PINS = 3;
  const SEED_COUNT = 6;
  const STORE_PREFIX = 'ff-freaky-';
  const cp = n => String.fromCodePoint(n);
  const range = (start, count) => Array.from({ length: count }, (_, i) => cp(start + i)).join('');

  /* ---------- Alphabets not exported by transform-tools.js ---------- */

  function letterMap(upper, lower, digits) {
    const map = {};
    Array.from(upper).forEach((ch, i) => { map[String.fromCharCode(65 + i)] = ch; });
    Array.from(lower).forEach((ch, i) => { map[String.fromCharCode(97 + i)] = ch; });
    if (digits) Array.from(digits).forEach((ch, i) => { if (ch !== ' ') map[String.fromCharCode(48 + i)] = ch; });
    return map;
  }

  function pairMap(upper, lower) {
    const map = {};
    Array.from(upper).forEach((ch, i) => { const src = String.fromCharCode(65 + i); if (ch !== ' ') map[src] = ch; });
    Array.from(lower).forEach((ch, i) => { const src = String.fromCharCode(97 + i); if (ch !== ' ') map[src] = ch; });
    return map;
  }

  const CIRCLED = (() => {
    const map = pairMap(range(0x24B6, 26), range(0x24D0, 26));
    map['0'] = '\u24EA';
    Array.from(range(0x2460, 9)).forEach((ch, i) => { map[String.fromCharCode(49 + i)] = ch; });
    return map;
  })();

  const NEG_CIRCLED = (() => {
    const upper = range(0x1F150, 26);
    const map = pairMap(upper, upper);
    map['0'] = '\u24FF';
    Array.from(range(0x2776, 9)).forEach((ch, i) => { map[String.fromCharCode(49 + i)] = ch; });
    return map;
  })();

  const SQUARED = (() => {
    const upper = range(0x1F130, 26);
    return pairMap(upper, upper);
  })();

  const PARENTHESIZED = (() => {
    const lower = range(0x249C, 26);
    const map = pairMap(lower, lower);
    Array.from(range(0x2474, 9)).forEach((ch, i) => { map[String.fromCharCode(49 + i)] = ch; });
    return map;
  })();

  const SANS_REGULAR = letterMap(range(0x1D5A0, 26), range(0x1D5BA, 26), range(0x1D7E2, 10));

  const CUSTOM_MAPS = {
    sansRegular: SANS_REGULAR,
    circled: CIRCLED,
    negCircled: NEG_CIRCLED,
    squared: SQUARED,
    parenthesized: PARENTHESIZED
  };

  const RANSOM_BASES = ['scriptBold', 'frakturBold', 'serifBoldItalic', 'sansBoldItalic', 'doubleStruck', 'fullwidth'];

  function mapFor(baseId) {
    if (FT.STYLE_MAPS && FT.STYLE_MAPS[baseId]) return FT.STYLE_MAPS[baseId];
    return CUSTOM_MAPS[baseId] || null;
  }

  function mapChar(ch, baseId) {
    if (baseId === 'fullwidth') {
      const n = ch.codePointAt(0);
      if (n >= 0x21 && n <= 0x7E) return cp(n + 0xFEE0);
      if (n === 0x20) return '\u3000';
      return ch;
    }
    const map = mapFor(baseId);
    return (map && Object.prototype.hasOwnProperty.call(map, ch)) ? map[ch] : ch;
  }

  function applyBase(text, baseId) {
    if (!baseId) return text;
    let out = '';
    for (const ch of Array.from(String(text))) out += mapChar(ch, baseId);
    return out;
  }

  /* Groups combining marks with their base glyph so separators never split a letter from its marks. */
  function clusters(text) {
    const out = [];
    for (const ch of Array.from(String(text))) {
      if (/\p{M}/u.test(ch) && out.length) out[out.length - 1] += ch;
      else out.push(ch);
    }
    return out;
  }

  function addMarks(text, marks) {
    if (!marks || !marks.length) return text;
    const suffix = marks.join('');
    let out = '';
    for (const ch of Array.from(String(text))) {
      if (ch === '\n' || ch === '\r' || /\s/.test(ch)) out += ch;
      else out += ch + suffix;
    }
    return out;
  }

  function addScatter(text, pool, seed) {
    let out = '';
    let i = 0;
    for (const ch of Array.from(String(text))) {
      if (ch === '\n' || ch === '\r' || /\s/.test(ch)) { out += ch; continue; }
      const a = pool[(seed + i) % pool.length];
      const b = pool[(seed * 2 + i * 3 + 1) % pool.length];
      out += ch + a + (b !== a ? b : '');
      i += 1;
    }
    return out;
  }

  function joinChars(text, sep) {
    return String(text).split('\n').map(line => line.split(/(\s+)/).map(part => (
      part === '' || /^\s+$/.test(part) ? part : clusters(part).join(sep)
    )).join('')).join('\n');
  }

  function ransom(text, seed) {
    let out = '';
    let i = 0;
    for (const ch of Array.from(String(text))) {
      if (ch === '\n' || ch === '\r' || /\s/.test(ch)) { out += ch; continue; }
      if (!/[A-Za-z0-9]/.test(ch)) { out += ch; continue; }
      const base = RANSOM_BASES[(i * 5 + seed) % RANSOM_BASES.length];
      out += mapChar(ch, base);
      i += 1;
    }
    return out;
  }

  /* ---------- Groups and recipes ---------- */

  const GROUPS = [
    { id: 'viral', name: 'Viral Freaky', blurb: 'The six looks people picture first, plus two louder cuts.' },
    { id: 'gothic', name: 'Gothic & Dark', blurb: 'Blackletter, serif and moon-framed letters for a darker line.' },
    { id: 'cursed', name: 'Cursed & Glitch', blurb: 'Strike layers, dots and seeded scatter for broken-signal energy.' },
    { id: 'cute', name: 'Cute & Creepy', blurb: 'Soft script, circles, ribbons and hearts with a small bite.' },
    { id: 'clean', name: 'Clean & Loud', blurb: 'Readable Unicode alphabets when the message has to land.' },
    { id: 'lab', name: 'Freak Lab Originals', blurb: 'Eight original FancyFonty recipes that layer alphabet, marks and frame.' }
  ];

  const M = {
    ACUTE: '\u0301', GRAVE: '\u0300', DOT_ABOVE: '\u0307', DIAERESIS: '\u0308', RING_ABOVE: '\u030A',
    OVERLINE: '\u0305', TILDE_BELOW: '\u0330', DOT_BELOW: '\u0323', RING_BELOW: '\u0325',
    LOW_LINE: '\u0332', SLASH: '\u0338', LONG_STROKE: '\u0336', TILDE_OVERLAY: '\u0334'
  };

  const RECIPES = [
    /* Viral Freaky */
    { id: 'classic-freaky', name: 'Classic Freaky', group: 'viral', base: 'scriptBold', best: 'Bios & DMs', note: 'Bold script letters: the look most people mean by freaky font.' },
    { id: 'spaced-freaky', name: 'Spaced Freaky', group: 'viral', base: 'scriptBold', sep: ' ', best: 'Comments & captions', note: 'Classic Freaky with a space between every letter.' },
    { id: 'freaky-caps', name: 'Freaky Caps', group: 'viral', base: 'scriptBold', upper: true, best: 'Display names', note: 'Bold script capitals for a louder headline.' },
    { id: 'bold-freaky', name: 'Bold Freaky', group: 'viral', base: 'sansBoldItalic', best: 'TikTok captions', note: 'Heavy sans-serif italic that stays easy to read.' },
    { id: 'serif-freaky', name: 'Serif Freaky', group: 'viral', base: 'serifBoldItalic', best: 'Quotes & Threads', note: 'Bookish bold italic with sharper contrast.' },
    { id: 'gothic-freaky', name: 'Gothic Freaky', group: 'viral', base: 'frakturBold', best: 'Edgy bios', note: 'Thick blackletter with a dark, decorative weight.' },
    { id: 'double-freaky', name: 'Double Freaky', group: 'viral', base: 'doubleStruck', upper: true, best: 'Usernames', note: 'Outlined blackboard capitals with a mathematical look.' },
    { id: 'wide-freaky', name: 'Wide Freaky', group: 'viral', base: 'fullwidth', best: 'Video titles', note: 'Fullwidth letters that take up extra room on purpose.' },

    /* Gothic & Dark */
    { id: 'blackletter-freaky', name: 'Blackletter Freaky', group: 'gothic', base: 'fraktur', best: 'Tattoo notes', note: 'Classic blackletter with thinner strokes than the bold cut.' },
    { id: 'blackletter-caps', name: 'Blackletter Caps', group: 'gothic', base: 'frakturBold', upper: true, best: 'Band names', note: 'All-caps bold blackletter for short, heavy titles.' },
    { id: 'moonlit-gothic', name: 'Moonlit Gothic', group: 'gothic', base: 'frakturBold', wrap: ['☾ ', ' ☽'], best: 'Dark bios', note: 'Bold blackletter boxed by a crescent moon on each side.' },
    { id: 'crypt-serif', name: 'Crypt Serif', group: 'gothic', base: 'serifBold', upper: true, best: 'Horror titles', note: 'Formal bold serif capitals with an old-book chill.' },
    { id: 'vampire-script', name: 'Vampire Script', group: 'gothic', base: 'script', wrap: ['† ', ' †'], best: 'Dramatic captions', note: 'Lighter calligraphic script between two daggers.' },
    { id: 'asylum-serif', name: 'Asylum Serif', group: 'gothic', base: 'serifBold', marks: [[M.SLASH]], best: 'Short display lines', note: 'Bold serif letters crossed by an overlay slash.' },
    { id: 'thorn-gothic', name: 'Thorn Gothic', group: 'gothic', base: 'frakturBold', sep: '·', best: 'Name tags', note: 'Bold blackletter with a middle dot between letters.' },
    { id: 'nocturne-wide', name: 'Nocturne Wide', group: 'gothic', base: 'fullwidth', upper: true, wrap: ['『', '』'], best: 'Chapter headers', note: 'Fullwidth capitals inside East Asian corner brackets.' },

    /* Cursed & Glitch */
    { id: 'glitch-slash', name: 'Glitch Slash', group: 'cursed', base: 'sansBold', marks: [[M.SLASH]], best: 'Edgy captions', note: 'Bold sans letters with a clean diagonal cut through each one.' },
    { id: 'static-crack', name: 'Static Crack', group: 'cursed', base: 'sansBold', markSets: [[M.ACUTE, M.TILDE_BELOW], [M.GRAVE, M.OVERLINE], [M.DOT_ABOVE, M.LOW_LINE], [M.DIAERESIS, M.DOT_BELOW], [M.RING_ABOVE, M.TILDE_BELOW], [M.DOT_ABOVE, M.RING_BELOW]], best: 'Display-only titles', note: 'Bold sans letters with a pair of opposing marks; Re-roll swaps the pair.' },
    { id: 'dead-channel', name: 'Dead Channel', group: 'cursed', base: 'fullwidth', markSets: [[M.OVERLINE, M.TILDE_BELOW], [M.LOW_LINE, M.DOT_ABOVE], [M.SLASH, M.DOT_BELOW], [M.GRAVE, M.TILDE_BELOW], [M.DIAERESIS, M.LOW_LINE], [M.RING_ABOVE, M.DOT_BELOW]], best: 'Glitch art', note: 'Wide letters stacked with overhead and underhead marks.' },
    { id: 'corrupt-serif', name: 'Corrupt Serif', group: 'cursed', base: 'serifBoldItalic', markSets: [[M.LONG_STROKE, M.DOT_BELOW], [M.SLASH, M.DOT_ABOVE], [M.LOW_LINE, M.ACUTE], [M.LONG_STROKE, M.TILDE_BELOW], [M.SLASH, M.RING_BELOW], [M.TILDE_OVERLAY, M.DOT_BELOW]], best: 'Album art', note: 'Bold italic serif with a strike-and-dot layer; Re-roll changes the combination.' },
    { id: 'cursed-dots', name: 'Cursed Dots', group: 'cursed', base: 'sansBold', markSets: [[M.DOT_ABOVE, M.DOT_BELOW], [M.DIAERESIS, M.RING_BELOW], [M.RING_ABOVE, M.LOW_LINE], [M.DIAERESIS, M.DOT_BELOW], [M.DOT_ABOVE, M.RING_BELOW], [M.RING_ABOVE, M.DOT_BELOW]], best: 'Short posts', note: 'Bold sans letters dotted above and below; Re-roll rotates the pair.' },
    { id: 'scatter-freak', name: 'Scatter Freak', group: 'cursed', base: 'scriptBold', scatter: [M.ACUTE, M.GRAVE, M.DOT_ABOVE, M.TILDE_BELOW, M.DOT_BELOW, M.LOW_LINE], best: 'Display-only lines', note: 'Bold script with two seeded marks scattered across each letter.' },
    { id: 'broken-gothic', name: 'Broken Gothic', group: 'cursed', base: 'fraktur', markSets: [[M.TILDE_OVERLAY], [M.TILDE_BELOW], [M.RING_BELOW], [M.DOT_BELOW], [M.LOW_LINE], [M.SLASH]], best: 'Meme titles', note: 'Thin blackletter with one shifting mark per letter.' },
    { id: 'error-script', name: 'Error Script', group: 'cursed', base: 'scriptBold', wrap: ['⟦ ', ' ⟧'], markSets: [[M.LOW_LINE], [M.TILDE_BELOW], [M.DOT_BELOW], [M.RING_BELOW], [M.DOT_ABOVE], [M.TILDE_OVERLAY]], best: 'Display-only bios', note: 'Bold script inside lenticular brackets with a shifting mark layer.' },

    /* Cute & Creepy */
    { id: 'soft-freaky', name: 'Soft Freaky', group: 'cute', base: 'serifItalic', best: 'Journal captions', note: 'Light serif italic: the gentlest style in the rack.' },
    { id: 'pocket-freaky', name: 'Pocket Freaky', group: 'cute', base: 'parenthesized', best: 'Cute bios', note: 'Lowercase letters wrapped in parentheses as single glyphs.' },
    { id: 'sweetheart-freaky', name: 'Sweetheart Freaky', group: 'cute', base: 'scriptBold', wrap: ['♡ ', ' ♡'], best: 'Messages', note: 'Bold script framed by an outline heart on both sides.' },
    { id: 'ribbon-freaky', name: 'Ribbon Freaky', group: 'cute', base: 'sansBoldItalic', wrap: ['୨୧ ', ' ୨୧'], best: 'Kawaii captions', note: 'Bold sans italic wrapped in a ribbon-like pair of Odia glyphs.' },
    { id: 'babydoll-freaky', name: 'Babydoll Freaky', group: 'cute', base: 'circled', best: 'Cute display names', note: 'Circled lowercase letters with a soft bubble shape.' },
    { id: 'starry-freaky', name: 'Starry Freaky', group: 'cute', base: 'scriptBold', sep: '⋆', best: 'Stickers & tags', note: 'Bold script with a small star between every letter.' },
    { id: 'coquette-serif', name: 'Coquette Serif', group: 'cute', base: 'serifItalic', upper: true, wrap: ['୨୧ ', ' ୨୧'], best: 'Coquette bios', note: 'Uppercase serif italic inside the ribbon frame.' },
    { id: 'spooky-kawaii', name: 'Spooky Kawaii', group: 'cute', base: 'scriptBold', wrap: ['♡ ', ' ♡'], markSets: [[M.DOT_ABOVE], [M.RING_ABOVE], [M.DIAERESIS], [M.ACUTE], [M.OVERLINE], [M.DOT_BELOW]], best: 'Creepy-cute captions', note: 'Sweetheart script with one shifting mark on each letter.' },

    /* Clean & Loud */
    { id: 'clean-sans', name: 'Clean Sans', group: 'clean', base: 'sansBold', best: 'Usernames', note: 'Plain bold sans mapped to Unicode: clean and easy to read.' },
    { id: 'loud-caps', name: 'Loud Caps', group: 'clean', base: 'sansBoldItalic', upper: true, best: 'Thumbnails', note: 'All-caps bold italic sans for a punchy single line.' },
    { id: 'tagline-mono', name: 'Tagline Mono', group: 'clean', base: 'monospace', wrap: ['[ ', ' ]'], best: 'Gaming tags', note: 'Typewriter-style monospace inside square brackets.' },
    { id: 'terminal-freak', name: 'Terminal Freak', group: 'clean', base: 'monospace', wrap: ['> ', '_'], best: 'Chat & code jokes', note: 'Monospace text styled like a command prompt waiting for input.' },
    { id: 'receipt-wide', name: 'Receipt Wide', group: 'clean', base: 'fullwidth', sep: ' ', best: 'Receipt jokes', note: 'Fullwidth letters spaced apart like a printed receipt line.' },
    { id: 'broadcast-bold', name: 'Broadcast Bold', group: 'clean', base: 'sansBold', upper: true, best: 'Headlines', note: 'Straightforward bold Unicode capitals with no decoration.' },
    { id: 'double-clean', name: 'Double Clean', group: 'clean', base: 'doubleStruck', best: 'Math notes', note: 'Lowercase double-struck letters with a clean outline look.' },
    { id: 'bracket-loud', name: 'Bracket Loud', group: 'clean', base: 'sansBold', wrap: ['【 ', ' 】'], best: 'Titles', note: 'Bold sans text inside thick square lenticular brackets.' },

    /* Freak Lab Originals */
    { id: 'lab-orchid-static', name: 'Orchid Static', group: 'lab', lab: true, base: 'scriptBold', wrap: ['⟡ ', ' ⟡'], markSets: [[M.TILDE_BELOW], [M.DOT_BELOW], [M.RING_BELOW], [M.TILDE_BELOW, M.DOT_ABOVE], [M.DOT_BELOW, M.RING_ABOVE], [M.RING_BELOW, M.ACUTE]], best: 'Signature lines', note: 'Bold script + shifting lower mark or marked pair + diamond frame.' },
    { id: 'lab-bruise-bloom', name: 'Bruise Bloom', group: 'lab', lab: true, base: 'serifBoldItalic', wrap: ['⊹ ', ' ⊹'], markSets: [[M.RING_BELOW], [M.RING_ABOVE], [M.DOT_BELOW], [M.DOT_ABOVE], [M.DIAERESIS], [M.TILDE_BELOW]], best: 'Album titles', note: 'Bold italic serif + one shifting ring, dot or diaeresis + four-point star frame.' },
    { id: 'lab-hexed-lace', name: 'Hexed Lace', group: 'lab', lab: true, base: 'fraktur', sep: '⋆', markSets: [[M.RING_ABOVE], [M.DOT_ABOVE], [M.LOW_LINE], [M.DIAERESIS], [M.TILDE_BELOW], [M.DOT_BELOW]], best: 'Display-only headers', note: 'Blackletter + star separators + one shifting mark layer.' },
    { id: 'lab-ransom-rat', name: 'Ransom Rat', group: 'lab', lab: true, type: 'ransom', best: 'Meme titles', note: 'Six Unicode alphabets cut together per letter on a seeded pattern.' },
    { id: 'lab-cursed-halo', name: 'Cursed Halo', group: 'lab', lab: true, base: 'serifBold', upper: true, wrap: ['◯ ', ' ◯'], markSets: [[M.OVERLINE, M.RING_BELOW], [M.LOW_LINE, M.DOT_ABOVE], [M.GRAVE, M.TILDE_BELOW], [M.DIAERESIS, M.RING_BELOW], [M.OVERLINE, M.DOT_BELOW], [M.LOW_LINE, M.TILDE_BELOW]], best: 'Display-only titles', note: 'Bold serif capitals + paired overhead and underhead marks + circle frame.' },
    { id: 'lab-velvet-riot', name: 'Velvet Riot', group: 'lab', lab: true, base: 'scriptBold', upper: true, wrap: ['⟦ ', ' ⟧'], markSets: [[M.LOW_LINE], [M.TILDE_BELOW], [M.DOT_BELOW], [M.DOT_ABOVE], [M.RING_BELOW], [M.LOW_LINE, M.DOT_ABOVE]], best: 'Zine covers', note: 'Bold script capitals + shifting lower mark or marked pair + lenticular frame.' },
    { id: 'lab-ghost-signal', name: 'Ghost Signal', group: 'lab', lab: true, base: 'sansBoldItalic', wrap: ['⌁ ', ' ⌁'], scatter: [M.ACUTE, M.GRAVE, M.DOT_ABOVE, M.TILDE_BELOW, M.DOT_BELOW, M.RING_ABOVE], best: 'Display-only captions', note: 'Bold sans italic + scattered seeded marks + zigzag frame.' },
    { id: 'lab-final-boss', name: 'Final Boss', group: 'lab', lab: true, base: 'doubleStruck', upper: true, sep: '▸', wrap: ['⟪ ', ' ⟫'], best: 'Leaderboard names', note: 'Double-struck capitals + arrow separators + double angle frame.' }
  ];

  const BY_ID = {};
  RECIPES.forEach(recipe => { BY_ID[recipe.id] = recipe; });

  /* ---------- Rendering and fit ---------- */

  function seeded(recipe) {
    return !!(recipe && (recipe.markSets || recipe.scatter || recipe.type === 'ransom'));
  }

  function transform(id, text, seed) {
    const recipe = BY_ID[id];
    const input = String(text == null ? '' : text);
    if (!recipe) return input;
    if (!input.trim()) return '';
    const roll = (Number.isFinite(Number(seed)) ? Math.abs(Math.trunc(Number(seed))) : 0) % SEED_COUNT;
    if (recipe.type === 'ransom') return ransom(input, roll);
    let out = input;
    if (recipe.upper) out = out.toUpperCase();
    else if (recipe.lower) out = out.toLowerCase();
    out = applyBase(out, recipe.base);
    if (recipe.scatter) {
      out = addScatter(out, recipe.scatter, roll);
    } else {
      const marks = recipe.markSets ? recipe.markSets[roll % recipe.markSets.length] : recipe.marks;
      if (marks && marks.length) out = addMarks(out, marks);
    }
    if (recipe.sep) out = joinChars(out, recipe.sep);
    if (recipe.wrap) out = recipe.wrap[0] + out + recipe.wrap[1];
    return out;
  }

  function classicFreaky(text) {
    const input = String(text == null ? '' : text);
    return input.trim() ? applyBase(input, 'scriptBold') : '';
  }

  function spacedFreaky(text) {
    const base = classicFreaky(text);
    return base ? joinChars(base, ' ') : '';
  }

  function nonSpaceCount(value) {
    return Array.from(String(value)).filter(ch => !/\s/.test(ch)).length;
  }

  function fitFor(id, input, output) {
    const recipe = BY_ID[id];
    const raw = String(input == null ? '' : input);
    if (!recipe || !raw.trim()) {
      return { level: 0, label: 'Waiting for text', percent: 0, hint: 'Type something to measure a style.' };
    }
    const result = output == null ? transform(id, raw, 0) : String(output);
    const inLen = nonSpaceCount(raw) || 1;
    const outLen = nonSpaceCount(result);
    let score;
    if (recipe.type === 'ransom') score = 1.15;
    else score = outLen / inLen;
    if (recipe.base === 'fullwidth') score += 0.55;
    if (recipe.sep && /^\s+$/.test(recipe.sep)) score += 0.85;

    if (score <= 1.6) {
      return {
        level: 1, label: 'Chat-safe', score: Number(score.toFixed(2)),
        percent: Math.max(18, Math.min(42, Math.round(score / 1.6 * 42))),
        hint: 'Fits DMs, bios and comments at this length.'
      };
    }
    if (score <= 2.9) {
      return {
        level: 2, label: 'Bio-tight', score: Number(score.toFixed(2)),
        percent: 50 + Math.round((score - 1.6) / 1.3 * 32),
        hint: 'Better for short bios, captions and tags; give it room.'
      };
    }
    return {
      level: 3, label: 'Display-only', score: Number(score.toFixed(2)),
      percent: Math.min(98, 88 + Math.round((score - 2.9) * 2)),
      hint: 'Dense or wide: use it for short titles and display names.'
    };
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
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    if (root.dataset.flReady === '1') return;
    root.dataset.flReady = '1';

    const $ = selector => document.querySelector(selector);
    const $$ = selector => Array.from(document.querySelectorAll(selector));
    const workbenchInput = $('[data-fl-input]');
    const inputs = $$('[data-fl-input], [data-fl-hero-input]');
    if (!workbenchInput) return;

    const counts = $$('[data-fl-count]');
    const statusEl = $('[data-fl-status]');
    const outClassics = $$('[data-fl-hero-classic]');
    const outSpaceds = $$('[data-fl-hero-spaced]');
    const heroCopyBtns = $$('[data-fl-hero-copy]');
    const themeColor = document.querySelector('meta[name="theme-color"]');
    const tabs = $$('[data-fl-tab]');
    const panels = $$('[data-fl-panel]');
    const tabList = $('.fl-tabs');
    const fitBox = $('[data-fl-fit-box]');
    const fitStyleSel = $('[data-fl-fit-style]');
    const styleSel = $('[data-fl-style-select]');
    const fitLabel = $('[data-fl-fit-label]');
    const fitStyleName = $('[data-fl-fit-style-name]');
    const fitBar = $('[data-fl-fit-bar]');
    const fitHint = $('[data-fl-fit-hint]');
    const fitTrack = $('[data-fl-fit-track]');
    const surfaceBtns = $$('[data-fl-surface-btn]');
    const panes = $$('[data-fl-pane]');
    const surfaceTexts = $$('[data-fl-surface-text]');
    const pinCount = $('[data-fl-pin-count]');
    const pinEmpty = $('[data-fl-pin-empty]');
    const pinList = $('[data-fl-pin-list]');
    const copyPinsBtn = $('[data-fl-copy-pins]');
    const clearPinsBtn = $('[data-fl-clear-pins]');
    const themeBtn = $('[data-fl-theme]');
    const themeLabel = $('[data-fl-theme-label]');
    const themeIcon = $('[data-fl-theme-icon]');
    const rerollBtn = $('[data-fl-reroll]');

    const cardRefs = $$('[data-fl-card]').map(card => ({
      id: card.dataset.flCard,
      root: card,
      out: card.querySelector('[data-fl-output]'),
      fit: card.querySelector('[data-fl-fit]'),
      copy: card.querySelector('[data-fl-copy]'),
      pin: card.querySelector('[data-fl-pin]')
    })).filter(card => !!BY_ID[card.id]);

    function loadPins() {
      try {
        const parsed = JSON.parse(readStore('pins', '[]'));
        if (!Array.isArray(parsed)) return [];
        return parsed.filter((id, index, list) => BY_ID[id] && list.indexOf(id) === index).slice(0, MAX_PINS);
      } catch (error) {
        return [];
      }
    }

    const validSurface = ['chat', 'bio', 'game', 'title'];
    const validGroup = GROUPS.some(group => group.id === readStore('group', '')) ? readStore('group', '') : 'viral';
    const savedStyle = readStore('style', '');
    const savedSurface = readStore('surface', 'chat');
    const state = {
      text: workbenchInput.value || 'freaky',
      seed: 0,
      pins: loadPins(),
      measureStyle: BY_ID[savedStyle] ? savedStyle : 'classic-freaky',
      group: validGroup,
      surface: validSurface.includes(savedSurface) ? savedSurface : 'chat'
    };

    /* ---------- Small UI helpers ---------- */

    let statusTimer = 0;
    const flashTimers = new WeakMap();

    function setStatus(message) {
      if (!statusEl) return;
      statusEl.textContent = message;
      statusEl.classList.add('is-on');
      window.clearTimeout(statusTimer);
      statusTimer = window.setTimeout(() => statusEl.classList.remove('is-on'), 3400);
    }

    function flashButton(button) {
      if (!button) return;
      if (!button.dataset.flLabel) button.dataset.flLabel = button.textContent;
      button.textContent = 'Copied';
      button.classList.add('is-copied');
      window.clearTimeout(flashTimers.get(button));
      flashTimers.set(button, window.setTimeout(() => {
        button.textContent = button.dataset.flLabel || 'Copy';
        button.classList.remove('is-copied');
      }, 1400));
    }

    function fallbackCopy(value) {
      const area = document.createElement('textarea');
      area.value = value;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.left = '-9999px';
      area.style.top = '0';
      document.body.appendChild(area);
      area.select();
      area.setSelectionRange(0, area.value.length);
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (error) { ok = false; }
      area.remove();
      return ok;
    }

    function copyValue(value, successMessage) {
      if (!value) {
        setStatus('Type something first, then copy.');
        return Promise.resolve(false);
      }
      const done = () => { setStatus(successMessage); return true; };
      const failed = () => { setStatus('Copy was blocked by the browser. Select the output and copy it by hand.'); return false; };
      if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(value).then(done, () => (fallbackCopy(value) ? done() : failed()));
      }
      return Promise.resolve(fallbackCopy(value) ? done() : failed());
    }

    /* ---------- Rendering ---------- */

    function updateCounts() {
      const length = Array.from(state.text).length;
      counts.forEach(el => { el.textContent = length + ' / ' + MAX_CHARS + ' characters'; });
    }

    function renderCards() {
      cardRefs.forEach(card => {
        const out = transform(card.id, state.text, state.seed);
        const fit = fitFor(card.id, state.text, out);
        if (card.out) card.out.textContent = out || '—';
        if (card.fit) {
          card.fit.textContent = fit.label;
          card.fit.dataset.level = String(fit.level);
        }
        if (card.copy) card.copy.disabled = !out.trim();
      });
    }

    function renderHero() {
      const classic = classicFreaky(state.text);
      const spaced = spacedFreaky(state.text);
      outClassics.forEach(el => { el.textContent = classic || '—'; });
      outSpaceds.forEach(el => { el.textContent = spaced || '—'; });
      heroCopyBtns.forEach(btn => { btn.disabled = !classic.trim(); });
    }

    function renderFit() {
      const recipe = BY_ID[state.measureStyle];
      const out = transform(state.measureStyle, state.text, state.seed);
      const fit = fitFor(state.measureStyle, state.text, out);
      if (fitBox) fitBox.dataset.level = String(fit.level);
      if (fitLabel) fitLabel.textContent = fit.label;
      if (fitStyleName) fitStyleName.textContent = recipe.name;
      if (fitBar) fitBar.style.width = fit.percent + '%';
      if (fitHint) fitHint.textContent = fit.hint;
      if (fitTrack) {
        fitTrack.setAttribute('aria-valuenow', String(fit.level));
        fitTrack.setAttribute('aria-valuetext', fit.label + ' for ' + recipe.name);
        fitTrack.setAttribute('aria-label', 'Fit meter for ' + recipe.name);
      }
      if (fitStyleSel && fitStyleSel.value !== state.measureStyle) fitStyleSel.value = state.measureStyle;
    }

    function renderSurface() {
      const out = transform(state.measureStyle, state.text, state.seed) || '—';
      surfaceTexts.forEach(el => { el.textContent = out; });
      surfaceBtns.forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn.dataset.flSurfaceBtn === state.surface));
      });
      panes.forEach(pane => { pane.hidden = pane.dataset.flPane !== state.surface; });
      if (styleSel && styleSel.value !== state.measureStyle) styleSel.value = state.measureStyle;
    }

    function syncPinButtons() {
      cardRefs.forEach(card => {
        if (!card.pin) return;
        const name = BY_ID[card.id].name;
        const pinned = state.pins.indexOf(card.id) !== -1;
        card.pin.setAttribute('aria-pressed', String(pinned));
        card.pin.textContent = pinned ? 'Pinned' : 'Pin';
        card.pin.setAttribute('aria-label', pinned ? 'Remove ' + name + ' from Freak Kit' : 'Pin ' + name + ' to Freak Kit');
        if (card.root) card.root.classList.toggle('is-pinned', pinned);
      });
    }

    function renderPins() {
      if (pinCount) pinCount.textContent = state.pins.length + ' / ' + MAX_PINS;
      if (pinEmpty) pinEmpty.hidden = state.pins.length > 0;
      if (pinList) {
        pinList.hidden = state.pins.length === 0;
        pinList.textContent = '';
        state.pins.forEach(id => {
          const recipe = BY_ID[id];
          const out = transform(id, state.text, state.seed) || '—';
          const item = document.createElement('li');
          item.className = 'fl-pin-item';

          const top = document.createElement('div');
          top.className = 'fl-pin-top';
          const name = document.createElement('span');
          name.className = 'fl-pin-name';
          name.textContent = recipe.name;
          const copyBtn = document.createElement('button');
          copyBtn.type = 'button';
          copyBtn.className = 'fl-mini';
          copyBtn.dataset.flPinCopy = id;
          copyBtn.textContent = 'Copy';
          copyBtn.disabled = !state.text.trim();
          copyBtn.setAttribute('aria-label', 'Copy ' + recipe.name + ' from Freak Kit');
          const removeBtn = document.createElement('button');
          removeBtn.type = 'button';
          removeBtn.className = 'fl-mini fl-mini-quiet';
          removeBtn.dataset.flPinRemove = id;
          removeBtn.textContent = 'Remove';
          removeBtn.setAttribute('aria-label', 'Remove ' + recipe.name + ' from Freak Kit');
          top.append(name, copyBtn, removeBtn);

          const line = document.createElement('p');
          line.className = 'fl-pin-out';
          line.textContent = out;
          item.append(top, line);
          pinList.appendChild(item);
        });
      }
      if (copyPinsBtn) copyPinsBtn.disabled = state.pins.length === 0 || !state.text.trim();
      if (clearPinsBtn) clearPinsBtn.disabled = state.pins.length === 0;
    }

    function renderAll() {
      updateCounts();
      renderHero();
      renderCards();
      renderFit();
      renderPins();
      renderSurface();
    }

    /* ---------- Events ---------- */

    function setText(value, source) {
      let next = String(value == null ? '' : value);
      const chars = Array.from(next);
      if (chars.length > MAX_CHARS) next = chars.slice(0, MAX_CHARS).join('');
      state.text = next;
      inputs.forEach(input => { if (input !== source && input.value !== next) input.value = next; });
      if (source && source.value !== next) source.value = next;
      renderAll();
    }

    inputs.forEach(input => {
      input.value = state.text;
      input.addEventListener('input', () => setText(input.value, input));
    });

    $$('[data-fl-example]').forEach(button => {
      button.addEventListener('click', () => {
        const phrase = button.dataset.flExample || 'freaky';
        setText(phrase, null);
        setStatus('Loaded “' + phrase + '” into the bench.');
      });
    });

    $$('[data-fl-reset]').forEach(button => {
      button.addEventListener('click', () => {
        setText('freaky', null);
        setStatus('Reset to the sample word “freaky”.');
      });
    });

    if (rerollBtn) {
      rerollBtn.addEventListener('click', () => {
        state.seed = (state.seed + 1) % SEED_COUNT;
        renderAll();
        setStatus('Re-rolled marks for ' + RECIPES.filter(seeded).length + ' seeded styles (roll ' + (state.seed + 1) + ' of ' + SEED_COUNT + ').');
      });
    }

    function activateTab(group, moveFocus) {
      if (!GROUPS.some(item => item.id === group)) return;
      state.group = group;
      tabs.forEach(tab => {
        const selected = tab.dataset.flTab === group;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        if (selected && moveFocus) tab.focus();
      });
      panels.forEach(panel => { panel.hidden = panel.dataset.flPanel !== group; });
      writeStore('group', group);
    }

    tabs.forEach(tab => tab.addEventListener('click', () => activateTab(tab.dataset.flTab, false)));
    if (tabList) {
      tabList.addEventListener('keydown', event => {
        const current = tabs.findIndex(tab => tab.dataset.flTab === state.group);
        if (current < 0) return;
        let next = current;
        if (event.key === 'ArrowRight') next = (current + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault();
        activateTab(tabs[next].dataset.flTab, true);
      });
    }

    function setMeasureStyle(id, persist) {
      if (!BY_ID[id]) return;
      state.measureStyle = id;
      if (fitStyleSel) fitStyleSel.value = id;
      if (styleSel) styleSel.value = id;
      if (persist !== false) writeStore('style', id);
      renderFit();
      renderSurface();
    }

    if (fitStyleSel) fitStyleSel.addEventListener('change', () => setMeasureStyle(fitStyleSel.value));
    if (styleSel) styleSel.addEventListener('change', () => setMeasureStyle(styleSel.value));

    surfaceBtns.forEach(button => {
      button.addEventListener('click', () => {
        const next = button.dataset.flSurfaceBtn;
        if (!validSurface.includes(next)) return;
        state.surface = next;
        writeStore('surface', next);
        renderSurface();
      });
    });

    function togglePin(id) {
      if (!BY_ID[id]) return;
      const index = state.pins.indexOf(id);
      if (index !== -1) {
        state.pins.splice(index, 1);
        writeStore('pins', JSON.stringify(state.pins));
        syncPinButtons();
        renderPins();
        setStatus('Removed ' + BY_ID[id].name + ' from Freak Kit.');
        return;
      }
      if (state.pins.length >= MAX_PINS) {
        setStatus('Freak Kit is full (3). Remove one style before pinning another.');
        return;
      }
      state.pins.push(id);
      writeStore('pins', JSON.stringify(state.pins));
      syncPinButtons();
      renderPins();
      setStatus('Pinned ' + BY_ID[id].name + ' to Freak Kit.');
    }

    if (pinList) {
      pinList.addEventListener('click', event => {
        const target = event.target instanceof Element ? event.target.closest('button') : null;
        if (!target) return;
        const copyId = target.dataset.flPinCopy;
        const removeId = target.dataset.flPinRemove;
        if (copyId && BY_ID[copyId]) {
          copyValue(transform(copyId, state.text, state.seed), 'Copied ' + BY_ID[copyId].name + ' from Freak Kit.')
            .then(ok => { if (ok) flashButton(target); });
        } else if (removeId) {
          togglePin(removeId);
        }
      });
    }

    if (copyPinsBtn) {
      copyPinsBtn.addEventListener('click', () => {
        if (!state.text.trim()) { setStatus('Type something first, then copy.'); return; }
        if (!state.pins.length) { setStatus('Pin up to three styles first.'); return; }
        const lines = state.pins.map(id => BY_ID[id].name + ': ' + transform(id, state.text, state.seed));
        copyValue(lines.join('\n'), 'Copied ' + lines.length + ' pinned style' + (lines.length === 1 ? '' : 's') + ' from Freak Kit.');
      });
    }

    if (clearPinsBtn) {
      clearPinsBtn.addEventListener('click', () => {
        if (!state.pins.length) return;
        state.pins = [];
        writeStore('pins', '[]');
        syncPinButtons();
        renderPins();
        setStatus('Cleared the Freak Kit.');
      });
    }

    cardRefs.forEach(card => {
      if (card.copy) {
        card.copy.addEventListener('click', () => {
          const out = transform(card.id, state.text, state.seed);
          copyValue(out, 'Copied ' + BY_ID[card.id].name + '.').then(ok => { if (ok) flashButton(card.copy); });
        });
      }
      if (card.pin) card.pin.addEventListener('click', () => togglePin(card.id));
    });

    heroCopyBtns.forEach(button => {
      button.addEventListener('click', () => {
        const isSpaced = button.dataset.flHeroCopy === 'spaced-freaky';
        const value = isSpaced ? spacedFreaky(state.text) : classicFreaky(state.text);
        copyValue(value, 'Copied ' + (isSpaced ? 'Spaced Freaky' : 'Classic Freaky') + '.').then(ok => { if (ok) flashButton(button); });
      });
    });

    function applyTheme(theme, persist) {
      const next = theme === 'light' ? 'light' : 'dark';
      root.dataset.theme = next;
      if (themeColor) themeColor.setAttribute('content', next === 'light' ? '#FBF5EE' : '#0E0914');
      if (themeLabel) themeLabel.textContent = next === 'dark' ? 'Lights on' : 'Lights off';
      if (themeIcon) themeIcon.textContent = next === 'dark' ? '☀' : '☾';
      if (themeBtn) themeBtn.setAttribute('aria-label', next === 'dark' ? 'Switch to light Milk Paper theme' : 'Switch to dark Bruised Orchid theme');
      if (persist) writeStore('theme', next);
    }

    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        applyTheme(root.dataset.theme === 'light' ? 'dark' : 'light', true);
      });
    }
    applyTheme(readStore('theme', '') === 'light' ? 'light' : 'dark', false);

    const spotlight = $('[data-fl-spotlight]');
    if (spotlight && typeof window.matchMedia === 'function') {
      const finePointer = window.matchMedia('(pointer: fine)');
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
      let pointerX = 0;
      let pointerY = 0;
      let frame = 0;
      const paintSpotlight = () => {
        frame = 0;
        spotlight.style.setProperty('--fl-mx', pointerX + 'px');
        spotlight.style.setProperty('--fl-my', pointerY + 'px');
        spotlight.classList.add('is-live');
      };
      window.addEventListener('pointermove', event => {
        if (event.pointerType && event.pointerType !== 'mouse') return;
        if (!finePointer.matches || reducedMotion.matches) return;
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (!frame) frame = window.requestAnimationFrame(paintSpotlight);
      }, { passive: true });
      const stopSpotlight = () => spotlight.classList.remove('is-live');
      if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) stopSpotlight(); });
      if (finePointer.addEventListener) finePointer.addEventListener('change', () => { if (!finePointer.matches) stopSpotlight(); });
    }

    syncPinButtons();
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
    SEED_COUNT,
    M,
    GROUPS,
    RECIPES,
    BY_ID,
    transform,
    classicFreaky,
    spacedFreaky,
    fitFor,
    isSeeded: seeded,
    clusters,
    initWorkbench
  };
});
