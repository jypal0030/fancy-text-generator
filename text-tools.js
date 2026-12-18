(() => {
  const form = document.querySelector('[data-tool]');
  if (!form) return;

  const input = form.querySelector('textarea');
  const status = form.querySelector('[role="status"]');
  const ranges = {
    bubble: [0x24B6, 0x24D0, '⓪①②③④⑤⑥⑦⑧⑨'],
    filled: [0x1F150, 0x1F150, '⓿❶❷❸❹❺❻❼❽❾'],
    square: [0x1F130, 0x1F130],
    filledSquare: [0x1F170, 0x1F170],
    script: [0x1D49C, 0x1D4B6],
    boldScript: [0x1D4D0, 0x1D4EA, '𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗'],
    bold: [0x1D5D4, 0x1D5EE],
    boldSans: [0x1D5D4, 0x1D5EE, '𝟬𝟭𝟮𝟯𝟰𝟱𝟲𝟳𝟴𝟵'],
    boldSerif: [0x1D400, 0x1D41A, '𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗'],
    boldItalic: [0x1D468, 0x1D482, '𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗'],
    boldItalicSans: [0x1D63C, 0x1D656, '𝟬𝟭𝟮𝟯𝟰𝟱𝟲𝟳𝟴𝟵'],
    fraktur: [0x1D504, 0x1D51E],
    boldFraktur: [0x1D56C, 0x1D586, '𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗'],
    italic: [0x1D608, 0x1D622],
    doubleStruck: [0x1D538, 0x1D552, '𝟘𝟙𝟚𝟛𝟜𝟝𝟞𝟟𝟠𝟡'],
    mono: [0x1D670, 0x1D68A, '𝟶𝟷𝟸𝟹𝟺𝟻𝟼𝟽𝟾𝟿'],
    wide: [0xFF21, 0xFF41, '０１２３４５６７８９']
  };
  const scriptExceptions = {
    B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ',
    e: 'ℯ', g: 'ℊ', o: 'ℴ'
  };

  const frakturExceptions = { C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ' };

  const doubleStruckExceptions = { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' };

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

  function convert(text, style) {
    if (TABLES[style]) {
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
    if (style === 'cornerBrackets') return `「${text}」`;
    if (style === 'boldBrackets') return `【${text}】`;
    if (style === 'cuteHearts') return `♡ ${text} ♡`;
    if (style === 'cuteStars') return `✧･ﾟ ${text} ﾟ･✧`;
    if (style === 'cuteBows') return `୨୧ ${text} ୨୧`;
    if (style === 'cuteScript') return `❀ ${convert(text, 'script')} ❀`;
    if (style === 'frakturCorners') return `「${convert(text, 'fraktur')}」`;
    if (style === 'frakturDiamonds') return `◇ ${convert(text, 'fraktur')} ◇`;
    if (style === 'boldFrakturFrame') return `【${convert(text, 'boldFraktur')}】`;
    if (style === 'boldUnderline') {
      return convert(text, 'boldSans').replace(/[\u{1D5D4}-\u{1D607}\u{1D7EC}-\u{1D7F5}]\p{M}*/gu, '$&\u0332');
    }
    const [upper, lower, digits] = ranges[style];
    return text.replace(/[A-Za-z0-9]/g, letter => {
      if (style === 'script' && Object.hasOwn(scriptExceptions, letter)) return scriptExceptions[letter];
      if (style === 'fraktur' && Object.hasOwn(frakturExceptions, letter)) return frakturExceptions[letter];
      if (style === 'doubleStruck' && Object.hasOwn(doubleStruckExceptions, letter)) return doubleStruckExceptions[letter];
      const code = letter.charCodeAt(0);
      if (code >= 97) return String.fromCodePoint(lower + code - 97);
      if (code >= 65) return String.fromCodePoint(upper + code - 65);
      return digits ? [...digits][code - 48] : letter;
    });
  }

  let copiedTimer = 0;
  function clearCopied() {
    clearTimeout(copiedTimer);
    for (const { button } of cards) delete button.dataset.copied;
  }

  const cards = Array.from(form.querySelectorAll('[data-style]'), card => {
    const preview = card.querySelector('.fv-preview');
    const button = card.querySelector('button');
    const label = card.querySelector('h2, h3, h4').textContent;
    const style = card.dataset.style;

    button.addEventListener('click', async () => {
      if (button.disabled) return;
      const text = preview.textContent;
      status.textContent = '';
      clearCopied();
      try {
        await navigator.clipboard.writeText(text);
        status.textContent = `${label} copied.`;
        if (preview.textContent === text) {
          clearCopied();
          button.dataset.copied = '';
          copiedTimer = setTimeout(() => { delete button.dataset.copied; }, 1800);
        }
      } catch {
        const selection = window.getSelection();
        if (selection && preview.textContent === text) {
          const range = document.createRange();
          range.selectNodeContents(preview);
          selection.removeAllRanges();
          selection.addRange(range);
          if (selection.toString() === text) {
            status.textContent = 'Automatic copy failed. The text is selected; use your device’s copy command.';
            return;
          }
        }
        status.textContent = 'Automatic copy failed. Select and copy the preview manually.';
      }
    });

    return { preview, button, style };
  });

  function render() {
    clearCopied();
    const hasText = Boolean(input.value.trim());
    for (const { preview, button, style } of cards) {
      preview.textContent = hasText ? convert(input.value, style) : 'Your preview will appear here.';
      button.disabled = !hasText;
    }
    const message = hasText ? '' : 'Enter text above to generate copyable previews.';
    if (status.textContent !== message) status.textContent = message;
  }

  form.addEventListener('submit', event => event.preventDefault());
  input.addEventListener('input', render);
  for (const example of form.querySelectorAll('[data-example]')) {
    example.addEventListener('click', () => {
      input.value = example.dataset.example;
      render();
      input.focus();
    });
  }
  render();
})();