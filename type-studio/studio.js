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
    // Hub explorer: six text-safe core styles for any letter.
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const letterSelect = get('letter');
    const status = get('status');
    const openLink = get('gi-open-letter');
    const doubleStruckEx = { C: 0x2102, H: 0x210D, N: 0x2115, P: 0x2119, Q: 0x211A, R: 0x211D, Z: 0x2124 };
    const hubMaps = {
      'bold-serif': i => String.fromCodePoint(0x1D400 + i),
      'bold-script': i => String.fromCodePoint(0x1D4D0 + i),
      'bold-fraktur': i => String.fromCodePoint(0x1D56C + i),
      'double-struck': i => String.fromCodePoint(doubleStruckEx[letters[i]] || (0x1D538 + i)),
      'circled': i => String.fromCodePoint(0x24B6 + i),
      'squared': i => String.fromCodePoint(0x1F130 + i)
    };
    const specs = [...main.querySelectorAll('[data-spec]')];
    const copyHubText = async text => {
      try {
        await navigator.clipboard.writeText(text);
        return true;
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
        return ok;
      }
    };
    const renderHub = () => {
      const index = Math.max(0, letters.indexOf(letterSelect.value));
      const L = letters[index];
      for (const card of specs) {
        const glyph = card.querySelector('.glyph');
        const button = card.querySelector('[data-spec-copy]');
        if (glyph) glyph.textContent = hubMaps[card.dataset.spec](index);
        if (button) {
          button.disabled = false;
          button.setAttribute('aria-label', `Copy ${card.dataset.name} letter ${L}`);
        }
      }
      if (openLink) {
        openLink.href = `${L.toLowerCase()}/`;
        openLink.textContent = `Open the full page for Letter ${L} →`;
      }
      if (status && !status.dataset.sticky) status.textContent = '';
    };
    if (letterSelect) {
      letterSelect.addEventListener('change', () => {
        if (status) status.dataset.sticky = '';
        renderHub();
      });
      renderHub();
    }
    for (const card of specs) {
      const button = card.querySelector('[data-spec-copy]');
      if (!button) continue;
      button.addEventListener('click', async () => {
        const glyph = card.querySelector('.glyph');
        const text = glyph ? glyph.textContent : '';
        const L = letters[Math.max(0, letters.indexOf(letterSelect.value))];
        const ok = await copyHubText(text);
        if (ok) {
          status.dataset.sticky = '1';
          status.textContent = `Copied ${text} (${card.dataset.name}, letter ${L}).`;
        } else if (glyph) {
          const selection = window.getSelection();
          const range = document.createRange();
          range.selectNodeContents(glyph);
          if (selection) {
            selection.removeAllRanges();
            selection.addRange(range);
          }
          status.dataset.sticky = '1';
          status.textContent = 'Automatic copy failed. The letter is selected; use your device’s copy command.';
        }
      });
    }
  }

  if (main.dataset.studio === 'letter-page') {
    const CP = n => String.fromCodePoint(n);
    const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const upperFrom = (start, ex = {}) => {
      const out = {};
      LETTERS.split('').forEach((L, i) => { out[L] = CP(ex[L] || start + i); });
      return out;
    };
    const lowerFrom = (start, ex = {}) => {
      const out = {};
      LETTERS.split('').forEach((L, i) => {
        const l = L.toLowerCase();
        out[l] = CP(ex[l] || start + i);
      });
      return out;
    };
    const makeMap = (uStart, lStart, uEx = {}, lEx = {}) => ({ upper: upperFrom(uStart, uEx), lower: lowerFrom(lStart, lEx) });
    const BASE_MAPS = {
      'bold-serif': makeMap(0x1D400, 0x1D41A),
      'italic-serif': makeMap(0x1D434, 0x1D44E, {}, { h: 0x210E }),
      'bold-italic-serif': makeMap(0x1D468, 0x1D482),
      'script': makeMap(0x1D49C, 0x1D4B6,
        { B: 0x212C, E: 0x2130, F: 0x2131, H: 0x210B, I: 0x2110, L: 0x2112, M: 0x2133, R: 0x211B },
        { e: 0x212F, g: 0x210A, o: 0x2134 }),
      'bold-script': makeMap(0x1D4D0, 0x1D4EA),
      'fraktur': makeMap(0x1D504, 0x1D51E, { C: 0x212D, H: 0x210C, I: 0x2111, R: 0x211C, Z: 0x2128 }),
      'bold-fraktur': makeMap(0x1D56C, 0x1D586),
      'double-struck': makeMap(0x1D538, 0x1D552,
        { C: 0x2102, H: 0x210D, N: 0x2115, P: 0x2119, Q: 0x211A, R: 0x211D, Z: 0x2124 }),
      'sans': makeMap(0x1D5A0, 0x1D5BA),
      'bold-sans': makeMap(0x1D5D4, 0x1D5EE),
      'italic-sans': makeMap(0x1D608, 0x1D622),
      'bold-italic-sans': makeMap(0x1D63C, 0x1D656),
      'monospace': makeMap(0x1D670, 0x1D68A),
      'circled': { upper: upperFrom(0x24B6), lower: lowerFrom(0x24D0) },
      'parenthesized': { upper: upperFrom(0x1F110), lower: lowerFrom(0x249C) },
      'squared': { upper: upperFrom(0x1F130), lower: null },
      'fullwidth': { upper: upperFrom(0xFF21), lower: lowerFrom(0xFF41) }
    };
    const VARIANT_MAPS = {
      'small-cap': upperFrom(0, { A: 0x1D00, B: 0x0299, C: 0x1D04, D: 0x1D05, E: 0x1D07, G: 0x0262, H: 0x029C, I: 0x026A, J: 0x1D0A, K: 0x1D0B, L: 0x029F, M: 0x1D0D, N: 0x0274, O: 0x1D0F, P: 0x1D18, R: 0x0280, T: 0x1D1B, U: 0x1D1C, V: 0x1D20, W: 0x1D21, Y: 0x028F, Z: 0x1D22 }),
      'sup-cap': upperFrom(0, { A: 0x1D2C, B: 0x1D2E, D: 0x1D30, E: 0x1D31, G: 0x1D33, H: 0x1D34, I: 0x1D35, J: 0x1D36, K: 0x1D37, L: 0x1D38, M: 0x1D39, N: 0x1D3A, O: 0x1D3C, P: 0x1D3E, R: 0x1D3F, T: 0x1D40, U: 0x1D41, V: 0x2C7D, W: 0x1D42 }),
      'sup-small': upperFrom(0, { A: 0x1D43, B: 0x1D47, C: 0x1D9C, D: 0x1D48, E: 0x1D49, F: 0x1DA0, G: 0x1D4D, H: 0x02B0, I: 0x2071, J: 0x02B2, K: 0x1D4F, L: 0x02E1, M: 0x1D50, N: 0x207F, O: 0x1D52, P: 0x1D56, R: 0x02B3, S: 0x02E2, T: 0x1D57, U: 0x1D58, V: 0x1D5B, W: 0x02B7, X: 0x02E3, Y: 0x02B8, Z: 0x1DBB }),
      'sub-small': upperFrom(0, { A: 0x2090, E: 0x2091, H: 0x2095, I: 0x1D62, J: 0x2C7C, K: 0x2096, L: 0x2097, M: 0x2098, N: 0x2099, O: 0x2092, P: 0x209A, R: 0x1D63, S: 0x209B, T: 0x209C, U: 0x1D64, V: 0x1D65, X: 0x2093 }),
      'turned': upperFrom(0, { A: 0x2C6F, E: 0x018E })
    };
    const mapChar = (map, ch) => {
      if (!/[A-Za-z]/.test(ch)) return ch;
      const U = ch.toUpperCase();
      if (ch >= 'a' && ch <= 'z' && map.lower && map.lower[ch]) return map.lower[ch];
      if (map.upper && map.upper[U]) return map.upper[U];
      if (map.lower && map.lower[ch.toLowerCase()]) return map.lower[ch.toLowerCase()];
      return ch;
    };
    const mapText = (baseId, text) => {
      const map = BASE_MAPS[baseId];
      if (!map) return text;
      return [...text].map(ch => mapChar(map, ch)).join('');
    };

    const cards = [...main.querySelectorAll('.gi-card')];
    const cardById = {};
    for (const card of cards) cardById[card.dataset.style] = card;
    const status = get('lp-status');
    const heroStatus = get('gi-hero-status');
    const labStatus = get('gi-lab-status');
    const trayStatus = get('gi-tray-status');
    const announce = (node, message) => { if (node && node.textContent !== message) node.textContent = message; };
    const fallbackLetter = main.dataset.letter || 'A';

    const copyText = async text => {
      try {
        await navigator.clipboard.writeText(text);
        return true;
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
      return ok;
    };

    const renderCard = (card, text) => {
      const kind = card.dataset.kind;
      if (kind === 'frame') return { text: card.dataset.open + mapText(card.dataset.base, text) + card.dataset.close, isWord: true };
      if (kind === 'mark') {
        const mark = card.dataset.mark || '';
        return {
          text: [...text].map(ch => {
            const styled = mapChar(BASE_MAPS[card.dataset.base], ch);
            return /[A-Za-z]/.test(ch) ? styled + mark : styled;
          }).join(''),
          isWord: true
        };
      }
      if (kind === 'variable') {
        const variant = card.dataset.var;
        if (variant === 'lower-circled' || variant === 'lower-parenthesized') {
          const low = variant === 'lower-circled' ? BASE_MAPS.circled.lower : BASE_MAPS.parenthesized.lower;
          return { text: [...text].map(ch => (/[A-Za-z]/.test(ch) ? low[ch.toLowerCase()] : ch)).join(''), isWord: true };
        }
        return { text: card.dataset.glyph, isWord: false };
      }
      if (kind === 'base') return { text: mapText(card.dataset.style, text), isWord: true };
      return { text: card.dataset.glyph, isWord: false };
    };

    const mixText = (baseId, frameId, markId, text) => {
      const mark = markId && cardById[markId] ? cardById[markId].dataset.mark || '' : '';
      let out = [...text].map(ch => {
        const styled = mapChar(BASE_MAPS[baseId] || BASE_MAPS['bold-serif'], ch);
        return mark && /[A-Za-z]/.test(ch) ? styled + mark : styled;
      }).join('');
      const frame = frameId && cardById[frameId] ? cardById[frameId] : null;
      if (frame && frame.dataset.kind === 'frame') out = frame.dataset.open + out + frame.dataset.close;
      return out;
    };

    // ---- Initial plate ----
    const plateGlyph = main.querySelector('[data-plate-glyph]');
    const plateStyle = main.querySelector('[data-plate-style]');
    const plateIndexEl = main.querySelector('[data-plate-index]');
    const plateNext = main.querySelector('[data-plate-next]');
    const plateCopy = main.querySelector('[data-plate-copy]');
    const plateL = main.dataset.letter || 'A';
    let plateIndex = Math.max(0, cards.findIndex(card => card.dataset.style === main.dataset.featured));
    const renderPlate = () => {
      if (!cards.length) return;
      const card = cards[plateIndex];
      if (plateGlyph) plateGlyph.textContent = card.dataset.glyph;
      if (plateStyle) plateStyle.textContent = card.dataset.name;
      if (plateIndexEl) plateIndexEl.textContent = `Treatment ${plateIndex + 1} of ${cards.length}`;
      if (plateCopy) {
        plateCopy.dataset.copyGlyph = card.dataset.glyph;
        plateCopy.dataset.copyLabel = `${card.dataset.name} ${plateL}`;
        plateCopy.textContent = 'Copy treatment';
      }
    };
    if (plateNext) {
      plateNext.addEventListener('click', () => {
        if (!cards.length) return;
        plateIndex = (plateIndex + 1) % cards.length;
        renderPlate();
      });
    }
    renderPlate();

    // ---- Copy buttons (cards, quick picks, word rows, tables) ----
    main.addEventListener('click', async event => {
      const button = event.target.closest('[data-copy-glyph]');
      if (!button) return;
      const text = button.dataset.copyGlyph;
      const label = button.dataset.copyLabel || 'character';
      const ok = await copyText(text);
      const target = button.closest('.gi-hero') ? heroStatus : status;
      announce(target, ok ? `Copied ${label}: ${text}` : `Automatic copy failed. Select ${text} and copy it manually.`);
      if (ok && !button.classList.contains('gi-pick')) {
        const original = button.dataset.originalText || button.textContent;
        button.dataset.originalText = original;
        button.textContent = 'Copied';
        window.setTimeout(() => {
          if (button.dataset.originalText === original) button.textContent = original;
        }, 1400);
      }
    });

    // ---- Atelier lab: stage, treatments, examples, surfaces ----
    const wordInput = get('gi-word');
    const surfaceSelect = get('gi-surface');
    const treatmentSelect = get('gi-treatment');
    const stage = get('gi-stage');
    const copyPreview = get('gi-copy-preview');
    const labForm = get('gi-lab-form');
    const currentWord = () => {
      const raw = wordInput ? wordInput.value.replace(/\s+/g, ' ').trim() : '';
      return (raw || fallbackLetter).slice(0, 18);
    };
    const selectedTreatment = () => (treatmentSelect && cardById[treatmentSelect.value]) || cards[0];

    const renderStage = () => {
      if (!stage || !wordInput) return;
      const word = currentWord();
      const card = selectedTreatment();
      if (!card) return;
      const result = renderCard(card, word);
      const size = word.length <= 3 ? 'short' : word.length <= 7 ? 'medium' : 'long';
      const surface = surfaceSelect ? surfaceSelect.value : 'monogram';
      stage.dataset.surface = surface;
      stage.dataset.style = card.dataset.style;
      stage.dataset.rendered = result.text;

      const wrap = document.createElement('div');
      wrap.className = 'gi-surface';
      wrap.dataset.surface = surface;
      wrap.dataset.size = size;

      const makeWord = className => {
        const el = document.createElement('span');
        el.className = className;
        el.textContent = result.text;
        return el;
      };
      const makeNote = text => {
        const p = document.createElement('p');
        p.className = 'gi-surface-note';
        p.textContent = text;
        return p;
      };
      const singleNote = result.isWord ? '' : ` Single-letter treatment — showing the capital ${fallbackLetter}; choose a word-ready treatment to set the whole word.`;

      if (surface === 'bio') {
        const row = document.createElement('div');
        row.className = 'gi-bio';
        const avatar = document.createElement('span');
        avatar.className = 'gi-avatar';
        avatar.setAttribute('aria-hidden', 'true');
        avatar.textContent = fallbackLetter;
        const textBox = document.createElement('div');
        textBox.className = 'gi-bio-text';
        const note = document.createElement('span');
        note.className = 'gi-bio-note';
        note.textContent = `Profile preview · plain bio line${singleNote}`;
        textBox.append(makeWord('gi-word'), note);
        row.append(avatar, textBox);
        wrap.append(row);
      } else if (surface === 'username') {
        const pill = document.createElement('div');
        pill.className = 'gi-handle';
        const at = document.createElement('span');
        at.setAttribute('aria-hidden', 'true');
        at.textContent = '@';
        pill.append(at, makeWord('gi-word'));
        const plain = word.toLowerCase().replace(/[^a-z0-9._]/g, '') || fallbackLetter.toLowerCase();
        wrap.append(pill, makeNote(`Handle preview · plain fallback @${plain}. Most apps only accept ordinary letters in usernames.${singleNote}`));
      } else if (surface === 'title') {
        const cardBox = document.createElement('div');
        cardBox.className = 'gi-title-card';
        cardBox.append(makeWord('gi-word'));
        wrap.append(cardBox, makeNote(`Title card preview · 16:9 slide${singleNote}`));
      } else {
        const badge = document.createElement('div');
        badge.className = 'gi-surface-badge';
        badge.append(makeWord('gi-word'));
        wrap.append(badge, makeNote(`Monogram badge preview · ring plate${singleNote}`));
      }
      stage.replaceChildren(wrap);
      if (copyPreview) {
        copyPreview.dataset.copyValue = result.text;
        copyPreview.dataset.copyName = card.dataset.name;
        copyPreview.dataset.copyIsWord = result.isWord ? '1' : '0';
      }
      renderTray();
    };

    if (wordInput) {
      wordInput.addEventListener('input', () => {
        announce(labStatus, '');
        renderStage();
        renderMixer();
      });
    }
    if (surfaceSelect) surfaceSelect.addEventListener('change', renderStage);
    if (treatmentSelect) treatmentSelect.addEventListener('change', () => {
      announce(labStatus, '');
      renderStage();
    });
    for (const example of main.querySelectorAll('[data-example-word]')) {
      example.addEventListener('click', () => {
        if (!wordInput) return;
        wordInput.value = example.dataset.exampleWord;
        announce(labStatus, `Previewing “${example.dataset.exampleWord}”.`);
        renderStage();
        renderMixer();
      });
    }
    if (labForm) {
      labForm.addEventListener('submit', event => {
        event.preventDefault();
        renderStage();
        renderMixer();
      });
    }
    if (copyPreview) {
      copyPreview.addEventListener('click', async () => {
        const text = copyPreview.dataset.copyValue || '';
        const name = copyPreview.dataset.copyName || 'treatment';
        const isWord = copyPreview.dataset.copyIsWord === '1';
        announce(labStatus, '');
        const ok = await copyText(text);
        announce(labStatus, ok
          ? (isWord ? `Copied “${text}” in ${name}.` : `Copied ${text} (${name}, single-letter treatment).`)
          : `Automatic copy failed. Select the preview text and copy it manually.`);
      });
    }

    // ---- Custom mixer ----
    const mixBase = get('gi-mix-base');
    const mixFrame = get('gi-mix-frame');
    const mixMark = get('gi-mix-mark');
    const mixOut = get('gi-mix-out');
    const mixCopy = get('gi-mix-copy');
    const mixPin = get('gi-pin-mix');
    const mixValues = () => ({
      base: mixBase ? mixBase.value : 'bold-serif',
      frame: mixFrame ? mixFrame.value : '',
      mark: mixMark ? mixMark.value : ''
    });
    const renderMixer = () => {
      if (!mixOut) return;
      const values = mixValues();
      mixOut.textContent = mixText(values.base, values.frame, values.mark, currentWord());
      const pinnedMix = pinned.find(item => item.type === 'mix');
      if (pinnedMix) {
        pinnedMix.mix = values;
        renderTray();
      }
    };
    if (mixBase && mixFrame && mixMark) {
      for (const select of [mixBase, mixFrame, mixMark]) {
        select.addEventListener('change', () => {
          announce(labStatus, '');
          renderMixer();
        });
      }
    }
    if (mixCopy) {
      mixCopy.addEventListener('click', async () => {
        const text = mixOut ? mixOut.textContent : '';
        const ok = await copyText(text);
        announce(labStatus, ok ? `Copied custom mix: ${text}` : 'Automatic copy failed. Select the mixed text and copy it manually.');
      });
    }
    if (mixPin) {
      mixPin.addEventListener('click', () => {
        const existing = pinned.findIndex(item => item.type === 'mix');
        if (existing >= 0) {
          pinned.splice(existing, 1);
          mixPin.textContent = 'Pin mix';
          mixPin.setAttribute('aria-pressed', 'false');
          announce(labStatus, 'Removed the custom mix from the compare tray.');
        } else if (pinned.length >= MAX_PINS) {
          announce(labStatus, 'Compare tray is full (3). Remove one pinned style to add the mix.');
          return;
        } else {
          pinned.push({ id: 'mix', type: 'mix', name: 'Custom mix', mix: mixValues() });
          mixPin.textContent = 'Unpin mix';
          mixPin.setAttribute('aria-pressed', 'true');
          announce(labStatus, 'Pinned the custom mix to the compare tray.');
        }
        renderTray();
      });
    }

    // ---- Compare tray ----
    const MAX_PINS = 3;
    const pinned = [];
    const tray = get('gi-tray');
    const trayItems = get('gi-tray-items');
    const trayCount = get('gi-tray-count');
    const trayClear = get('gi-tray-clear');
    const pinButton = id => {
      const card = cardById[id];
      return card ? card.querySelector('[data-pin-style]') : null;
    };
    const setPinButton = (id, on) => {
      const button = pinButton(id);
      if (!button) return;
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
      button.textContent = on ? 'Pinned' : 'Pin';
    };
    const trayPreview = (item, word) => {
      if (item.type === 'mix') return mixText(item.mix.base, item.mix.frame, item.mix.mark, word);
      const card = cardById[item.id];
      if (!card) return '';
      return renderCard(card, word).text;
    };
    const renderTray = () => {
      if (!tray) return;
      tray.hidden = pinned.length === 0;
      if (trayCount) trayCount.textContent = `${pinned.length} of ${MAX_PINS} pinned`;
      if (!trayItems) return;
      const word = currentWord();
      trayItems.replaceChildren(...pinned.map(item => {
        const box = document.createElement('div');
        box.className = 'gi-tray-item';
        const preview = document.createElement('span');
        preview.className = 'gi-tray-word';
        preview.textContent = trayPreview(item, word);
        const name = document.createElement('span');
        name.className = 'gi-tray-name';
        name.textContent = item.type === 'mix' ? 'Custom mix' : item.name;
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'gi-btn gi-tray-remove';
        remove.dataset.removePin = item.type === 'mix' ? 'mix' : item.id;
        remove.textContent = 'Remove';
        remove.setAttribute('aria-label', `Remove ${item.name} from compare tray`);
        box.append(preview, name, remove);
        return box;
      }));
    };
    const togglePin = id => {
      const index = pinned.findIndex(item => item.type === 'card' && item.id === id);
      if (index >= 0) {
        pinned.splice(index, 1);
        setPinButton(id, false);
        announce(status, `Removed ${cardById[id].dataset.name} from the compare tray.`);
      } else {
        if (pinned.length >= MAX_PINS) {
          announce(status, 'Compare tray is full (3). Remove one pinned style to add another.');
          return;
        }
        pinned.push({ id, type: 'card', name: cardById[id].dataset.name });
        setPinButton(id, true);
        announce(status, `Pinned ${cardById[id].dataset.name}. ${pinned.length} of ${MAX_PINS} slots used.`);
      }
      renderTray();
    };
    main.addEventListener('click', event => {
      const pinBtn = event.target.closest('[data-pin-style]');
      if (pinBtn) togglePin(pinBtn.dataset.pinStyle);
      const removeBtn = event.target.closest('[data-remove-pin]');
      if (removeBtn) {
        const id = removeBtn.dataset.removePin;
        const index = pinned.findIndex(item => (item.type === 'mix' ? 'mix' : item.id) === id);
        if (index < 0) return;
        const [removed] = pinned.splice(index, 1);
        if (removed.type === 'card') setPinButton(removed.id, false);
        if (removed.type === 'mix' && mixPin) { mixPin.textContent = 'Pin mix'; mixPin.setAttribute('aria-pressed', 'false'); }
        announce(status, `Removed ${removed.name} from the compare tray.`);
        renderTray();
      }
    });
    if (trayClear) {
      trayClear.addEventListener('click', () => {
        for (const item of pinned) if (item.type === 'card') setPinButton(item.id, false);
        if (mixPin) { mixPin.textContent = 'Pin mix'; mixPin.setAttribute('aria-pressed', 'false'); }
        pinned.length = 0;
        announce(status, 'Cleared the compare tray.');
        renderTray();
      });
    }

    // ---- PNG plate (1200 × 630) ----
    const downloadBtn = get('gi-download-plate');
    const drawPlate = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 630;
      const ctx = canvas.getContext('2d');
      const rootStyle = getComputedStyle(main.querySelector('.gi') || main);
      const gemColor = rootStyle.getPropertyValue('--gi-gem').trim() || '#a8843a';
      const accent = rootStyle.getPropertyValue('--gi-accent').trim() || '#7a5a1e';
      const dark = document.documentElement.dataset.studioTheme === 'dark';
      const bg = dark ? '#0f1115' : '#f4eddf';
      const panel = dark ? '#171a20' : '#fdf9f0';
      const ink = dark ? '#f2ebdc' : '#1c1a17';
      const muted = dark ? '#b7af9f' : '#5a5348';
      const L = fallbackLetter;
      const gemName = main.dataset.gemName || '';
      const card = selectedTreatment();
      const result = renderCard(card, currentWord());

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1200, 630);
      const glow = ctx.createRadialGradient(930, 70, 20, 930, 70, 620);
      const glowHex = /^#[0-9a-f]{6}$/i.test(gemColor) ? gemColor : '#a8843a';
      glow.addColorStop(0, `${glowHex}38`);
      glow.addColorStop(1, `${glowHex}00`);
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 1200, 630);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      ctx.strokeRect(34, 34, 1132, 562);
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1;
      ctx.strokeRect(46, 46, 1108, 538);
      ctx.globalAlpha = 1;

      const cx = 300;
      const cy = 315;
      const r = 206;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(cx, cy, r + 6, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = glowHex;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx, cy, r - 2, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(cx, cy, r - 20, 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = 0.6;
      ctx.beginPath(); ctx.arc(cx, cy, r - 50, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 36; i++) {
        const angle = (i / 36) * Math.PI * 2 - Math.PI / 2;
        const major = i % 6 === 0;
        const r1 = r - 42;
        const r2 = r - (major ? 24 : 31);
        ctx.globalAlpha = major ? 0.95 : 0.5;
        ctx.lineWidth = major ? 3 : 1.4;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1);
        ctx.lineTo(cx + Math.cos(angle) * r2, cy + Math.sin(angle) * r2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(angle) * (r - 12), cy + Math.sin(angle) * (r - 12), 4.2, 0, Math.PI * 2);
        ctx.fill();
      }

      const glyphStack = '"Segoe UI Symbol","Cambria Math","Apple Symbols","Noto Sans Math","Noto Sans Symbols 2","Segoe UI Historic",sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = ink;
      let fontSize = 176;
      do {
        ctx.font = `${fontSize}px ${glyphStack}`;
        if (ctx.measureText(result.text).width <= 268) break;
        fontSize -= 8;
      } while (fontSize > 34);
      ctx.fillText(result.text, cx, cy + 4);

      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = accent;
      ctx.font = '700 20px system-ui, "Segoe UI", sans-serif';
      ctx.fillText('FANCYFONTY  ·  GILDED INDEX', 566, 138);
      ctx.fillStyle = ink;
      ctx.font = '700 88px "Palatino Linotype", "Book Antiqua", Palatino, Georgia, serif';
      ctx.fillText(`Letter ${L}`, 560, 232);
      const rowGlyphs = ['bold-serif', 'bold-script', 'bold-fraktur', 'double-struck', 'circled']
        .map(id => (cardById[id] ? cardById[id].dataset.glyph : ''))
        .filter(Boolean)
        .join('  ');
      ctx.fillStyle = accent;
      ctx.font = `52px ${glyphStack}`;
      ctx.fillText(rowGlyphs, 562, 318);
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = accent;
      ctx.fillRect(560, 350, 552, 2);
      ctx.globalAlpha = 1;
      ctx.fillStyle = ink;
      ctx.font = '700 30px system-ui, "Segoe UI", sans-serif';
      ctx.fillText(`${card.dataset.name}  ·  36 treatments`, 562, 404);
      ctx.fillStyle = accent;
      ctx.font = '700 22px system-ui, "Segoe UI", sans-serif';
      ctx.fillText(`${gemName} chapter  ·  ${result.isWord ? 'word plate' : 'single letter'}`, 562, 446);
      ctx.fillStyle = muted;
      ctx.font = '500 20px system-ui, "Segoe UI", sans-serif';
      ctx.fillText(`fancyfonty.com/type-studio/fancy-letters/${L.toLowerCase()}/`, 562, 548);
      return canvas;
    };
    if (downloadBtn) {
      downloadBtn.addEventListener('click', () => {
        const canvas = drawPlate();
        announce(labStatus, 'Preparing your plate PNG…');
        const save = blob => {
          if (!blob) {
            announce(labStatus, 'The plate could not be created in this browser. Try again or take a screenshot instead.');
            return;
          }
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = `fancyfonty-letter-${fallbackLetter.toLowerCase()}-plate.png`;
          document.body.appendChild(link);
          link.click();
          link.remove();
          window.setTimeout(() => URL.revokeObjectURL(url), 2000);
          announce(labStatus, 'Plate PNG downloaded (1200 × 630).');
        };
        if (canvas.toBlob) canvas.toBlob(save, 'image/png');
        else announce(labStatus, 'The plate could not be created in this browser. Try again or take a screenshot instead.');
      });
    }

    // ---- Device support check (canvas heuristic; clearly labelled) ----
    const checkBtn = get('gi-check-device');
    const glyphStack = '"Segoe UI Symbol","Cambria Math","Apple Symbols","Noto Sans Math","Noto Sans Symbols 2","Segoe UI Historic",sans-serif';
    const drawSignature = (font, text) => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      ctx.font = `42px ${font}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#000';
      ctx.fillText(text, 32, 32);
      return canvas.toDataURL();
    };
    const glyphLooksDrawn = text => drawSignature(glyphStack, text) !== drawSignature('"__gi_missing_font__", monospace', text);
    if (checkBtn) {
      checkBtn.addEventListener('click', () => {
        const card = selectedTreatment();
        if (!card) return;
        const result = renderCard(card, currentWord());
        let visible = [...result.text].filter(ch => ch.trim() && !/\p{M}/u.test(ch));
        try { visible = [...new Set(visible)]; } catch { visible = visible.filter((ch, i) => visible.indexOf(ch) === i); }
        const missing = visible.filter(ch => !glyphLooksDrawn(ch));
        if (!missing.length) {
          announce(labStatus, `Checked on this device: all ${visible.length} visible characters drew a glyph. Checked on this device — not a guarantee for other apps.`);
        } else {
          const list = missing.map(ch => `U+${ch.codePointAt(0).toString(16).toUpperCase()}`).join(', ');
          announce(labStatus, `Checked on this device: ${missing.length} character${missing.length === 1 ? '' : 's'} may show as a box (${list}). Try another treatment. Checked on this device — not a guarantee for other apps.`);
        }
      });
    }

    // ---- Init ----
    renderStage();
    renderMixer();
    renderTray();
  }
})();
