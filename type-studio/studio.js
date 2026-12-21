(() => {
  const main = document.querySelector('[data-studio]');
  if (!main) return;

  const get = id => document.getElementById(id);
  const announce = (node, message) => {
    if (node.textContent !== message) node.textContent = message;
  };
  const numberError = (input, label) => {
    if (input.validity.valid) {
      input.removeAttribute('aria-invalid');
      return '';
    }

    input.setAttribute('aria-invalid', 'true');
    const format = input.step === '.5' ? 'in steps of 0.5' : 'as a whole number';
    return `Enter ${label} ${format} between ${input.min} and ${input.max} px.`;
  };

  if (main.dataset.studio === 'tester') {
    const input = get('sample');
    const size = get('size');
    const spacing = get('spacing');
    const status = get('tester-status');
    const render = () => {
      const sizeError = numberError(size, 'a size');
      const spacingError = numberError(spacing, 'letter spacing');
      if (!sizeError) main.style.setProperty('--size', `${size.valueAsNumber}px`);
      if (!spacingError) main.style.setProperty('--spacing', `${spacing.valueAsNumber}px`);
      main.style.setProperty('--weight', get('weight').value);
      const text = input.value.trim() ? input.value : '';
      for (const sample of main.querySelectorAll('.sample,.body-sample')) {
        sample.textContent = text || 'The quick brown fox jumps over the lazy dog.';
      }
      const messages = [sizeError, spacingError].filter(Boolean);
      if (messages.length) messages.push('The preview keeps the last valid value for each invalid setting.');
      if (!text) messages.push('Showing sample text. Type your own text to compare it.');
      announce(status, messages.join(' '));
    };
    main.addEventListener('input', render);
    render();
  }

  if (main.dataset.studio === 'png') {
    const form = get('png-form');
    const canvas = get('art');
    const stage = get('image-preview');
    const previewEmpty = get('preview-empty');
    const dimensions = get('dimensions');
    const status = get('status');
    const exportStatus = get('export-status');
    const download = get('download');
    const copy = get('copy');
    const reset = get('reset-form');
    const sample = get('sample');
    const charCount = get('char-count');
    const sizeInput = get('size');
    const spacingInput = get('spacing');
    const lineHeightInput = get('line-height');
    const paddingInput = get('padding');
    const outlineWidthInput = get('outline-width');
    const shadowOn = get('shadow-on');
    const shadowFields = get('shadow-fields');
    const shadowXInput = get('shadow-x');
    const shadowYInput = get('shadow-y');
    const shadowBlurInput = get('shadow-blur');
    const shadowOpacityInput = get('shadow-opacity');
    const fillMode = get('fill-mode');
    const photoInput = get('photo');
    const photoInfo = get('photo-info');
    const removePhoto = get('remove-photo');
    const presetButtons = Array.from(main.querySelectorAll('[data-preset]'));
    let ctx;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      // Leave the preview unavailable if the canvas cannot be initialized.
    }

    const FONT_GEORGIA = 'Georgia, serif';
    const FONT_IMPACT = "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif";
    const FONT_TREBUCHET = "'Trebuchet MS', Helvetica, sans-serif";
    const FONT_VERDANA = 'Verdana, Geneva, sans-serif';
    const MAX_PHOTO_EDGE = 1600;
    const MAX_PHOTO_BYTES = 15 * 1024 * 1024;
    const PRESETS = {
      thumbnail: { label: 'Bold thumbnail', face: FONT_IMPACT, size: 96, bold: true, italic: false, align: 'center', spacing: 0, lineHeight: 1.05, padding: 32, fill: 'solid', colour: '#fff8e2', gradient: ['#ffd86b', '#ff8e5a'], outlineWidth: 4, outlineColour: '#17241d', shadowOn: true, shadowX: 0, shadowY: 6, shadowBlur: 0, shadowColour: '#0b120d', shadowOpacity: 60 },
      clean: { label: 'Clean caption', face: FONT_GEORGIA, size: 72, bold: false, italic: false, align: 'left', spacing: 0, lineHeight: 1.2, padding: 20, fill: 'solid', colour: '#234435', gradient: ['#ffd86b', '#ff8e5a'], outlineWidth: 0, outlineColour: '#fffdf5', shadowOn: false, shadowX: 0, shadowY: 4, shadowBlur: 6, shadowColour: '#0b120d', shadowOpacity: 40 },
      sticker: { label: 'Sticker', face: FONT_TREBUCHET, size: 88, bold: true, italic: false, align: 'center', spacing: 0.5, lineHeight: 1.1, padding: 28, fill: 'gradient', colour: '#ffd86b', gradient: ['#ffd86b', '#ff8e5a'], outlineWidth: 8, outlineColour: '#fffdf5', shadowOn: true, shadowX: 0, shadowY: 6, shadowBlur: 0, shadowColour: '#0b120d', shadowOpacity: 35 },
      hollow: { label: 'Hollow', face: FONT_GEORGIA, size: 96, bold: true, italic: false, align: 'center', spacing: 1, lineHeight: 1.05, padding: 28, fill: 'hollow', colour: '#234435', gradient: ['#ffd86b', '#ff8e5a'], outlineWidth: 3, outlineColour: '#234435', shadowOn: false, shadowX: 0, shadowY: 5, shadowBlur: 8, shadowColour: '#0b120d', shadowOpacity: 40 },
      photo: { label: 'Photo cutout', face: FONT_GEORGIA, size: 104, bold: true, italic: false, align: 'center', spacing: 0, lineHeight: 1.05, padding: 28, fill: 'photo', colour: '#234435', gradient: ['#ffd86b', '#ff8e5a'], outlineWidth: 3, outlineColour: '#fffdf5', shadowOn: true, shadowX: 0, shadowY: 5, shadowBlur: 10, shadowColour: '#0b120d', shadowOpacity: 45 },
      glow: { label: 'Stream glow', face: FONT_VERDANA, size: 76, bold: true, italic: false, align: 'center', spacing: 0, lineHeight: 1.15, padding: 30, fill: 'solid', colour: '#ecfff3', gradient: ['#ffd86b', '#ff8e5a'], outlineWidth: 2, outlineColour: '#57c98a', shadowOn: true, shadowX: 0, shadowY: 0, shadowBlur: 18, shadowColour: '#36d17f', shadowOpacity: 90 }
    };
    let ready = false;
    let busy = null;
    let photo = null;
    let photoToken = 0;

    const fieldError = (input, label, unit = 'px') => {
      if (input.validity.valid) {
        input.removeAttribute('aria-invalid');
        return '';
      }
      input.setAttribute('aria-invalid', 'true');
      return `Enter ${label} between ${input.min} and ${input.max}${unit ? ` ${unit}` : ''}.`;
    };
    const clearInvalid = input => input.removeAttribute('aria-invalid');
    const hexToRgba = (hex, alpha) => {
      const value = /^#[0-9a-f]{6}$/i.test(hex) ? hex.slice(1) : '000000';
      const channel = offset => parseInt(value.slice(offset, offset + 2), 16);
      return `rgba(${channel(0)}, ${channel(2)}, ${channel(4)}, ${Math.min(1, Math.max(0, alpha)).toFixed(3)})`;
    };
    const syncPhotoUi = () => {
      photoInfo.textContent = photo ? `${photo.name} — ${photo.width} × ${photo.height} px` : 'No photo chosen.';
      removePhoto.hidden = !photo;
    };
    const syncFillPanels = () => {
      for (const panel of main.querySelectorAll('[data-fill-panel]')) {
        panel.hidden = panel.dataset.fillPanel !== fillMode.value;
      }
    };
    const syncShadowFields = () => {
      shadowFields.hidden = !shadowOn.checked;
    };
    const updateCount = () => {
      charCount.textContent = `${sample.value.length} / ${sample.maxLength}`;
    };
    const clearPresets = () => {
      for (const button of presetButtons) button.setAttribute('aria-pressed', 'false');
    };
    const syncActions = () => {
      download.disabled = !ready || Boolean(busy);
      copy.disabled = !ready || Boolean(busy);
      reset.disabled = Boolean(busy);
      download.textContent = busy === 'download' ? 'Preparing PNG…' : 'Download PNG';
      copy.textContent = busy === 'copy' ? 'Copying PNG…' : 'Copy PNG';
      if (busy === 'download') download.setAttribute('aria-busy', 'true');
      else download.removeAttribute('aria-busy');
      if (busy === 'copy') copy.setAttribute('aria-busy', 'true');
      else copy.removeAttribute('aria-busy');
    };
    const showEmpty = message => {
      ready = false;
      canvas.hidden = true;
      previewEmpty.hidden = false;
      previewEmpty.textContent = message;
      dimensions.textContent = 'No PNG yet';
      syncActions();
    };
    const setValue = (id, value) => { get(id).value = String(value); };
    const setChecked = (id, value) => { get(id).checked = Boolean(value); };

    const render = () => {
      ready = false;
      syncActions();
      if (!busy) announce(exportStatus, '');
      if (!ctx) {
        showEmpty('This browser could not create a canvas preview.');
        announce(status, 'This browser could not create a canvas preview. Try using another browser.');
        return;
      }

      const errors = [
        fieldError(sizeInput, 'a size'),
        fieldError(spacingInput, 'a letter spacing'),
        fieldError(lineHeightInput, 'a line height', ''),
        fieldError(paddingInput, 'padding'),
        fieldError(outlineWidthInput, 'an outline width'),
        ...(shadowOn.checked
          ? [
              fieldError(shadowXInput, 'a shadow X offset'),
              fieldError(shadowYInput, 'a shadow Y offset'),
              fieldError(shadowBlurInput, 'a shadow blur'),
              fieldError(shadowOpacityInput, 'a shadow opacity', '%')
            ]
          : [shadowXInput, shadowYInput, shadowBlurInput, shadowOpacityInput].map(clearInvalid))
      ].filter(Boolean);
      const text = sample.value;
      if (!text.trim()) errors.push('Enter text to preview an image.');
      if (errors.length) {
        showEmpty(text.trim() ? 'Fix the highlighted setting to preview your PNG.' : 'Enter text to preview a transparent PNG.');
        announce(status, errors.join(' '));
        return;
      }
      const mode = fillMode.value;
      const outline = outlineWidthInput.valueAsNumber;
      if (mode === 'hollow' && outline === 0) {
        showEmpty('Hollow text needs an outline wider than 0 px.');
        announce(status, 'Hollow text needs an outline width of at least 1 px. Increase Outline width or choose another fill style.');
        return;
      }
      if (!photo && mode === 'photo') {
        // Keep the preview and downloads working with the solid colour while no image is chosen.
      }

      const lines = text.replace(/\r\n?/g, '\n').split('\n');
      const scale = main.querySelector('input[name="export-scale"]:checked')?.value === '2' ? 2 : 1;
      const family = get('face').value;
      const fontSize = sizeInput.valueAsNumber;
      const spacing = spacingInput.valueAsNumber;
      const lineHeightFactor = lineHeightInput.valueAsNumber;
      const pad = paddingInput.valueAsNumber;
      const bold = get('bold').checked;
      const italic = get('italic').checked;
      const align = get('align').value;
      const font = `${italic ? 'italic ' : ''}${bold ? '700' : '400'} ${fontSize}px ${family}`;
      const configure = target => {
        target.font = font;
        target.textAlign = 'left';
        target.textBaseline = 'alphabetic';
        if ('letterSpacing' in target) target.letterSpacing = `${spacing}px`;
        target.lineJoin = 'round';
        target.lineCap = 'round';
      };

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      configure(ctx);
      const metrics = lines.map(line => {
        const measured = ctx.measureText(line);
        return {
          advance: Math.max(0, measured.width - (line.length ? spacing : 0)),
          left: measured.actualBoundingBoxLeft || 0,
          right: measured.actualBoundingBoxRight || 0,
          ascent: measured.actualBoundingBoxAscent || 0,
          descent: measured.actualBoundingBoxDescent || 0
        };
      });
      const blockWidth = Math.max(1, ...metrics.map(item => item.advance));
      const anchors = metrics.map(item => {
        if (align === 'center') return (blockWidth - item.advance) / 2;
        if (align === 'right') return blockWidth - item.advance;
        return 0;
      });
      const minInkX = Math.min(0, ...metrics.map((item, index) => anchors[index] - item.left));
      const maxInkX = Math.max(blockWidth, ...metrics.map((item, index) => anchors[index] + item.right));
      const lineStep = fontSize * lineHeightFactor;
      const baselineInSlot = (lineStep - fontSize) / 2 + fontSize * 0.8;
      const rawInkTop = Math.min(0, ...metrics.map((item, index) => index * lineStep + baselineInSlot - item.ascent));
      const rawInkBottom = Math.max(lines.length * lineStep, ...metrics.map((item, index) => index * lineStep + baselineInSlot + item.descent));

      const shadowActive = shadowOn.checked && shadowOpacityInput.valueAsNumber > 0;
      const shadowX = shadowActive ? shadowXInput.valueAsNumber : 0;
      const shadowY = shadowActive ? shadowYInput.valueAsNumber : 0;
      const shadowBlur = shadowActive ? shadowBlurInput.valueAsNumber : 0;
      const blurExtent = shadowActive ? Math.ceil(shadowBlur * 1.5) : 0;
      const effectLeft = outline + blurExtent + Math.max(0, -shadowX);
      const effectRight = outline + blurExtent + Math.max(0, shadowX);
      const effectTop = outline + blurExtent + Math.max(0, -shadowY);
      const effectBottom = outline + blurExtent + Math.max(0, shadowY);
      const contentWidth = maxInkX - minInkX;
      const contentHeight = rawInkBottom - rawInkTop;
      const width = Math.ceil(pad * 2 + effectLeft + effectRight + contentWidth);
      const height = Math.ceil(pad * 2 + effectTop + effectBottom + contentHeight);
      const exportWidth = width * scale;
      const exportHeight = height * scale;
      if (exportWidth > 8192 || exportHeight > 8192 || exportWidth * exportHeight > 16000000) {
        showEmpty('Too large for PNG limits. Reduce size or switch export scale.');
        announce(status, scale === 2
          ? 'Image is too large at 2×. Reduce the text size or padding, shorten the text, or switch to 1×.'
          : 'Image is too large. Reduce the text size or padding, or shorten the text.');
        return;
      }

      const offsetX = pad + effectLeft - minInkX;
      const offsetTop = pad + effectTop - rawInkTop;
      const linePositions = lines.map((line, index) => ({
        text: line,
        x: offsetX + anchors[index],
        y: offsetTop + index * lineStep + baselineInSlot
      }));
      const fillTop = pad + effectTop;
      const fillBottom = Math.max(fillTop + 1, height - pad - effectBottom);
      const hasPhoto = Boolean(photo && photo.source);
      const photoFallback = mode === 'photo' && !hasPhoto;

      const paintText = target => {
        configure(target);
        const strokeActive = mode === 'hollow' || outline > 0;
        if (strokeActive) {
          target.strokeStyle = get('outline-colour').value;
          target.lineWidth = mode === 'hollow' ? Math.max(1, outline) : outline * 2;
        }
        if (mode === 'solid' || mode === 'hollow') {
          target.fillStyle = get('colour').value;
        } else if (mode === 'gradient') {
          const gradient = target.createLinearGradient(0, fillTop, 0, fillBottom);
          gradient.addColorStop(0, get('grad-colour-1').value);
          gradient.addColorStop(1, get('grad-colour-2').value);
          target.fillStyle = gradient;
        } else if (mode === 'photo' && hasPhoto) {
          const source = photo.source;
          const sourceWidth = source.naturalWidth || source.width;
          const sourceHeight = source.naturalHeight || source.height;
          const cover = Math.max(contentWidth / sourceWidth, contentHeight / sourceHeight);
          const drawWidth = sourceWidth * cover;
          const drawHeight = sourceHeight * cover;
          const drawX = pad + effectLeft + (contentWidth - drawWidth) / 2;
          const drawY = pad + effectTop + (contentHeight - drawHeight) / 2;
          const pattern = target.createPattern(source, 'no-repeat');
          if (pattern && typeof pattern.setTransform === 'function') {
            pattern.setTransform(new DOMMatrix([cover, 0, 0, cover, drawX, drawY]));
            target.fillStyle = pattern;
          } else {
            target.fillStyle = get('colour').value;
          }
        } else {
          target.fillStyle = get('colour').value;
        }
        for (const line of linePositions) {
          if (!line.text) continue;
          if (strokeActive) target.strokeText(line.text, line.x, line.y);
          if (mode !== 'hollow') target.fillText(line.text, line.x, line.y);
        }
      };

      try {
        canvas.width = exportWidth;
        canvas.height = exportHeight;
        if (shadowActive) {
          const layer = document.createElement('canvas');
          layer.width = exportWidth;
          layer.height = exportHeight;
          const layerCtx = layer.getContext('2d');
          if (layerCtx) {
            layerCtx.setTransform(scale, 0, 0, scale, 0, 0);
            layerCtx.clearRect(0, 0, width, height);
            paintText(layerCtx);
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.clearRect(0, 0, exportWidth, exportHeight);
            ctx.shadowColor = hexToRgba(get('shadow-colour').value, shadowOpacityInput.valueAsNumber / 100);
            ctx.shadowBlur = shadowBlur * scale;
            ctx.shadowOffsetX = shadowX * scale;
            ctx.shadowOffsetY = shadowY * scale;
            ctx.drawImage(layer, 0, 0);
            ctx.shadowColor = 'transparent';
            ctx.shadowBlur = 0;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
          } else {
            ctx.setTransform(scale, 0, 0, scale, 0, 0);
            ctx.clearRect(0, 0, width, height);
            paintText(ctx);
          }
        } else {
          ctx.setTransform(scale, 0, 0, scale, 0, 0);
          ctx.clearRect(0, 0, width, height);
          paintText(ctx);
        }
      } catch {
        showEmpty('Could not draw the image. Try a smaller size or fewer lines.');
        announce(status, 'Could not draw the image. Try a smaller size or fewer lines.');
        return;
      }

      canvas.style.width = `${width}px`;
      canvas.hidden = false;
      previewEmpty.hidden = true;
      const spokenText = text.replace(/\s+/g, ' ').trim().slice(0, 70);
      canvas.setAttribute('aria-label', `${spokenText ? `“${spokenText}”` : 'Text'} on a transparent background, ${exportWidth} by ${exportHeight} pixels`);
      dimensions.textContent = `${exportWidth} × ${exportHeight} px · ${scale}×`;
      ready = typeof canvas.toBlob === 'function';
      syncActions();
      const notes = [];
      if (!ready) notes.push('PNG export is unavailable in this browser.');
      if (photoFallback) notes.push('Choose a photo in the Fill controls to replace the solid fallback.');
      announce(status, `${exportWidth} × ${exportHeight} px at ${scale}×.${notes.length ? ` ${notes.join(' ')}` : ''}`);
    };

    const applyPreset = name => {
      const preset = PRESETS[name];
      if (!preset) return;
      setValue('face', preset.face);
      setValue('size', preset.size);
      setChecked('bold', preset.bold);
      setChecked('italic', preset.italic);
      setValue('align', preset.align);
      setValue('spacing', preset.spacing);
      setValue('line-height', preset.lineHeight);
      setValue('padding', preset.padding);
      setValue('fill-mode', preset.fill);
      setValue('colour', preset.colour);
      setValue('grad-colour-1', preset.gradient[0]);
      setValue('grad-colour-2', preset.gradient[1]);
      setValue('outline-width', preset.outlineWidth);
      setValue('outline-colour', preset.outlineColour);
      setChecked('shadow-on', preset.shadowOn);
      setValue('shadow-x', preset.shadowX);
      setValue('shadow-y', preset.shadowY);
      setValue('shadow-blur', preset.shadowBlur);
      setValue('shadow-colour', preset.shadowColour);
      setValue('shadow-opacity', preset.shadowOpacity);
      syncFillPanels();
      syncShadowFields();
      clearPresets();
      const button = presetButtons.find(item => item.dataset.preset === name);
      if (button) button.setAttribute('aria-pressed', 'true');
      render();
      announce(exportStatus, `${preset.label} preset applied.`);
    };

    const loadPhoto = async file => {
      if (!/^image\/(png|jpeg|webp|gif)$/i.test(file.type)) {
        photoInput.value = '';
        announce(exportStatus, 'Choose a PNG, JPG, WebP or GIF image.');
        return;
      }
      if (file.size > MAX_PHOTO_BYTES) {
        photoInput.value = '';
        announce(exportStatus, 'That image is over 15 MB. Choose a smaller photo.');
        return;
      }
      const token = ++photoToken;
      const url = URL.createObjectURL(file);
      try {
        const image = new Image();
        image.decoding = 'async';
        image.src = url;
        await image.decode();
        if (token !== photoToken) return;
        const sourceWidth = image.naturalWidth || image.width;
        const sourceHeight = image.naturalHeight || image.height;
        if (!sourceWidth || !sourceHeight) throw new Error('empty image');
        if (sourceWidth * sourceHeight > 80000000) throw new Error('image too large');
        const ratio = Math.min(1, MAX_PHOTO_EDGE / Math.max(sourceWidth, sourceHeight));
        let source = image;
        let outWidth = sourceWidth;
        let outHeight = sourceHeight;
        if (ratio < 1) {
          const reduced = document.createElement('canvas');
          outWidth = Math.max(1, Math.round(sourceWidth * ratio));
          outHeight = Math.max(1, Math.round(sourceHeight * ratio));
          reduced.width = outWidth;
          reduced.height = outHeight;
          const reducedCtx = reduced.getContext('2d');
          if (!reducedCtx) throw new Error('canvas unavailable');
          reducedCtx.drawImage(image, 0, 0, outWidth, outHeight);
          source = reduced;
        }
        photo = { source, name: file.name, width: outWidth, height: outHeight };
        syncPhotoUi();
        render();
        announce(exportStatus, `Photo added: ${file.name} — ${outWidth} × ${outHeight} px.`);
      } catch {
        if (token !== photoToken) return;
        photoInput.value = '';
        announce(exportStatus, 'Could not read that image. Try a PNG, JPG, WebP or GIF file.');
      } finally {
        URL.revokeObjectURL(url);
      }
    };

    const canvasToBlob = () => new Promise((resolve, reject) => {
      try {
        canvas.toBlob(blob => {
          if (!blob || !blob.size || blob.type !== 'image/png') reject(new Error('empty PNG'));
          else resolve(blob);
        }, 'image/png');
      } catch (error) {
        reject(error);
      }
    });
    const finishExport = message => {
      busy = null;
      syncActions();
      announce(exportStatus, message);
    };
    const startDownload = async () => {
      if (!ready || busy) return;
      busy = 'download';
      syncActions();
      announce(exportStatus, 'Preparing your PNG…');
      let url;
      const link = document.createElement('a');
      try {
        const blob = await canvasToBlob();
        const exportWidth = canvas.width;
        const exportHeight = canvas.height;
        url = URL.createObjectURL(blob);
        link.href = url;
        link.download = 'transparent-text.png';
        document.body.append(link);
        link.click();
        finishExport(`PNG ready (${exportWidth} × ${exportHeight} px). Download requested. Check your browser’s download controls if it doesn’t appear.`);
      } catch {
        finishExport('Could not create a PNG. Try a smaller image or another browser.');
      } finally {
        link.remove();
        if (url) setTimeout(() => URL.revokeObjectURL(url), 30000);
      }
    };
    const startCopy = async () => {
      if (!ready || busy) return;
      if (!window.isSecureContext || !navigator.clipboard || typeof navigator.clipboard.write !== 'function' || typeof ClipboardItem === 'undefined') {
        announce(exportStatus, 'Copying a PNG image is not supported in this browser. Use Download PNG instead.');
        return;
      }
      busy = 'copy';
      syncActions();
      announce(exportStatus, 'Copying your PNG…');
      try {
        const blob = await canvasToBlob();
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        finishExport('Transparent PNG copied to your clipboard. Paste it into your editor.');
      } catch {
        finishExport('Could not copy the PNG. Allow clipboard access and try again, or use Download PNG.');
      }
    };
    const resetAll = () => {
      if (busy) return;
      photoToken++;
      photo = null;
      form.reset();
      updateCount();
      syncFillPanels();
      syncShadowFields();
      syncPhotoUi();
      clearPresets();
      stage.dataset.backdrop = 'checker';
      render();
      announce(exportStatus, 'Reset to the starting settings.');
    };

    form.addEventListener('submit', event => event.preventDefault());
    main.addEventListener('input', event => {
      const target = event.target;
      if (target === photoInput) return;
      if (target.name === 'backdrop') {
        stage.dataset.backdrop = target.value;
        return;
      }
      if (target === fillMode && fillMode.value === 'hollow' && outlineWidthInput.valueAsNumber < 1) {
        outlineWidthInput.value = '3';
      }
      if (target === sample) updateCount();
      if (target.id === 'fill-mode') syncFillPanels();
      if (target.id === 'shadow-on') syncShadowFields();
      if (target !== sample && target.name !== 'export-scale') clearPresets();
      render();
    });
    photoInput.addEventListener('change', () => {
      const file = photoInput.files && photoInput.files[0];
      if (file) loadPhoto(file);
    });
    removePhoto.addEventListener('click', () => {
      photoToken++;
      photo = null;
      photoInput.value = '';
      syncPhotoUi();
      render();
      announce(exportStatus, 'Photo removed.');
    });
    for (const button of presetButtons) {
      button.addEventListener('click', () => applyPreset(button.dataset.preset));
    }
    download.addEventListener('click', startDownload);
    copy.addEventListener('click', startCopy);
    reset.addEventListener('click', resetAll);

    syncPhotoUi();
    updateCount();
    syncFillPanels();
    syncShadowFields();
    render();
  }

  if (main.dataset.studio === 'letters') {
    const letter = get('letter');
    const status = get('status');
    for (const card of main.querySelectorAll('[data-base]')) {
      const glyph = card.querySelector('.glyph');
      const button = card.querySelector('button');
      const render = () => {
        glyph.textContent = String.fromCodePoint(Number(card.dataset.base) + letter.value.charCodeAt(0) - 65);
        status.textContent = '';
      };
      letter.addEventListener('change', render);
      button.disabled = false;
      button.addEventListener('click', async () => {
        const text = glyph.textContent;
        status.textContent = '';
        try {
          await navigator.clipboard.writeText(text);
          status.textContent = `Copied ${text}.`;
        } catch {
          const selection = window.getSelection();
          if (selection && glyph.textContent === text) {
            const range = document.createRange();
            range.selectNodeContents(glyph);
            selection.removeAllRanges();
            selection.addRange(range);
            if (selection.toString() === text) {
              status.textContent = 'Automatic copy failed. The letter is selected; use your device’s copy command.';
              return;
            }
          }
          status.textContent = 'Automatic copy failed. Select the letter and copy it manually.';
        }
      });
      render();
    }
    letter.disabled = false;
  }

  if (main.dataset.studio === 'letter-page') {
    const status = get('lp-status');
    for (const button of main.querySelectorAll('[data-copy-glyph]')) {
      button.addEventListener('click', async () => {
        const text = button.dataset.copyGlyph;
        const label = button.dataset.copyLabel || 'character';
        status.textContent = '';
        try {
          await navigator.clipboard.writeText(text);
          status.textContent = `Copied ${label}: ${text}`;
        } catch {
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
            ? `Copied ${label}: ${text}`
            : `Automatic copy failed. Select ${text} and copy it manually.`;
        }
      });
    }
  }
})();