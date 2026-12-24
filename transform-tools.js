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

  /* ---------- Phase 3D: style maps and shared helpers ---------- */

  /* Each style is 26 capitals + 26 lowercase letters. Reserved holes in Mathematical
     Alphanumeric Symbols are filled from the Letterlike Symbols block (e.g. ℎ, ℬ, ℭ). */
  const STYLE_SRC = {
    serifItalic: ['\u{1D434}\u{1D435}\u{1D436}\u{1D437}\u{1D438}\u{1D439}\u{1D43A}\u{1D43B}\u{1D43C}\u{1D43D}\u{1D43E}\u{1D43F}\u{1D440}\u{1D441}\u{1D442}\u{1D443}\u{1D444}\u{1D445}\u{1D446}\u{1D447}\u{1D448}\u{1D449}\u{1D44A}\u{1D44B}\u{1D44C}\u{1D44D}', '\u{1D44E}\u{1D44F}\u{1D450}\u{1D451}\u{1D452}\u{1D453}\u{1D454}\u{210E}\u{1D456}\u{1D457}\u{1D458}\u{1D459}\u{1D45A}\u{1D45B}\u{1D45C}\u{1D45D}\u{1D45E}\u{1D45F}\u{1D460}\u{1D461}\u{1D462}\u{1D463}\u{1D464}\u{1D465}\u{1D466}\u{1D467}'],
    serifBoldItalic: ['\u{1D468}\u{1D469}\u{1D46A}\u{1D46B}\u{1D46C}\u{1D46D}\u{1D46E}\u{1D46F}\u{1D470}\u{1D471}\u{1D472}\u{1D473}\u{1D474}\u{1D475}\u{1D476}\u{1D477}\u{1D478}\u{1D479}\u{1D47A}\u{1D47B}\u{1D47C}\u{1D47D}\u{1D47E}\u{1D47F}\u{1D480}\u{1D481}', '\u{1D482}\u{1D483}\u{1D484}\u{1D485}\u{1D486}\u{1D487}\u{1D488}\u{1D489}\u{1D48A}\u{1D48B}\u{1D48C}\u{1D48D}\u{1D48E}\u{1D48F}\u{1D490}\u{1D491}\u{1D492}\u{1D493}\u{1D494}\u{1D495}\u{1D496}\u{1D497}\u{1D498}\u{1D499}\u{1D49A}\u{1D49B}'],
    serifBold: ['\u{1D400}\u{1D401}\u{1D402}\u{1D403}\u{1D404}\u{1D405}\u{1D406}\u{1D407}\u{1D408}\u{1D409}\u{1D40A}\u{1D40B}\u{1D40C}\u{1D40D}\u{1D40E}\u{1D40F}\u{1D410}\u{1D411}\u{1D412}\u{1D413}\u{1D414}\u{1D415}\u{1D416}\u{1D417}\u{1D418}\u{1D419}', '\u{1D41A}\u{1D41B}\u{1D41C}\u{1D41D}\u{1D41E}\u{1D41F}\u{1D420}\u{1D421}\u{1D422}\u{1D423}\u{1D424}\u{1D425}\u{1D426}\u{1D427}\u{1D428}\u{1D429}\u{1D42A}\u{1D42B}\u{1D42C}\u{1D42D}\u{1D42E}\u{1D42F}\u{1D430}\u{1D431}\u{1D432}\u{1D433}'],
    script: ['\u{1D49C}\u{212C}\u{1D49E}\u{1D49F}\u{2130}\u{2131}\u{1D4A2}\u{210B}\u{2110}\u{1D4A5}\u{1D4A6}\u{2112}\u{2133}\u{1D4A9}\u{1D4AA}\u{1D4AB}\u{1D4AC}\u{211B}\u{1D4AE}\u{1D4AF}\u{1D4B0}\u{1D4B1}\u{1D4B2}\u{1D4B3}\u{1D4B4}\u{1D4B5}', '\u{1D4B6}\u{1D4B7}\u{1D4B8}\u{1D4B9}\u{212F}\u{1D4BB}\u{210A}\u{1D4BD}\u{1D4BE}\u{1D4BF}\u{1D4C0}\u{1D4C1}\u{1D4C2}\u{1D4C3}\u{2134}\u{1D4C5}\u{1D4C6}\u{1D4C7}\u{1D4C8}\u{1D4C9}\u{1D4CA}\u{1D4CB}\u{1D4CC}\u{1D4CD}\u{1D4CE}\u{1D4CF}'],
    scriptBold: ['\u{1D4D0}\u{1D4D1}\u{1D4D2}\u{1D4D3}\u{1D4D4}\u{1D4D5}\u{1D4D6}\u{1D4D7}\u{1D4D8}\u{1D4D9}\u{1D4DA}\u{1D4DB}\u{1D4DC}\u{1D4DD}\u{1D4DE}\u{1D4DF}\u{1D4E0}\u{1D4E1}\u{1D4E2}\u{1D4E3}\u{1D4E4}\u{1D4E5}\u{1D4E6}\u{1D4E7}\u{1D4E8}\u{1D4E9}', '\u{1D4EA}\u{1D4EB}\u{1D4EC}\u{1D4ED}\u{1D4EE}\u{1D4EF}\u{1D4F0}\u{1D4F1}\u{1D4F2}\u{1D4F3}\u{1D4F4}\u{1D4F5}\u{1D4F6}\u{1D4F7}\u{1D4F8}\u{1D4F9}\u{1D4FA}\u{1D4FB}\u{1D4FC}\u{1D4FD}\u{1D4FE}\u{1D4FF}\u{1D500}\u{1D501}\u{1D502}\u{1D503}'],
    sansItalic: ['\u{1D608}\u{1D609}\u{1D60A}\u{1D60B}\u{1D60C}\u{1D60D}\u{1D60E}\u{1D60F}\u{1D610}\u{1D611}\u{1D612}\u{1D613}\u{1D614}\u{1D615}\u{1D616}\u{1D617}\u{1D618}\u{1D619}\u{1D61A}\u{1D61B}\u{1D61C}\u{1D61D}\u{1D61E}\u{1D61F}\u{1D620}\u{1D621}', '\u{1D622}\u{1D623}\u{1D624}\u{1D625}\u{1D626}\u{1D627}\u{1D628}\u{1D629}\u{1D62A}\u{1D62B}\u{1D62C}\u{1D62D}\u{1D62E}\u{1D62F}\u{1D630}\u{1D631}\u{1D632}\u{1D633}\u{1D634}\u{1D635}\u{1D636}\u{1D637}\u{1D638}\u{1D639}\u{1D63A}\u{1D63B}'],
    sansBold: ['\u{1D5D4}\u{1D5D5}\u{1D5D6}\u{1D5D7}\u{1D5D8}\u{1D5D9}\u{1D5DA}\u{1D5DB}\u{1D5DC}\u{1D5DD}\u{1D5DE}\u{1D5DF}\u{1D5E0}\u{1D5E1}\u{1D5E2}\u{1D5E3}\u{1D5E4}\u{1D5E5}\u{1D5E6}\u{1D5E7}\u{1D5E8}\u{1D5E9}\u{1D5EA}\u{1D5EB}\u{1D5EC}\u{1D5ED}', '\u{1D5EE}\u{1D5EF}\u{1D5F0}\u{1D5F1}\u{1D5F2}\u{1D5F3}\u{1D5F4}\u{1D5F5}\u{1D5F6}\u{1D5F7}\u{1D5F8}\u{1D5F9}\u{1D5FA}\u{1D5FB}\u{1D5FC}\u{1D5FD}\u{1D5FE}\u{1D5FF}\u{1D600}\u{1D601}\u{1D602}\u{1D603}\u{1D604}\u{1D605}\u{1D606}\u{1D607}'],
    sansBoldItalic: ['\u{1D63C}\u{1D63D}\u{1D63E}\u{1D63F}\u{1D640}\u{1D641}\u{1D642}\u{1D643}\u{1D644}\u{1D645}\u{1D646}\u{1D647}\u{1D648}\u{1D649}\u{1D64A}\u{1D64B}\u{1D64C}\u{1D64D}\u{1D64E}\u{1D64F}\u{1D650}\u{1D651}\u{1D652}\u{1D653}\u{1D654}\u{1D655}', '\u{1D656}\u{1D657}\u{1D658}\u{1D659}\u{1D65A}\u{1D65B}\u{1D65C}\u{1D65D}\u{1D65E}\u{1D65F}\u{1D660}\u{1D661}\u{1D662}\u{1D663}\u{1D664}\u{1D665}\u{1D666}\u{1D667}\u{1D668}\u{1D669}\u{1D66A}\u{1D66B}\u{1D66C}\u{1D66D}\u{1D66E}\u{1D66F}'],
    doubleStruck: ['\u{1D538}\u{1D539}\u{2102}\u{1D53B}\u{1D53C}\u{1D53D}\u{1D53E}\u{210D}\u{1D540}\u{1D541}\u{1D542}\u{1D543}\u{1D544}\u{2115}\u{1D546}\u{2119}\u{211A}\u{211D}\u{1D54A}\u{1D54B}\u{1D54C}\u{1D54D}\u{1D54E}\u{1D54F}\u{1D550}\u{2124}', '\u{1D552}\u{1D553}\u{1D554}\u{1D555}\u{1D556}\u{1D557}\u{1D558}\u{1D559}\u{1D55A}\u{1D55B}\u{1D55C}\u{1D55D}\u{1D55E}\u{1D55F}\u{1D560}\u{1D561}\u{1D562}\u{1D563}\u{1D564}\u{1D565}\u{1D566}\u{1D567}\u{1D568}\u{1D569}\u{1D56A}\u{1D56B}'],
    fraktur: ['\u{1D504}\u{1D505}\u{212D}\u{1D507}\u{1D508}\u{1D509}\u{1D50A}\u{210C}\u{2111}\u{1D50D}\u{1D50E}\u{1D50F}\u{1D510}\u{1D511}\u{1D512}\u{1D513}\u{1D514}\u{211C}\u{1D516}\u{1D517}\u{1D518}\u{1D519}\u{1D51A}\u{1D51B}\u{1D51C}\u{2128}', '\u{1D51E}\u{1D51F}\u{1D520}\u{1D521}\u{1D522}\u{1D523}\u{1D524}\u{1D525}\u{1D526}\u{1D527}\u{1D528}\u{1D529}\u{1D52A}\u{1D52B}\u{1D52C}\u{1D52D}\u{1D52E}\u{1D52F}\u{1D530}\u{1D531}\u{1D532}\u{1D533}\u{1D534}\u{1D535}\u{1D536}\u{1D537}'],
    frakturBold: ['\u{1D56C}\u{1D56D}\u{1D56E}\u{1D56F}\u{1D570}\u{1D571}\u{1D572}\u{1D573}\u{1D574}\u{1D575}\u{1D576}\u{1D577}\u{1D578}\u{1D579}\u{1D57A}\u{1D57B}\u{1D57C}\u{1D57D}\u{1D57E}\u{1D57F}\u{1D580}\u{1D581}\u{1D582}\u{1D583}\u{1D584}\u{1D585}', '\u{1D586}\u{1D587}\u{1D588}\u{1D589}\u{1D58A}\u{1D58B}\u{1D58C}\u{1D58D}\u{1D58E}\u{1D58F}\u{1D590}\u{1D591}\u{1D592}\u{1D593}\u{1D594}\u{1D595}\u{1D596}\u{1D597}\u{1D598}\u{1D599}\u{1D59A}\u{1D59B}\u{1D59C}\u{1D59D}\u{1D59E}\u{1D59F}'],
    monospace: ['\u{1D670}\u{1D671}\u{1D672}\u{1D673}\u{1D674}\u{1D675}\u{1D676}\u{1D677}\u{1D678}\u{1D679}\u{1D67A}\u{1D67B}\u{1D67C}\u{1D67D}\u{1D67E}\u{1D67F}\u{1D680}\u{1D681}\u{1D682}\u{1D683}\u{1D684}\u{1D685}\u{1D686}\u{1D687}\u{1D688}\u{1D689}', '\u{1D68A}\u{1D68B}\u{1D68C}\u{1D68D}\u{1D68E}\u{1D68F}\u{1D690}\u{1D691}\u{1D692}\u{1D693}\u{1D694}\u{1D695}\u{1D696}\u{1D697}\u{1D698}\u{1D699}\u{1D69A}\u{1D69B}\u{1D69C}\u{1D69D}\u{1D69E}\u{1D69F}\u{1D6A0}\u{1D6A1}\u{1D6A2}\u{1D6A3}']
  };

  const DIGIT_SRC = {
    serifBold: '\u{1D7CE}\u{1D7CF}\u{1D7D0}\u{1D7D1}\u{1D7D2}\u{1D7D3}\u{1D7D4}\u{1D7D5}\u{1D7D6}\u{1D7D7}',
    doubleStruck: '\u{1D7D8}\u{1D7D9}\u{1D7DA}\u{1D7DB}\u{1D7DC}\u{1D7DD}\u{1D7DE}\u{1D7DF}\u{1D7E0}\u{1D7E1}',
    sansBold: '\u{1D7EC}\u{1D7ED}\u{1D7EE}\u{1D7EF}\u{1D7F0}\u{1D7F1}\u{1D7F2}\u{1D7F3}\u{1D7F4}\u{1D7F5}',
    monospace: '\u{1D7F6}\u{1D7F7}\u{1D7F8}\u{1D7F9}\u{1D7FA}\u{1D7FB}\u{1D7FC}\u{1D7FD}\u{1D7FE}\u{1D7FF}'
  };

  const STYLE_MAPS = {};
  Object.keys(STYLE_SRC).forEach(id => {
    const [upper, lower] = STYLE_SRC[id];
    const map = {};
    Array.from(upper).forEach((ch, i) => { map[String.fromCharCode(65 + i)] = ch; });
    Array.from(lower).forEach((ch, i) => { map[String.fromCharCode(97 + i)] = ch; });
    STYLE_MAPS[id] = map;
  });
  Object.keys(DIGIT_SRC).forEach(id => {
    Array.from(DIGIT_SRC[id]).forEach((ch, i) => { STYLE_MAPS[id][String.fromCharCode(48 + i)] = ch; });
  });

  function styleText(text, styleId) {
    const map = STYLE_MAPS[styleId];
    if (!map) return String(text);
    let out = '';
    for (const ch of Array.from(String(text))) {
      out += Object.prototype.hasOwnProperty.call(map, ch) ? map[ch] : ch;
    }
    return out;
  }

  /* Appends combining marks after each character. includeSpaces = true builds a continuous rule. */
  function addMarks(text, marks, includeSpaces) {
    let out = '';
    for (const ch of Array.from(String(text))) {
      if (ch === '\n' || ch === '\r') { out += ch; continue; }
      if (!includeSpaces && /\s/.test(ch)) { out += ch; continue; }
      out += ch + marks;
    }
    return out;
  }

  /* Joins the letters of each word with a separator, keeping spaces and line breaks in place. */
  function joinChars(text, sep) {
    return String(text).split('\n').map(line => line.split(/(\s+)/).map(part => (part === '' || /^\s+$/.test(part)) ? part : Array.from(part).join(sep)).join('')).join('\n');
  }

  function spaceWords(text, sep, wordGap) {
    return String(text).split('\n').map(line => line.trim().split(/\s+/).filter(Boolean).map(word => Array.from(word).join(sep)).join(wordGap)).join('\n');
  }

  /* ASCII 0x21-0x7E to Halfwidth and Fullwidth Forms (U+FF01-U+FF5E); space optionally to U+3000. */
  function toFullwidth(text, asciiSpace) {
    let out = '';
    for (const ch of Array.from(String(text))) {
      const cp = ch.codePointAt(0);
      if (cp === 0x20) out += asciiSpace ? ' ' : '\u3000';
      else if (cp >= 0x21 && cp <= 0x7E) out += String.fromCodePoint(cp + 0xFEE0);
      else out += ch;
    }
    return out;
  }

  /* ---------- Italic data ---------- */

  const ITALIC_BASES = [
    { id: 'serif', name: 'Serif Italic', style: 'serifItalic', desc: 'Classic book italic from the mathematical serif alphabet.' },
    { id: 'serif-bold', name: 'Bold Serif Italic', style: 'serifBoldItalic', desc: 'Heavier serif italic for headlines and names.' },
    { id: 'sans', name: 'Sans Italic', style: 'sansItalic', desc: 'Clean, even-width italic that stays legible on phone screens.' },
    { id: 'sans-bold', name: 'Bold Sans Italic', style: 'sansBoldItalic', desc: 'Thick slanted sans letters with strong contrast.' }
  ];

  const ITALIC_FINISHES = [
    { id: 'plain', name: 'Plain', best: 'Bios', note: 'The italic letters alone, with no frame or extra mark.' },
    { id: 'airy', name: 'Airy', best: 'Captions', note: 'A thin space between letters for a lighter, open line.' },
    { id: 'dotted', name: 'Dotted', best: 'Usernames', note: 'Middle dots sit between letters like a specimen strip.' },
    { id: 'star', name: 'Starred', best: 'Bios', note: 'Four-point stars frame both ends of the line.' },
    { id: 'bracket', name: 'Bracketed', best: 'Titles', note: 'Corner brackets wrap the italic line.' },
    { id: 'underline', name: 'Underlined', best: 'Notes', note: 'A continuous low line runs under every character.' },
    { id: 'strike', name: 'Struck', best: 'Drafts', note: 'A long stroke crosses the italic letters.' },
    { id: 'overline', name: 'Overlined', best: 'Headers', note: 'A continuous overline sits above the letters.' }
  ];

  const ITALIC_EXTRAS = [
    { id: 'script-plain', name: 'Script Letters', kind: 'script', style: 'script', best: 'Invitations', note: 'Calligraphic script letters with no frame.' },
    { id: 'script-bold', name: 'Bold Script', kind: 'script', style: 'scriptBold', best: 'Signatures', note: 'Heavier script for a signwritten, formal look.' },
    { id: 'markdown-star', name: 'Markdown * *', kind: 'wrap', pre: '*', post: '*', best: 'Discord & GitHub', note: 'Wraps your text as *text*. Discord and GitHub render asterisk emphasis as italic; WhatsApp uses asterisks for bold instead.' },
    { id: 'markdown-underscore', name: 'Markdown _ _', kind: 'wrap', pre: '_', post: '_', best: 'WhatsApp, Discord & Reddit', note: 'Wraps your text as _text_, which renders as italic in WhatsApp, Discord and Reddit Markdown.' }
  ];

  const ITALIC_GROUPS = [
    ...ITALIC_BASES.map(base => ({ id: base.id, name: base.name, desc: base.desc })),
    { id: 'extras', name: 'Extras & Markup', desc: 'Script alphabets and emphasis markup that apps render as italic.' }
  ];

  /* ---------- Underline data ---------- */

  const MARK = { LOW: 0x0332, DLOW: 0x0333, MACRON: 0x0331, DOT: 0x0323, RING: 0x0325, WAVE: 0x0330, OVER: 0x0305, DOVER: 0x033F, LONG: 0x0336, SLASH: 0x0338 };

  const UNDERLINE_GROUPS = [
    { id: 'solid', name: 'Solid Lines', desc: 'Continuous low lines, double lines and frames above and below.' },
    { id: 'pattern', name: 'Dashed, Dotted & Wavy', desc: 'Short bars, dots, rings and tilde waves under each letter.' },
    { id: 'frame', name: 'Over, Through & Frame', desc: 'Overlines and strokes that combine with the underline.' },
    { id: 'styled', name: 'Styled & Markup', desc: 'Underlined bold, italic and script letters, plus HTML and Discord markup.' }
  ];

  const UNDERLINE_TREATMENTS = [
    { id: 'line-all', group: 'solid', name: 'Single Line', kind: 'marks', marks: [MARK.LOW], all: true, best: 'Bios', note: 'One continuous low line under every character, spaces included.' },
    { id: 'line-word', group: 'solid', name: 'Word Underline', kind: 'marks', marks: [MARK.LOW], all: false, best: 'Captions', note: 'The low line stops at every word gap so gaps stay open.' },
    { id: 'double-all', group: 'solid', name: 'Double Line', kind: 'marks', marks: [MARK.DLOW], all: true, best: 'Headers', note: 'Double low line under every character for a heavier rule.' },
    { id: 'double-word', group: 'solid', name: 'Word Double Line', kind: 'marks', marks: [MARK.DLOW], all: false, best: 'Titles', note: 'Double low line applied per word, breaking cleanly at spaces.' },
    { id: 'layered-all', group: 'solid', name: 'Layered Line', kind: 'marks', marks: [MARK.LOW, MARK.DLOW], all: true, best: 'Bold labels', note: 'A low line plus a double low line stacked under each character.' },
    { id: 'layered-word', group: 'solid', name: 'Word Layered Line', kind: 'marks', marks: [MARK.LOW, MARK.DLOW], all: false, best: 'Sale tags', note: 'The layered two-mark underline applied per word.' },
    { id: 'frame-all', group: 'solid', name: 'Overline & Underline', kind: 'marks', marks: [MARK.OVER, MARK.LOW], all: true, best: 'Headers', note: 'A continuous overline and low line box the line top and bottom.' },
    { id: 'frame-word', group: 'solid', name: 'Word Frame', kind: 'marks', marks: [MARK.OVER, MARK.LOW], all: false, best: 'Captions', note: 'Overline and low line stop at each word gap.' },

    { id: 'dash-word', group: 'pattern', name: 'Dashed Underline', kind: 'marks', marks: [MARK.MACRON], all: false, best: 'Notes', note: 'Macron below each letter reads as short dashes under the word.' },
    { id: 'dash-all', group: 'pattern', name: 'Dashed Line', kind: 'marks', marks: [MARK.MACRON], all: true, best: 'Receipts', note: 'Short bars under every character, spaces included, for a broken rule.' },
    { id: 'dot-word', group: 'pattern', name: 'Dotted Underline', kind: 'marks', marks: [MARK.DOT], all: false, best: 'Bios', note: 'One dot below each letter for a light dotted rule.' },
    { id: 'dot-all', group: 'pattern', name: 'Dotted Line', kind: 'marks', marks: [MARK.DOT], all: true, best: 'Lists', note: 'A dot under every character, spaces included.' },
    { id: 'dot-double', group: 'pattern', name: 'Double Dot Underline', kind: 'marks', marks: [MARK.DOT, MARK.DOT], all: false, best: 'Captions', note: 'Two dots below each letter for a denser dotted rule.' },
    { id: 'ring-word', group: 'pattern', name: 'Ring Underline', kind: 'marks', marks: [MARK.RING], all: false, best: 'Cute notes', note: 'A small ring below each letter, like a row of bubbles.' },
    { id: 'wave-word', group: 'pattern', name: 'Wavy Underline', kind: 'marks', marks: [MARK.WAVE], all: false, best: 'Titles', note: 'A tilde below each letter gives a wavy editor-style underline.' },
    { id: 'wave-all', group: 'pattern', name: 'Wavy Line', kind: 'marks', marks: [MARK.WAVE], all: true, best: 'Captions', note: 'A continuous tilde wave under every character, spaces included.' },

    { id: 'over-all', group: 'frame', name: 'Overline', kind: 'marks', marks: [MARK.OVER], all: true, best: 'Headers', note: 'One continuous line above every character.' },
    { id: 'over-word', group: 'frame', name: 'Word Overline', kind: 'marks', marks: [MARK.OVER], all: false, best: 'Labels', note: 'The overline breaks at every word gap.' },
    { id: 'double-over-under', group: 'frame', name: 'Double Overline & Underline', kind: 'marks', marks: [MARK.DOVER, MARK.LOW], all: true, best: 'Banners', note: 'A double overline above and a low line below each character.' },
    { id: 'strike-under', group: 'frame', name: 'Strike & Underline', kind: 'marks', marks: [MARK.LONG, MARK.LOW], all: true, best: 'Drafts', note: 'A long stroke through the letters and a low line beneath them.' },
    { id: 'over-strike', group: 'frame', name: 'Overline & Strike', kind: 'marks', marks: [MARK.OVER, MARK.LONG], all: true, best: 'Proof marks', note: 'An overline above and a long stroke through each character.' },
    { id: 'slash-under', group: 'frame', name: 'Slash & Underline', kind: 'marks', marks: [MARK.SLASH, MARK.LOW], all: true, best: 'Sale tags', note: 'A forward slash through each letter with a low line below.' },
    { id: 'double-frame', group: 'frame', name: 'Double Frame', kind: 'marks', marks: [MARK.OVER, MARK.DLOW], all: true, best: 'Posters', note: 'An overline above and a double low line below the text.' },
    { id: 'proof-frame', group: 'frame', name: 'Proof Frame', kind: 'marks', marks: [MARK.OVER, MARK.LOW, MARK.LONG], all: true, best: 'Editorial', note: 'Overline, low line and long stroke in one stacked mark.' },

    { id: 'bold-line', group: 'styled', name: 'Bold Underlined', kind: 'marks', style: 'serifBold', marks: [MARK.LOW], all: true, best: 'Headlines', note: 'Bold serif letters from the math alphabet with a continuous low line.' },
    { id: 'italic-line', group: 'styled', name: 'Italic Underlined', kind: 'marks', style: 'serifItalic', marks: [MARK.LOW], all: true, best: 'Quotes', note: 'Serif italic letters with a continuous low line.' },
    { id: 'bold-italic-line', group: 'styled', name: 'Bold Italic Underlined', kind: 'marks', style: 'serifBoldItalic', marks: [MARK.LOW], all: true, best: 'Titles', note: 'Bold serif italic letters with a continuous low line.' },
    { id: 'script-line', group: 'styled', name: 'Script Underlined', kind: 'marks', style: 'script', marks: [MARK.LOW], all: true, best: 'Invitations', note: 'Calligraphic script letters with a continuous low line.' },
    { id: 'mono-line', group: 'styled', name: 'Monospace Underlined', kind: 'marks', style: 'monospace', marks: [MARK.LOW], all: true, best: 'Code notes', note: 'Typewriter monospace letters with a continuous low line.' },
    { id: 'html-u', group: 'styled', name: 'HTML <u>', kind: 'html', tag: 'u', best: 'Web pages', note: 'Wraps escaped text in <u>…</u>, the HTML underline element.' },
    { id: 'html-ins', group: 'styled', name: 'HTML <ins>', kind: 'html', tag: 'ins', best: 'Docs & CMS', note: 'Wraps escaped text in <ins>…</ins>, the HTML inserted-text element.' },
    { id: 'discord-underline', group: 'styled', name: 'Discord __', kind: 'wrap', pre: '__', post: '__', best: 'Discord chat', note: 'Wraps your text in double underscores: __text__. Renders underlined in Discord.' }
  ];

  /* ---------- Wide data ---------- */

  const WIDE_GROUPS = [
    { id: 'fullwidth', name: 'Fullwidth Basics', desc: 'Halfwidth ASCII letters swapped for fullwidth forms, with finishing marks.' },
    { id: 'spaced', name: 'Spaced Lettering', desc: 'Track letters apart with thin, hair, em, dot and star separators.' },
    { id: 'frames', name: 'Vaporwave Frames', desc: 'Fullwidth text wrapped in brackets, waves, stars and shade blocks.' },
    { id: 'signals', name: 'Signals & Chains', desc: 'Fullwidth letters chained with dots, stars, slashes and grids.' }
  ];

  const WIDE_TREATMENTS = [
    { id: 'wide-plain', group: 'fullwidth', name: 'Fullwidth', kind: 'fullwidth', space: false, best: 'Bios', note: 'Every ASCII letter and digit swapped for its fullwidth form; spaces become wide.' },
    { id: 'wide-ascii-space', group: 'fullwidth', name: 'Fullwidth · ASCII Spaces', kind: 'fullwidth', space: true, best: 'Captions', note: 'Fullwidth letters with ordinary spaces so words keep a normal gap.' },
    { id: 'wide-airy', group: 'fullwidth', name: 'Fullwidth · Spaced', kind: 'spaced', sep: '\u2009', gap: '\u3000', spacedFw: true, best: 'Usernames', note: 'Fullwidth letters opened up with hairline-thin spaces between them.' },
    { id: 'wide-dots', group: 'fullwidth', name: 'Fullwidth · Dots', kind: 'chain', sep: '·', fw: true, best: 'Titles', note: 'Fullwidth letters joined by ordinary middle dots.' },
    { id: 'wide-stars', group: 'fullwidth', name: 'Fullwidth · Stars', kind: 'chain', sep: '✧', fw: true, best: 'Bios', note: 'Fullwidth letters joined by four-point stars.' },
    { id: 'wide-underline', group: 'fullwidth', name: 'Fullwidth · Underlined', kind: 'marks', marks: [MARK.LOW], best: 'Headers', note: 'A continuous low line under the fullwidth text.' },
    { id: 'wide-overline', group: 'fullwidth', name: 'Fullwidth · Overlined', kind: 'marks', marks: [MARK.OVER], best: 'Banners', note: 'A continuous overline above the fullwidth text.' },
    { id: 'wide-strike', group: 'fullwidth', name: 'Fullwidth · Struck', kind: 'marks', marks: [MARK.LONG], best: 'Drafts', note: 'A long stroke through the fullwidth letters.' },

    { id: 'airy', group: 'spaced', name: 'Airy', kind: 'spaced', sep: '\u2009', gap: ' ', best: 'Captions', note: 'A thin space between letters keeps words readable at small sizes.' },
    { id: 'hairline', group: 'spaced', name: 'Hairline', kind: 'spaced', sep: '\u200A', gap: ' ', best: 'Bios', note: 'The lightest letter spacing, built from hair spaces inside each word.' },
    { id: 'tracked', group: 'spaced', name: 'Tracked', kind: 'spaced', sep: ' ', gap: '   ', best: 'Headings', note: 'A full space between letters and three between words for a runway-wide track.' },
    { id: 'em-spaced', group: 'spaced', name: 'Em Spaced', kind: 'spaced', sep: '\u2003', gap: ' ', best: 'Posters', note: 'An em space between letters gives a deliberate, poster-like rhythm.' },
    { id: 'dotted', group: 'spaced', name: 'Dotted', kind: 'chain', sep: '·', fw: false, best: 'Usernames', note: 'Middle dots between letters, with spaces kept between words.' },
    { id: 'bulleted', group: 'spaced', name: 'Bulleted', kind: 'chain', sep: '•', fw: false, best: 'Titles', note: 'Round bullets link the letters of each word.' },
    { id: 'starred', group: 'spaced', name: 'Starred', kind: 'chain', sep: '⋆', fw: false, best: 'Captions', note: 'Small stars sit between the letters.' },
    { id: 'tiled', group: 'spaced', name: 'Tilde Spaced', kind: 'chain', sep: '~', fw: false, best: 'Chat', note: 'Tildes link letters into a loose, hand-set line.' },

    { id: 'frame-lenticular', group: 'frames', name: 'Lenticular Frame', kind: 'frame', pre: '【', post: '】', best: 'Titles', note: 'Fullwidth text inside solid lenticular brackets.' },
    { id: 'frame-corner', group: 'frames', name: 'Corner Frame', kind: 'frame', pre: '『', post: '』', best: 'Headers', note: 'Fullwidth text inside white corner brackets.' },
    { id: 'frame-quote', group: 'frames', name: 'Quote Frame', kind: 'frame', pre: '「', post: '」', best: 'Captions', note: 'Fullwidth text inside corner quotes.' },
    { id: 'frame-angle', group: 'frames', name: 'Angle Frame', kind: 'frame', pre: '《', post: '》', best: 'Banners', note: 'Fullwidth text inside double angle brackets.' },
    { id: 'frame-wave', group: 'frames', name: 'Wave Frame', kind: 'frame', pre: '〜', post: '〜', best: 'Bios', note: 'Fullwidth text flanked by wave dashes.' },
    { id: 'frame-star', group: 'frames', name: 'Star Frame', kind: 'frame', pre: '✧ ', post: ' ✧', best: 'Usernames', note: 'Fullwidth text flanked by four-point stars.' },
    { id: 'frame-spark', group: 'frames', name: 'Sparkle Frame', kind: 'frame', pre: '✩ ', post: ' ✩', best: 'Captions', note: 'Fullwidth text flanked by five-point stars.' },
    { id: 'frame-shade', group: 'frames', name: 'Shaded Frame', kind: 'frame', pre: '░', post: '░', best: 'Posters', note: 'Fullwidth text framed by light shade blocks.' },

    { id: 'chain-dot', group: 'signals', name: 'Dot Chain', kind: 'chain', sep: '・', fw: true, best: 'Usernames', note: 'Fullwidth letters linked with fullwidth middle dots.' },
    { id: 'chain-star', group: 'signals', name: 'Star Chain', kind: 'chain', sep: '⋆', fw: true, best: 'Playlists', note: 'Fullwidth letters linked with stars.' },
    { id: 'chain-wave', group: 'signals', name: 'Wave Chain', kind: 'chain', sep: '～', fw: true, best: 'Bios', note: 'Fullwidth letters linked with fullwidth tildes.' },
    { id: 'chain-dash', group: 'signals', name: 'Dash Chain', kind: 'chain', sep: '－', fw: true, best: 'Headers', note: 'Fullwidth letters linked with fullwidth hyphens.' },
    { id: 'chain-slash', group: 'signals', name: 'Slash Chain', kind: 'chain', sep: '／', fw: true, best: 'Titles', note: 'Fullwidth letters linked with fullwidth solidus marks.' },
    { id: 'chain-plus', group: 'signals', name: 'Plus Chain', kind: 'chain', sep: '＋', fw: true, best: 'Chat', note: 'Fullwidth letters linked with plus signs.' },
    { id: 'chain-grid', group: 'signals', name: 'Grid Chain', kind: 'chain', sep: '░', fw: true, best: 'Posters', note: 'Fullwidth letters separated by shade blocks for a pixel-grid edge.' },
    { id: 'chain-flash', group: 'signals', name: 'Flash Chain', kind: 'chain', sep: '✦', fw: true, best: 'Captions', note: 'Fullwidth letters linked with black four-point stars.' }
  ];

  /* ---------- Aesthetic data ---------- */

  const AESTHETIC_VIBES = [
    { id: 'soft', name: 'Soft & Coquette', desc: 'Blush-paper scripts, serif italics and soft sans, dressed with hearts, ribbons and blossoms.' },
    { id: 'academia', name: 'Dark Academia', desc: 'Fraktur, roman bold, typewriter and blackboard styles with gilt stars and fleurons.' },
    { id: 'y2k', name: 'Y2K Pop', desc: 'Chunky sans, fullwidth screens and digital frames with slashes and pixel tags.' },
    { id: 'dreamy', name: 'Dreamy Celestial', desc: 'Bold scripts and fine italics wrapped in moons, stars, clouds and sparkles.' }
  ];

  const AESTHETIC_LOOKS = [
    { id: 'soft-script', group: 'soft', name: 'Pearl Script', base: 'script', pre: '', post: '', best: 'Bios', note: 'Classic calligraphy script with no frame — the soft aesthetic default.' },
    { id: 'soft-script-heart', group: 'soft', name: 'Heart Script', base: 'script', pre: '♡ ', post: ' ♡', best: 'Captions', note: 'Script letters flanked by hollow hearts.' },
    { id: 'soft-script-ribbon', group: 'soft', name: 'Ribbon Script', base: 'script', pre: '˗ˏˋ ', post: ' ˎˊ˗', best: 'Usernames', note: 'Script letters tied with the popular ribbon dash frame.' },
    { id: 'soft-serif', group: 'soft', name: 'Plain Serif Italic', base: 'serifItalic', pre: '', post: '', best: 'Notes', note: 'Quiet book italic with no decoration at all.' },
    { id: 'soft-serif-star', group: 'soft', name: 'Star Serif', base: 'serifItalic', pre: '✧˖° ', post: ' °˖✧', best: 'Bios', note: 'Serif italic surrounded by stars, plus signs and a degree dot.' },
    { id: 'soft-serif-wing', group: 'soft', name: 'Wing Serif', base: 'serifItalic', pre: 'ʚ ', post: ' ɞ', best: 'Captions', note: 'Serif italic cradled by a pair of soft angel wings.' },
    { id: 'soft-sans', group: 'soft', name: 'Plain Soft Sans', base: 'sansItalic', pre: '', post: '', best: 'Comments', note: 'Light sans italic that stays readable in long threads.' },
    { id: 'soft-sans-cloud', group: 'soft', name: 'Cloud Sans', base: 'sansItalic', pre: '⋆｡˚ ', post: ' ˚｡⋆', best: 'Bios', note: 'Sans italic with the dotted star-and-ring cloud frame.' },
    { id: 'soft-sans-blossom', group: 'soft', name: 'Blossom Sans', base: 'sansItalic', pre: '❀ ', post: ' ❀', best: 'Captions', note: 'Sans italic flanked by two simple five-petal blossoms.' },

    { id: 'dka-fraktur', group: 'academia', name: 'Ink Fraktur', base: 'fraktur', pre: '', post: '', best: 'Chapter titles', note: 'Plain blackletter fraktur, the old-print look without any frame.' },
    { id: 'dka-fraktur-gilt', group: 'academia', name: 'Gilded Fraktur', base: 'frakturBold', pre: '✦ ', post: ' ✦', best: 'Headers', note: 'Bold fraktur framed by solid four-point stars.' },
    { id: 'dka-serif-bold', group: 'academia', name: 'Roman Bold', base: 'serifBold', pre: '', post: '', best: 'Book covers', note: 'Heavy serif capitals and lowercase, like a stamped spine.' },
    { id: 'dka-serif-bold-fleuron', group: 'academia', name: 'Fleuron Bold', base: 'serifBold', pre: '❦ ', post: ' ❦', best: 'Title pages', note: 'Bold serif wrapped by a pair of printed fleurons.' },
    { id: 'dka-mono', group: 'academia', name: 'Typewriter', base: 'monospace', pre: '', post: '', best: 'Notes', note: 'Even-width typewriter letters for an archive-card feel.' },
    { id: 'dka-mono-archive', group: 'academia', name: 'Archive Slip', base: 'monospace', pre: '« ', post: ' »', best: 'Labels', note: 'Typewriter letters inside French guillemets.' },
    { id: 'dka-double', group: 'academia', name: 'Blackboard', base: 'doubleStruck', pre: '', post: '', best: 'Study posts', note: 'Double-struck letters once used for bold on a blackboard.' },
    { id: 'dka-serif-italic', group: 'academia', name: 'Marginalia', base: 'serifItalic', pre: '— ', post: ' —', best: 'Quotes', note: 'Serif italic set off with an em dash on either side.' },
    { id: 'dka-versal', group: 'academia', name: 'Versal Italic', base: 'serifBoldItalic', pre: '', post: '', best: 'Headlines', note: 'Bold serif italic with an engraved-book weight.' },

    { id: 'y2k-cyber', group: 'y2k', name: 'Cyber Bold', base: 'sansBold', pre: '', post: '', best: 'Names', note: 'Chunky sans letters with no decoration.' },
    { id: 'y2k-glitch-pop', group: 'y2k', name: 'Glitch Pop', base: 'sansBoldItalic', pre: '', post: '', best: 'Captions', note: 'Bold slanted sans that leans forward like a loading bar.' },
    { id: 'y2k-digital-frame', group: 'y2k', name: 'Digital Frame', base: 'sansBold', pre: '【', post: '】', best: 'Usernames', note: 'Bold sans letters locked inside solid lenticular brackets.' },
    { id: 'y2k-chrome-star', group: 'y2k', name: 'Chrome Star', base: 'sansBoldItalic', pre: '✧ ', post: ' ✧', best: 'Bios', note: 'Bold italic sans flanked by four-point stars.' },
    { id: 'y2k-wide-screen', group: 'y2k', name: 'Wide Screen', base: 'fullwidth', pre: '', post: '', best: 'Headers', note: 'Fullwidth letters and wide spaces like a 16:9 title card.' },
    { id: 'y2k-manga-frame', group: 'y2k', name: 'Manga Frame', base: 'fullwidth', pre: '「', post: '」', best: 'Captions', note: 'Fullwidth letters inside corner quotes.' },
    { id: 'y2k-neon-slash', group: 'y2k', name: 'Neon Slash', base: 'sansBold', pre: '// ', post: ' //', best: 'Sign-offs', note: 'Bold sans letters bookended by double slashes.' },
    { id: 'y2k-pixel-tag', group: 'y2k', name: 'Pixel Tag', base: 'monospace', pre: '[ ', post: ' ]', best: 'Labels', note: 'Typewriter letters inside square brackets.' },
    { id: 'y2k-wave', group: 'y2k', name: 'Y2K Wave', base: 'doubleStruck', pre: '〜 ', post: ' 〜', best: 'Playlists', note: 'Double-struck letters carried on wave dashes.' },

    { id: 'dream-moonlight', group: 'dreamy', name: 'Moonlight Script', base: 'scriptBold', pre: '', post: '', best: 'Signatures', note: 'Bold calligraphic script with no frame.' },
    { id: 'dream-starlight', group: 'dreamy', name: 'Starlight Script', base: 'scriptBold', pre: '☽ ', post: ' ☾', best: 'Bios', note: 'Bold script between a crescent moon and its mirror.' },
    { id: 'dream-moonlit', group: 'dreamy', name: 'Moonlit Serif', base: 'serifItalic', pre: '˚☽˚｡ ', post: ' ｡˚☾˚', best: 'Captions', note: 'Serif italic wrapped in rings, moons and halfwidth dots.' },
    { id: 'dream-script', group: 'dreamy', name: 'Dream Script', base: 'script', pre: '⋆｡°✩ ', post: ' ✩°｡⋆', best: 'Bios', note: 'Script letters framed by stars, rings and a degree dot.' },
    { id: 'dream-celestial', group: 'dreamy', name: 'Celestial Serif', base: 'serifItalic', pre: '✧ ', post: ' ✧', best: 'Quotes', note: 'Serif italic flanked by four-point stars.' },
    { id: 'dream-nebula', group: 'dreamy', name: 'Nebula Sans', base: 'sansItalic', pre: '✦ ', post: ' ✦', best: 'Captions', note: 'Sans italic framed by solid four-point stars.' },
    { id: 'dream-wish', group: 'dreamy', name: 'Wish Sans', base: 'sansItalic', pre: '☁ ', post: ' ☁', best: 'Notes', note: 'Sans italic flanked by two soft cloud symbols.' },
    { id: 'dream-galaxy', group: 'dreamy', name: 'Galaxy Bold', base: 'sansBoldItalic', pre: '✩ ', post: ' ✩', best: 'Headers', note: 'Bold italic sans flanked by five-point stars.' },
    { id: 'dream-aurora', group: 'dreamy', name: 'Aurora Tag', base: 'scriptBold', pre: '「', post: '」', best: 'Titles', note: 'Bold script inside corner quotes, like a chapter tag.' }
  ];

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
    },
    aesthetic: {
      id: 'aesthetic', sample: 'soft girl era', examples: ['soft girl era', 'dark academia', 'golden hour', 'main character'],
      groups: AESTHETIC_VIBES, treatments: []
    },
    italic: {
      id: 'italic', sample: 'Beautiful ideas', examples: ['Beautiful ideas', 'chapter one', 'note to self', 'see you soon'],
      groups: ITALIC_GROUPS, treatments: []
    },
    underline: {
      id: 'underline', sample: 'Read this twice', examples: ['Read this twice', 'new arrival', 'chapter one', 'important note'],
      groups: UNDERLINE_GROUPS, treatments: []
    },
    wide: {
      id: 'wide', sample: 'dreamy nights', examples: ['dreamy nights', 'vaporwave', 'retro love', 'midnight drive'],
      groups: WIDE_GROUPS, treatments: []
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

  AESTHETIC_LOOKS.forEach((look, index) => {
    const vibe = AESTHETIC_VIBES.find(v => v.id === look.group);
    TOOLS.aesthetic.treatments.push({
      id: look.id,
      group: look.group,
      groupName: vibe.name,
      name: look.name,
      fullName: `${vibe.name} · ${look.name}`,
      best: look.best,
      note: look.note,
      ordinal: index + 1,
      config: { base: look.base, pre: look.pre, post: look.post }
    });
  });

  let italicOrdinal = 0;
  ITALIC_BASES.forEach(base => {
    ITALIC_FINISHES.forEach(finish => {
      italicOrdinal++;
      TOOLS.italic.treatments.push({
        id: `${base.id}-${finish.id}`,
        group: base.id,
        groupName: base.name,
        name: finish.name,
        fullName: `${base.name} · ${finish.name}`,
        best: finish.best,
        note: finish.note,
        ordinal: italicOrdinal,
        config: { kind: 'italic', style: base.style, finish: finish.id }
      });
    });
  });
  ITALIC_EXTRAS.forEach(extra => {
    italicOrdinal++;
    const isScript = extra.kind === 'script';
    TOOLS.italic.treatments.push({
      id: extra.id,
      group: 'extras',
      groupName: 'Extras & Markup',
      name: extra.name,
      fullName: extra.name,
      best: extra.best,
      note: extra.note,
      ordinal: italicOrdinal,
      config: isScript ? { kind: 'italic', style: extra.style, finish: 'plain' } : { kind: 'wrap', pre: extra.pre, post: extra.post }
    });
  });

  UNDERLINE_TREATMENTS.forEach((item, index) => {
    const group = UNDERLINE_GROUPS.find(gr => gr.id === item.group);
    TOOLS.underline.treatments.push({
      id: item.id,
      group: item.group,
      groupName: group.name,
      name: item.name,
      fullName: item.name,
      best: item.best,
      note: item.note,
      ordinal: index + 1,
      config: item
    });
  });

  WIDE_TREATMENTS.forEach((item, index) => {
    const group = WIDE_GROUPS.find(gr => gr.id === item.group);
    TOOLS.wide.treatments.push({
      id: item.id,
      group: item.group,
      groupName: group.name,
      name: item.name,
      fullName: item.name,
      best: item.best,
      note: item.note,
      ordinal: index + 1,
      config: item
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

  function transformAesthetic(text, config) {
    const styled = config.base === 'fullwidth' ? toFullwidth(text, false) : styleText(text, config.base);
    return `${config.pre}${styled}${config.post}`;
  }

  function transformItalic(text, config) {
    if (config.kind === 'wrap') return `${config.pre}${text}${config.post}`;
    const styled = styleText(text, config.style);
    switch (config.finish) {
      case 'airy': return joinChars(styled, '\u2009');
      case 'dotted': return joinChars(styled, '·');
      case 'star': return `✧ ${styled} ✧`;
      case 'bracket': return `「${styled}」`;
      case 'underline': return addMarks(styled, String.fromCodePoint(MARK.LOW), true);
      case 'strike': return addMarks(styled, String.fromCodePoint(MARK.LONG), true);
      case 'overline': return addMarks(styled, String.fromCodePoint(MARK.OVER), true);
      default: return styled;
    }
  }

  function transformUnderline(text, config) {
    if (config.kind === 'wrap') return `${config.pre}${text}${config.post}`;
    if (config.kind === 'html') return `<${config.tag}>${escapeHtml(text)}</${config.tag}>`;
    const styled = config.style ? styleText(text, config.style) : text;
    const marks = config.marks.map(cp => String.fromCodePoint(cp)).join('');
    return addMarks(styled, marks, config.all !== false);
  }

  function transformWide(text, config) {
    switch (config.kind) {
      case 'fullwidth': return toFullwidth(text, !!config.space);
      case 'frame': return `${config.pre}${toFullwidth(text, false)}${config.post}`;
      case 'spaced': {
        const base = config.spacedFw ? toFullwidth(text, true) : text;
        return spaceWords(base, config.sep, config.gap);
      }
      case 'chain': {
        const base = config.fw ? toFullwidth(text, true) : text;
        return joinChars(base, config.sep);
      }
      case 'marks': {
        const styled = toFullwidth(text, false);
        const marks = config.marks.map(cp => String.fromCodePoint(cp)).join('');
        return addMarks(styled, marks, true);
      }
      default: return text;
    }
  }

  function transform(toolId, treatmentId, text, nonce) {
    const treatment = getTreatment(toolId, treatmentId);
    if (!treatment) return '';
    const source = String(text == null ? '' : text);
    if (toolId === 'flip') return transformFlip(source, treatment.config);
    if (toolId === 'strike') return transformStrike(source, treatment.config);
    if (toolId === 'glitch') return transformGlitch(source, treatment.config, nonce || 0);
    if (toolId === 'aesthetic') return transformAesthetic(source, treatment.config);
    if (toolId === 'italic') return transformItalic(source, treatment.config);
    if (toolId === 'underline') return transformUnderline(source, treatment.config);
    if (toolId === 'wide') return transformWide(source, treatment.config);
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
    AESTHETIC_VIBES,
    AESTHETIC_LOOKS,
    ITALIC_BASES,
    ITALIC_FINISHES,
    ITALIC_EXTRAS,
    ITALIC_GROUPS,
    UNDERLINE_GROUPS,
    UNDERLINE_TREATMENTS,
    WIDE_GROUPS,
    WIDE_TREATMENTS,
    MARK,
    STYLE_MAPS,
    styleText,
    toFullwidth,
    getTreatment,
    transform
  };
});
