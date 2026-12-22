(() => {
  const cover = document.getElementById('cover');
  const main = document.getElementById('main');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.toran').forEach(t => {
    for (let i = 0; i < 23; i++) {
      const leaf = document.createElement('b');
      leaf.style.animationDelay = -i * 0.3 + 's';
      t.appendChild(leaf);
    }
  });
  document.body.classList.add('locked');
  main.inert = true;
  document.getElementById('open').addEventListener('click', () => {
    cover.classList.add('open');
    setTimeout(() => {
      cover.remove();
      document.body.classList.remove('locked');
      main.inert = false;
      main.focus({ preventScroll: true });
    }, still ? 0 : 2200);
  });
  const items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const seen = new IntersectionObserver(list => list.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
    }));
    items.forEach(el => seen.observe(el));
  } else items.forEach(el => el.classList.add('in'));
})();
