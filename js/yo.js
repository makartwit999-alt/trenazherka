/* Живая Ё: смотрит туда, где палец или мышь, радуется верному ответу и опускает глаза от ошибки */
(A => {
  'use strict';
  const all = () => document.querySelectorAll('.yo'), rest = new WeakMap(); let frame = 0;
  const face = '<g transform="translate(-16) scale(1.06)"><use href="#yo-letter"/><g class="tongue"><use href="#yo-tongue"/></g></g><g class="eyes"><use href="#yo-eyes"/><g class="look"><use href="#yo-look"/></g></g>';
  A.yo = {
    mark: (cls = '') => `<svg class="mark yo ${cls}" viewBox="-200 -200 400 400" aria-hidden="true"><path class="bubble" d="M0-190C104-190 188-108 188-6S104 178 0 178q-38 0-71-13-34 27-86 29 25-30 27-66-58-52-58-134C-188-108-104-190 0-190z"/>${face}</svg>`,
    seal: (cls = '') => `<svg class="seal yo ${cls}" viewBox="-1000 -1000 2000 2000" aria-hidden="true"><use href="#logo-ring" x="-1000" y="-1000" width="2000" height="2000"/><circle class="core" r="600"/><g transform="translate(20 10) scale(3.05)"><g class="face">${face}</g></g></svg>`,
    react(ok) { all().forEach(m => { m.classList.remove('yes', 'no'); void m.getBoundingClientRect(); m.classList.add(ok ? 'yes' : 'no'); clearTimeout(rest.get(m)); rest.set(m, setTimeout(() => m.classList.remove('yes', 'no'), 1500)); }); },
  };
  const look = e => {
    if (frame || (e.type === 'pointermove' && e.pointerType === 'touch')) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      for (const m of all()) {
        const r = m.querySelector('.eyes').getBoundingClientRect(); if (!r.width || r.bottom < 0) continue;
        const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, d = Math.hypot(x, y) || 1, k = 16 * Math.min(1, d / r.width / 2);
        m.style.setProperty('--x', `${(x / d * k).toFixed(1)}px`); m.style.setProperty('--y', `${(y / d * k).toFixed(1)}px`);
      }
    });
  };
  addEventListener('pointermove', look, { passive: true }); addEventListener('pointerdown', look, { passive: true });
  document.addEventListener('click', e => { if (e.target.closest('.seal')) A.yo.react(true); });
})(window.APP);
