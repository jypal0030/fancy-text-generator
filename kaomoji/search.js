function initSearch() {
  const workbench = document.getElementById('face-workbench');
  const input = document.getElementById('face-search');
  const empty = document.getElementById('face-empty');
  const count = document.getElementById('face-count');
  const results = document.getElementById('face-results-status');
  const copyStatus = document.getElementById('face-status');
  if (!workbench || !input || !empty || !count || !results) return;

  const normalize = (value) => value.normalize('NFC').toLowerCase().trim();
  const allButtons = workbench.querySelectorAll('button[data-face]');
  const totalFaces = allButtons.length;
  const groups = Array.from(workbench.querySelectorAll('section.face-group[data-tags]'), (section) => {
    const chip = workbench.querySelector(`.face-jumps a[href="#${section.id}"]`);
    const buttons = Array.from(section.querySelectorAll('button[data-face]'), (button) => ({
      button,
      tile: button.parentElement,
      text: normalize(`${button.dataset.face} ${button.dataset.tags || ''} ${button.dataset.name || ''}`),
    }));
    return { section, chip, buttons };
  });

  function filter() {
    const raw = input.value.trim();
    const terms = normalize(raw).split(/\s+/).filter(Boolean);
    let total = 0;
    let visibleGroups = 0;
    for (const { section, chip, buttons } of groups) {
      let groupCount = 0;
      for (const { button, tile, text } of buttons) {
        const matches = terms.every((term) => text.includes(term));
        button.hidden = !matches;
        tile.hidden = !matches;
        if (matches) groupCount++;
      }
      section.hidden = groupCount === 0;
      if (chip) chip.hidden = groupCount === 0;
      if (groupCount) visibleGroups++;
      total += groupCount;
    }
    empty.hidden = total !== 0;
    if (!raw) {
      count.textContent = `${totalFaces} faces across ${groups.length} moods.`;
    } else if (total === 1) {
      count.textContent = `1 of ${totalFaces} faces matches “${raw}”.`;
    } else {
      count.textContent = `${total} of ${totalFaces} faces match “${raw}”.`;
    }
    return { total, visibleGroups, raw };
  }

  let announcement;
  function announce(state) {
    clearTimeout(announcement);
    announcement = setTimeout(() => {
      const message = state.total === 0 ? empty.textContent.trim() : count.textContent;
      if (results.textContent !== message) results.textContent = message;
    }, 250);
  }

  function update(resetAnnouncement) {
    if (copyStatus) copyStatus.textContent = '';
    const state = filter();
    if (resetAnnouncement) {
      clearTimeout(announcement);
      results.textContent = state.total === 0 ? empty.textContent.trim() : count.textContent;
    } else {
      announce(state);
    }
  }

  input.addEventListener('input', () => update(false));
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && input.value) {
      event.preventDefault();
      input.value = '';
      update(true);
    }
  });
  update(true);
}

document.addEventListener('DOMContentLoaded', initSearch);
