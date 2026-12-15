/* Shared opening screen. Do not initialize/modify practice, exam or quick-test state here. */
(() => {
  'use strict';
  function renderExample(slot, example) {
    slot.replaceChildren();
    if (!example) return;
    const heading = document.createElement('h3');
    heading.textContent = 'Exemple resolt: ' + example.title;
    const steps = document.createElement('ol');
    for (const step of example.steps) {
      const row = document.createElement('li');
      row.textContent = step;
      steps.append(row);
    }
    slot.append(heading, steps);
  }

  function reset(screenId, topicId, sense) {
    const screen = document.getElementById(screenId);
    if (!screen) return;
    const help = screen.querySelector('.mi-entry-help');
    const options = screen.querySelector('.mi-entry-options');
    if (!help || !options) return;
    help.open = options.open = false;

    const start = screen.querySelector('.mi-entry-start');
    if (start && /^Comen(?:ça|çar) a practicar/.test(start.textContent.trim())) {
      start.textContent = 'Practica →';
    }

    const links = help.querySelector('.mi-entry-theory-links');
    const legacy = screen.querySelector('[data-mi-entry-legacy]');
    const theory = legacy || screen.querySelector('[data-mi-entry-theory]');
    if (legacy) {
      const quick = legacy.querySelector(':scope > #mi-quick-test-slot');
      const quickSlot = screen.querySelector('[data-mi-entry-quick]');
      quickSlot.replaceChildren();
      if (quick) quickSlot.append(quick);
      links.replaceChildren();
      renderExample(help.querySelector('[data-mi-entry-example]'),
        window.MITopicEntryExamples?.[sense]?.[topicId]);
    }

    // Some original entry panels put the complete-theory link beside errors.
    // Move just the link; retain the saved-error panel and its controls.
    links.querySelectorAll(':scope > [data-mi-entry-relocated]').forEach(link => link.remove());
    for (const link of theory?.querySelectorAll(':scope > a.theory-page-link') || []) {
      link.dataset.miEntryRelocated = '';
      links.append(link);
    }
    const hasFullTheory = Boolean(links.querySelector('a[href]'));
    const summary = theory?.querySelector(':scope > :is(.theory-box,.thbox)');
    if (summary) summary.hidden = hasFullTheory;
    const fallback = help.querySelector('[data-mi-entry-fallback]');
    if (fallback) {
      fallback.replaceChildren();
      fallback.hidden = !legacy || !summary || hasFullTheory;
      if (!fallback.hidden) fallback.append(summary);
    }
  }

  function clearQuick(screenId) {
    document.getElementById(screenId)?.querySelector('[data-mi-entry-quick]')?.replaceChildren();
  }

  window.MITopicEntry = {reset, clearQuick};
})();
