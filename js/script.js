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
  let opening = false;
  const openButton = document.getElementById('open');
  const music = document.getElementById('backgroundMusic');
  openButton.addEventListener('click', () => {
    if (opening) return;
    opening = true;
    openButton.disabled = true;
    if (music) {
      const playback = music.play();
      if (playback && typeof playback.catch === 'function') {
        playback.catch(error => console.error('Unable to start wedding music:', error));
      }
    }
    cover.classList.add('card-fading', 'doors-opening');
    document.body.classList.add('doors-opening');
    setTimeout(() => {
      cover.classList.add('cover-hidden');
      document.body.classList.remove('locked', 'doors-opening');
      main.inert = false;
      main.focus({ preventScroll: true });
    }, still ? 150 : 650);
  });
  document.getElementById('back-button')?.addEventListener('click', () => {
    cover.classList.remove('cover-hidden', 'card-fading', 'doors-opening');
    document.body.classList.remove('doors-opening');
    document.body.classList.add('locked');
    main.inert = true;
    openButton.disabled = false;
    opening = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  const items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const seen = new IntersectionObserver(list => list.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
    }));
    items.forEach(el => seen.observe(el));
  } else items.forEach(el => el.classList.add('in'));
})();
