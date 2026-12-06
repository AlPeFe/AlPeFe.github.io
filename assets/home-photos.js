(() => {
  const LAST_HERO_KEY = 'alpefe:last-home-hero';
  const FALLBACK_SRC = 'assets/photo-placeholder.svg';
  let manifestPromise = null;

  const readLastHero = () => {
    try {
      return sessionStorage.getItem(LAST_HERO_KEY) || '';
    } catch {
      return '';
    }
  };

  const saveLastHero = (id) => {
    if (!id) return;
    try {
      sessionStorage.setItem(LAST_HERO_KEY, id);
    } catch {
      // Ignore storage errors in private mode
    }
  };

  const pickRandomIndex = (length, excludeIdx = -1) => {
    if (length <= 1) return 0;
    let idx = Math.floor(Math.random() * length);
    if (idx === excludeIdx) idx = (idx + 1 + Math.floor(Math.random() * (length - 1))) % length;
    return idx;
  };

  const revealImg = (img, src, alt) => {
    if (!img) return;
    const targetSrc = src || FALLBACK_SRC;
    const done = () => img.classList.remove('is-pending');

    img.alt = alt || '';
    img.addEventListener('load', done, { once: true });
    img.addEventListener(
      'error',
      () => {
        if (img.getAttribute('src') !== FALLBACK_SRC) {
          img.src = FALLBACK_SRC;
        }
        done();
      },
      { once: true }
    );
    img.src = targetSrc;
    if (img.complete && img.naturalWidth > 0) done();
  };

  const fetchManifest = (url) => {
    if (!manifestPromise) {
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = ctrl ? window.setTimeout(() => ctrl.abort(), 3500) : 0;
      manifestPromise = fetch(url, ctrl ? { signal: ctrl.signal } : undefined)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .catch(() => {
          manifestPromise = null;
          return null;
        })
        .finally(() => {
          if (timer) window.clearTimeout(timer);
        });
    }
    return manifestPromise;
  };

  const applyFallback = (root) => {
    revealImg(root.querySelector('[data-home-hero-img]'), FALLBACK_SRC, 'Selected photograph');
    revealImg(root.querySelector('[data-home-diptych-1]'), FALLBACK_SRC, 'Gallery frame');
    revealImg(root.querySelector('[data-home-diptych-2]'), FALLBACK_SRC, 'Gallery frame');
  };

  const applyList = (root, list) => {
    if (!Array.isArray(list) || !list.length) {
      applyFallback(root);
      return;
    }

    const counts = root.querySelectorAll('[data-home-photo-count]');
    counts.forEach((el) => {
      el.textContent = `${list.length} frames`;
    });

    // Pick a random frame for the hero plate, avoiding repeating the previous visit's hero
    const lastId = readLastHero();
    const lastIdx = lastId ? list.findIndex((it) => it && it.id === lastId) : -1;
    const heroIdx = pickRandomIndex(list.length, lastIdx);
    const hero = list[heroIdx];
    saveLastHero(hero && hero.id);

    const heroImg = root.querySelector('[data-home-hero-img]');
    const heroCap = root.querySelector('[data-home-hero-cap]');
    if (heroImg && hero) {
      revealImg(heroImg, hero.thumb || hero.src, hero.alt || hero.title || 'Selected photograph');
    }
    if (heroCap && hero) {
      const num = String(heroIdx + 1).padStart(2, '0');
      const shortMeta = (hero.meta || '')
        .split('·')
        .slice(0, 3)
        .map((s) => s.trim())
        .filter(Boolean)
        .join(' · ');
      heroCap.textContent = shortMeta ? `Plate ${num} · ${shortMeta}` : `Plate ${num} · ${hero.title || ''}`;
    }

    // Pick 2 distinct random frames for the Monograph diptych
    const pool = list.filter((_, i) => i !== heroIdx);
    const dip1Idx = pickRandomIndex(pool.length);
    const dip1 = pool[dip1Idx] || hero;
    const dip2Idx = pickRandomIndex(pool.length, dip1Idx);
    const dip2 = pool[dip2Idx] || dip1;

    const dip1Img = root.querySelector('[data-home-diptych-1]');
    const dip2Img = root.querySelector('[data-home-diptych-2]');
    if (dip1Img && dip1) {
      revealImg(dip1Img, dip1.thumb || dip1.src, dip1.alt || dip1.title || 'Gallery frame');
    }
    if (dip2Img && dip2) {
      revealImg(dip2Img, dip2.thumb || dip2.src, dip2.alt || dip2.title || 'Gallery frame');
    }
  };

  const hydrate = () => {
    const root = document.querySelector('[data-home-photos]');
    if (!root) return;
    const remote = root.getAttribute('data-remote-manifest');
    if (!remote) {
      applyFallback(root);
      return;
    }
    fetchManifest(remote).then((list) => {
      const current = document.querySelector('[data-home-photos]');
      if (!current) return;
      if (list) applyList(current, list);
      else applyFallback(current);
    });
  };

  window.addEventListener('pjax:swap', hydrate);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hydrate, { once: true });
  } else {
    hydrate();
  }
})();
