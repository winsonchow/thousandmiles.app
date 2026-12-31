// thousandmiles.app: copy buttons and the app-screen carousel on the articles and newsroom pages.
// Everything can be read without this file; the carousel still scrolls by hand.
(() => {
  const d = document;
  d.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', () => {
    const src = d.getElementById(b.dataset.copy), out = b.parentNode.querySelector('.ok');
    let text = src.textContent.trim();
    if (b.dataset.copy === 'release') {
      const lines = [];
      for (const el of src.querySelectorAll('h1, h4, p, li')) {
        if (el.closest('.car, .n-about, .n-more, .n-ph3') || el.classList.contains('cap9')) continue;
        if (el.textContent === 'More from the newsroom') break;
        const c = el.cloneNode(true);
        c.querySelectorAll('br').forEach(x => x.replaceWith('\n'));
        if (el.tagName === 'LI') c.querySelectorAll('b').forEach(x => x.append(': '));
        lines.push((el.tagName === 'LI' ? '- ' : '') + c.textContent.trim());
      }
      text = lines.join('\n\n');
    }
    const w = navigator.clipboard && navigator.clipboard.writeText(text);
    (w || Promise.reject()).then(() => {
      // the button itself says it, so the word is always beside what was pressed
      const was = b.dataset.label || (b.dataset.label = b.textContent);
      b.style.minWidth = b.offsetWidth + 'px'; b.textContent = 'Copied'; out.textContent = 'Copied.'; out.classList.add('vh');
      setTimeout(() => { b.textContent = was; }, 2000);
    }, () => { out.classList.remove('vh'); out.textContent = 'Copying is blocked here. Select the text to copy it.'; });
  }));
  const car = d.getElementById('car');
  if (!car) return;
  const figs = [...car.querySelectorAll('figure')], prev = d.getElementById('car-p'), next = d.getElementById('car-n'), say = d.getElementById('car-s');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0;
  const at = k => figs[k].offsetLeft - figs[0].offsetLeft;
  const paint = () => {
    const x = car.scrollLeft, end = car.scrollWidth - car.clientWidth, last = end > 0 && x >= end - 4;
    i = 0; figs.forEach((f, k) => { if (at(k) - 40 <= x) i = k; });
    prev.disabled = x <= 4; next.disabled = last;
    say.textContent = `${last ? figs.length : i + 1} of ${figs.length}`;
  };
  const go = k => car.scrollTo({ left: at(Math.max(0, Math.min(figs.length - 1, k))), behavior: calm ? 'auto' : 'smooth' });
  prev.addEventListener('click', () => go(i - 1));
  next.addEventListener('click', () => go(i + 1));
  car.addEventListener('scroll', paint, { passive: true });
  car.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); }
  });
  addEventListener('resize', paint); paint();
})();
