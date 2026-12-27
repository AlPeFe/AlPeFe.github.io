// about page: the fixed word and creature react to the scroll, and photos open large.
(() => {
  let cleanup = null;

  const mount = () => {
    const root = document.querySelector('main.sk');
    if (root && root.dataset.ready) return;
    if (cleanup) cleanup();
    cleanup = null;
    if (!root) return;
    root.dataset.ready = '1';

    const ac = new AbortController();
    const { signal } = ac;
    const shout = root.querySelector('.sk-shout');
    const say = root.querySelector('.sk-say');
    const pupils = root.querySelector('.sk-creature .pupils');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

    // the section crossing the middle of the screen picks the words
    const seen = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting || shout.textContent === target.dataset.shout) return;
        shout.textContent = target.dataset.shout;
        say.textContent = target.dataset.say;
        shout.classList.remove('is-writing');
        void shout.offsetWidth;
        shout.classList.add('is-writing');
      });
    }, { rootMargin: '-50% 0px -49% 0px' });
    root.querySelectorAll('[data-shout]').forEach((s) => seen.observe(s));

    const look = (x, y) => {
      if (still) return;
      const box = pupils.ownerSVGElement.getBoundingClientRect();
      const dx = x - (box.left + box.width / 2);
      const dy = y - (box.top + box.height / 3);
      const d = Math.hypot(dx, dy) || 1;
      pupils.setAttribute('transform', `translate(${(dx / d) * 6} ${(dy / d) * 6})`);
    };
    addEventListener('pointermove', (e) => look(e.clientX, e.clientY), { signal, passive: true });
    addEventListener('scroll', () => look(innerWidth / 2, ((scrollY / 6) % innerHeight)), { signal, passive: true });

    const view = root.querySelector('.sk-view');
    const img = view.querySelector('img');
    const cap = view.querySelector('figcaption');
    const shots = [...root.querySelectorAll('.sk-shot button')];
    let at = 0;
    const show = (i) => {
      at = (i + shots.length) % shots.length;
      img.src = shots[at].dataset.full;
      img.alt = shots[at].querySelector('img').alt;
      cap.textContent = shots[at].dataset.meta;
    };
    shots.forEach((b, i) => b.addEventListener('click', () => { show(i); view.showModal(); }, { signal }));
    view.addEventListener('click', (e) => {
      const step = e.target.closest('[data-step]');
      if (step) show(at + Number(step.dataset.step));
      else if (e.target === view || e.target.closest('[data-close]')) view.close();
    }, { signal });
    view.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') show(at - 1);
      if (e.key === 'ArrowRight') show(at + 1);
    }, { signal });
    let downX = null;
    img.addEventListener('pointerdown', (e) => { downX = e.clientX; }, { signal });
    img.addEventListener('pointerup', (e) => {
      if (downX !== null && Math.abs(e.clientX - downX) > 40) show(at + (e.clientX < downX ? 1 : -1));
      downX = null;
    }, { signal });

    cleanup = () => {
      ac.abort();
      seen.disconnect();
      if (view.open) view.close();
    };
  };

  addEventListener('pjax:swap', mount);
  mount();
})();
