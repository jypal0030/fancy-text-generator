(() => {
  const STYLES = {
    'fine-line': { stack: '"Bradley Hand", "Bradley Hand ITC", "Segoe Script", "Snell Roundhand", "Apple Chancery", cursive', weight: 400 },
    'classic-cursive': { stack: '"Snell Roundhand", "Lucida Handwriting", "Apple Chancery", "Segoe Script", cursive', weight: 400 },
    'brush-script': { stack: '"Brush Script MT", "Segoe Script", "Lucida Handwriting", cursive', weight: 400 },
    'bold-serif': { stack: 'Georgia, "Times New Roman", serif', weight: 700 },
    'blackletter': { stack: '"Old English Text MT", "Blackadder ITC", "Lucida Blackletter", "UnifrakturMaguntia", serif', weight: 400 },
    'chicano-bold': { stack: 'Impact, "Arial Black", "Franklin Gothic Heavy", sans-serif', weight: 400 },
    'clean-sans': { stack: '"Trebuchet MS", "Segoe UI", Arial, sans-serif', weight: 600 }
  };

  const INK = '#241d2e';
  const MAX_CANVAS = 8000;

  const lineWidth = (ctx, text, spacing) => {
    const chars = Array.from(text);
    if (!chars.length) return 0;
    let width = 0;
    for (const char of chars) width += ctx.measureText(char).width;
    return width + spacing * (chars.length - 1);
  };

  const drawSpacedLine = (ctx, text, centerX, centerY, spacing) => {
    const chars = Array.from(text);
    if (!chars.length) return;
    let x = centerX - lineWidth(ctx, text, spacing) / 2;
    ctx.textAlign = 'left';
    for (const char of chars) {
      ctx.fillText(char, x, centerY);
      x += ctx.measureText(char).width + spacing;
    }
  };

  const renderLettering = (canvas, options) => {
    const { lines, styleId, size, spacing, scale, rotate, padding } = options;
    const style = STYLES[styleId] || STYLES['classic-cursive'];
    const fontPx = Math.round(size * scale);
    const spacingPx = spacing * scale;
    const pad = Math.round(padding * scale);
    const font = `${style.weight} ${fontPx}px ${style.stack}`;
    const measure = document.createElement('canvas').getContext('2d');
    measure.font = font;
    const lineHeight = Math.round(fontPx * 1.34);
    const widths = lines.map(line => Math.max(1, lineWidth(measure, line, spacingPx)));
    const blockW = Math.max(...widths);
    const blockH = lineHeight * lines.length;
    const rawW = Math.ceil(blockW + pad * 2);
    const rawH = Math.ceil(blockH + pad * 2);
    if (rawW > MAX_CANVAS || rawH > MAX_CANVAS) {
      return { tooLarge: true, width: rawW, height: rawH };
    }

    canvas.width = rotate ? rawH : rawW;
    canvas.height = rotate ? rawW : rawH;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = font;
    ctx.fillStyle = INK;
    ctx.textBaseline = 'middle';

    const firstY = -blockH / 2 + lineHeight / 2;
    if (rotate) {
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(Math.PI / 2);
      lines.forEach((line, index) => {
        drawSpacedLine(ctx, line, 0, firstY + index * lineHeight, spacingPx);
      });
    } else {
      lines.forEach((line, index) => {
        drawSpacedLine(ctx, line, canvas.width / 2, canvas.height / 2 + firstY + index * lineHeight, spacingPx);
      });
    }
    return { tooLarge: false, width: canvas.width, height: canvas.height };
  };

  const downloadCanvas = (canvas, filename, status, label) => {
    if (!canvas.width || !canvas.height) return;
    canvas.toBlob(blob => {
      if (!blob) {
        status.textContent = `Could not create the ${label}. Try a smaller size.`;
        return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      status.textContent = `${label} downloaded as ${filename}.`;
    }, 'image/png');
  };

  const copyText = async (text, status, labelText) => {
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = `Copied ${labelText}.`;
      return;
    } catch {}
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch {}
    helper.remove();
    status.textContent = ok
      ? `Copied ${labelText}.`
      : 'Automatic copy failed. Select the text and copy it manually.';
  };

  const wireBackdrop = (form, stage) => {
    if (!form || !stage) return;
    form.querySelectorAll('input[name$="backdrop"]').forEach(input => {
      input.addEventListener('change', () => {
        if (input.checked) stage.dataset.backdrop = input.value;
      });
    });
    const initial = form.querySelector('input[name$="backdrop"]:checked');
    if (initial) stage.dataset.backdrop = initial.value;
  };

  const toBoldScript = value => Array.from(value, char => {
    const code = char.codePointAt(0);
    if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D4D0 + code - 65);
    if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D4EA + code - 97);
    return char;
  }).join('');

  const toBoldSerif = value => Array.from(value, char => {
    const code = char.codePointAt(0);
    if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D400 + code - 65);
    if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D41A + code - 97);
    if (code >= 48 && code <= 57) return String.fromCodePoint(0x1D7CE + code - 48);
    return char;
  }).join('');

  const tattooForm = document.getElementById('tattoo-form');
  if (tattooForm) {
    const text = document.getElementById('tattoo-text');
    const canvas = document.getElementById('tattoo-preview');
    const stage = document.getElementById('tattoo-stage');
    const size = document.getElementById('tattoo-size');
    const sizeOut = document.getElementById('tattoo-size-out');
    const spacing = document.getElementById('tattoo-spacing');
    const spacingOut = document.getElementById('tattoo-spacing-out');
    const dims = document.getElementById('tattoo-dims');
    const error = document.getElementById('tattoo-error');
    const status = document.getElementById('tattoo-status');
    const download = document.getElementById('tattoo-download');
    const reset = document.getElementById('tattoo-reset');
    const scriptOut = document.getElementById('uc-script');
    const serifOut = document.getElementById('uc-serif');
    const copyStatus = document.getElementById('tattoo-copy-status');

    wireBackdrop(tattooForm, stage);

    const render = () => {
      sizeOut.textContent = `${size.value} px`;
      spacingOut.textContent = `${spacing.value} px`;
      const raw = text.value.replace(/\r/g, '');
      const lines = raw.split('\n').map(line => line.trim()).filter(Boolean);
      scriptOut.textContent = toBoldScript(raw.trim()) || 'Your phrase';
      serifOut.textContent = toBoldSerif(raw.trim()) || 'Your phrase';
      if (!lines.length) {
        error.textContent = 'Enter a word or phrase to preview.';
        text.setAttribute('aria-invalid', 'true');
        download.disabled = true;
        dims.textContent = 'No preview yet';
        canvas.width = 1;
        canvas.height = 1;
        canvas.setAttribute('aria-label', 'Tattoo lettering preview: empty');
        return;
      }
      text.removeAttribute('aria-invalid');
      const styleId = tattooForm.querySelector('input[name="tattoo-style"]:checked').value;
      const scale = Number(tattooForm.querySelector('input[name="tattoo-scale"]:checked').value);
      const result = renderLettering(canvas, {
        lines,
        styleId,
        size: Number(size.value),
        spacing: Number(spacing.value),
        scale,
        rotate: false,
        padding: 28
      });
      if (result.tooLarge) {
        error.textContent = 'That phrase is too large to export at this size. Shorten it or choose 1×.';
        text.setAttribute('aria-invalid', 'true');
        download.disabled = true;
        dims.textContent = 'Export too large';
        return;
      }
      error.textContent = '';
      download.disabled = false;
      dims.textContent = `${result.width} × ${result.height} px PNG · transparent`;
      canvas.setAttribute('aria-label', `Tattoo lettering preview: ${raw.trim()} in ${styleId.replace('-', ' ')} style`);
    };

    tattooForm.addEventListener('input', render);
    tattooForm.addEventListener('change', render);
    tattooForm.addEventListener('submit', event => event.preventDefault());

    download.addEventListener('click', () => {
      downloadCanvas(canvas, 'tattoo-lettering-preview.png', status, 'PNG preview');
    });
    reset.addEventListener('click', () => {
      tattooForm.reset();
      error.textContent = '';
      text.removeAttribute('aria-invalid');
      status.textContent = 'Reset to the default phrase and style.';
      render();
    });
    document.querySelectorAll('[data-copy-target]').forEach(button => {
      button.addEventListener('click', () => {
        const target = document.getElementById(button.dataset.copyTarget);
        if (!target) return;
        copyText(target.textContent, copyStatus, button.dataset.copyLabel || 'text');
      });
    });
    render();
  }

  const verticalForm = document.getElementById('vertical-form');
  if (verticalForm) {
    const text = document.getElementById('vertical-text');
    const canvas = document.getElementById('vertical-preview');
    const stage = document.getElementById('vertical-stage');
    const styleSelect = document.getElementById('vertical-style');
    const size = document.getElementById('vertical-size');
    const sizeOut = document.getElementById('vertical-size-out');
    const dims = document.getElementById('vertical-dims');
    const error = document.getElementById('vertical-error');
    const status = document.getElementById('vertical-status');
    const download = document.getElementById('vertical-download');
    const reset = document.getElementById('vertical-reset');
    const copyButton = document.getElementById('vertical-copy');
    const copyTextNode = document.getElementById('vertical-copy-text');
    const copyPanel = document.getElementById('vertical-output');
    const copyNote = document.getElementById('vertical-output-note');

    wireBackdrop(verticalForm, stage);

    const currentLines = () => {
      const raw = text.value.replace(/\r/g, '').trim();
      const mode = verticalForm.querySelector('input[name="vertical-layout"]:checked').value;
      if (!raw) return { mode, lines: [] };
      if (mode === 'stack-letters') return { mode, lines: Array.from(raw.replace(/\s+/g, '')) };
      if (mode === 'stack-words') return { mode, lines: raw.split(/\s+/).filter(Boolean) };
      return { mode, lines: raw.split('\n').map(line => line.trim()).filter(Boolean) };
    };

    const render = () => {
      sizeOut.textContent = `${size.value} px`;
      const { mode, lines } = currentLines();
      const isRotate = mode === 'rotate';
      copyPanel.hidden = false;
      if (isRotate) {
        copyTextNode.hidden = true;
        copyButton.hidden = true;
        copyNote.hidden = false;
        copyNote.textContent = 'Rotation is visual. Download the PNG to place sideways text in a post or design; copied text stays horizontal.';
      } else {
        copyNote.hidden = true;
        copyTextNode.hidden = false;
        copyButton.hidden = false;
        copyTextNode.textContent = lines.join('\n');
      }
      if (!lines.length) {
        error.textContent = 'Enter a word or phrase to preview.';
        text.setAttribute('aria-invalid', 'true');
        download.disabled = true;
        dims.textContent = 'No preview yet';
        canvas.width = 1;
        canvas.height = 1;
        canvas.setAttribute('aria-label', 'Vertical text preview: empty');
        return;
      }
      text.removeAttribute('aria-invalid');
      const scale = Number(verticalForm.querySelector('input[name="vertical-scale"]:checked').value);
      const result = renderLettering(canvas, {
        lines,
        styleId: styleSelect.value,
        size: Number(size.value),
        spacing: 0,
        scale,
        rotate: isRotate,
        padding: 24
      });
      if (result.tooLarge) {
        error.textContent = 'That phrase is too large to export at this size. Shorten it or choose 1×.';
        text.setAttribute('aria-invalid', 'true');
        download.disabled = true;
        dims.textContent = 'Export too large';
        return;
      }
      error.textContent = '';
      download.disabled = false;
      dims.textContent = `${result.width} × ${result.height} px PNG · transparent`;
      canvas.setAttribute('aria-label', `Vertical text preview: ${text.value.trim().replace(/\s+/g, ' ')}`);
    };

    verticalForm.addEventListener('input', render);
    verticalForm.addEventListener('change', render);
    verticalForm.addEventListener('submit', event => event.preventDefault());

    download.addEventListener('click', () => {
      downloadCanvas(canvas, 'vertical-text-preview.png', status, 'PNG preview');
    });
    copyButton.addEventListener('click', () => {
      copyText(copyTextNode.textContent, status, 'stacked text');
    });
    reset.addEventListener('click', () => {
      verticalForm.reset();
      error.textContent = '';
      text.removeAttribute('aria-invalid');
      status.textContent = 'Reset to the default phrase and layout.';
      render();
    });
    render();
  }

  const guideInput = document.getElementById('guide-phrase');
  if (guideInput) {
    const guideSelect = document.getElementById('guide-style');
    const guideOutput = document.getElementById('guide-output');
    const updateGuide = () => {
      const value = guideInput.value.replace(/\s+/g, ' ').trim();
      guideOutput.textContent = value || 'Stay Wild';
      guideOutput.className = 'lt-guide-output lt-s-' + guideSelect.value;
    };
    guideInput.addEventListener('input', updateGuide);
    guideSelect.addEventListener('change', updateGuide);
    updateGuide();
  }

  const lab = document.getElementById('lab');
  if (lab) {
    const phrase = document.getElementById('lab-phrase');
    const preview = document.getElementById('lab-preview');
    const meta = document.getElementById('lab-meta');
    const status = document.getElementById('lab-status');
    const pins = document.getElementById('lab-pins');
    const hint = document.getElementById('lab-hint');
    const addBtn = document.getElementById('lab-add');
    const shuffleBtn = document.getElementById('lab-shuffle');
    const copyBtn = document.getElementById('lab-copy');
    const styleInputs = Array.from(lab.querySelectorAll('input[name="lab-style"]'));
    const surfaceInputs = Array.from(lab.querySelectorAll('input[name="lab-surface"]'));
    const shortlist = [];
    const defaultPhrase = phrase.defaultValue || 'Your text';

    const phraseText = () => phrase.value.replace(/\s+/g, ' ').trim() || defaultPhrase;
    const currentStyle = () => styleInputs.find(input => input.checked) || styleInputs[0];
    const styleName = style => style.dataset.name || style.value;

    const renderMeta = style => {
      if (!meta) return;
      ['font', 'free', 'best', 'pair'].forEach(key => {
        const target = meta.querySelector(`[data-meta="${key}"]`);
        if (target) target.textContent = style.dataset[key] || '';
      });
    };

    const renderPins = () => {
      pins.textContent = '';
      shortlist.forEach(style => {
        const li = document.createElement('li');
        li.className = 'lt-lab-pin';
        const word = document.createElement('span');
        word.className = 'lt-lab-pin-word lt-s-' + style.value;
        word.textContent = phraseText();
        const name = document.createElement('span');
        name.className = 'lt-lab-pin-name';
        name.textContent = styleName(style);
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.textContent = '×';
        remove.setAttribute('aria-label', `Remove ${styleName(style)} from shortlist`);
        remove.addEventListener('click', () => {
          const index = shortlist.indexOf(style);
          if (index > -1) shortlist.splice(index, 1);
          renderPins();
          status.textContent = `${styleName(style)} removed from shortlist.`;
        });
        li.append(word, name, remove);
        pins.append(li);
      });
      hint.hidden = shortlist.length > 0;
    };

    const updatePreview = () => {
      const style = currentStyle();
      preview.textContent = phraseText();
      preview.className = 'lt-guide-output lt-lab-preview lt-s-' + style.value;
      renderMeta(style);
      pins.querySelectorAll('.lt-lab-pin-word').forEach(word => {
        word.textContent = phraseText();
      });
    };

    styleInputs.forEach(input => input.addEventListener('change', () => {
      if (!input.checked) return;
      updatePreview();
      status.textContent = '';
    }));
    surfaceInputs.forEach(input => input.addEventListener('change', () => {
      if (input.checked) preview.dataset.surface = input.value;
    }));
    phrase.addEventListener('input', updatePreview);

    addBtn.addEventListener('click', () => {
      const style = currentStyle();
      if (shortlist.includes(style)) {
        status.textContent = `${styleName(style)} is already in your shortlist.`;
        return;
      }
      if (shortlist.length >= 3) {
        status.textContent = 'Shortlist full (3 styles). Remove one to compare another.';
        return;
      }
      shortlist.push(style);
      renderPins();
      status.textContent = `${styleName(style)} added to your shortlist.`;
    });

    shuffleBtn.addEventListener('click', () => {
      const others = styleInputs.filter(input => !input.checked);
      const pick = others[Math.floor(Math.random() * others.length)] || currentStyle();
      pick.checked = true;
      updatePreview();
      status.textContent = `Shuffled to ${styleName(pick)}.`;
    });

    copyBtn.addEventListener('click', () => {
      const style = currentStyle();
      const recipe = style.dataset.recipe || `${styleName(style)}: ${style.dataset.font || ''}`;
      copyText(recipe, status, 'style recipe');
    });

    const pngBtn = document.getElementById('lab-png');
    if (pngBtn) {
      pngBtn.addEventListener('click', () => {
        const cs = getComputedStyle(preview);
        const canvas = document.createElement('canvas');
        canvas.width = 1200;
        canvas.height = 630;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = cs.backgroundColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        const raw = phraseText();
        const text = cs.textTransform === 'uppercase' ? raw.toUpperCase() : cs.textTransform === 'lowercase' ? raw.toLowerCase() : raw;
        const baseSize = parseFloat(cs.fontSize) || 16;
        const spacing = parseFloat(cs.letterSpacing);
        const tracking = Number.isFinite(spacing) ? spacing / baseSize : 0;
        let size = 150;
        const setFont = px => { ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${px}px ${cs.fontFamily}`; };
        setFont(size);
        let width = lineWidth(ctx, text, tracking * size);
        if (width > 1040) {
          size = Math.max(36, Math.floor(size * 1040 / width));
          setFont(size);
          width = lineWidth(ctx, text, tracking * size);
        }
        ctx.fillStyle = cs.color;
        ctx.textBaseline = 'middle';
        drawSpacedLine(ctx, text, canvas.width / 2, canvas.height / 2, tracking * size);
        if ((cs.textDecorationLine || '').includes('underline')) {
          ctx.fillRect(canvas.width / 2 - width / 2, canvas.height / 2 + size * 0.42, width, Math.max(2, size * 0.05));
        }
        const theme = document.body.dataset.ltTheme || 'lettering';
        downloadCanvas(canvas, `fancyfonty-${theme}-mockup.png`, status, 'Mockup PNG');
      });
    }

    const initialSurface = surfaceInputs.find(input => input.checked);
    if (initialSurface) preview.dataset.surface = initialSurface.value;
    updatePreview();
    renderPins();
  }
})();
