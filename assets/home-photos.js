(() => {
  let manifestPromise = null;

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

  const applyList = (root, list) => {
    if (!Array.isArray(list) || !list.length) return;

    const counts = root.querySelectorAll('[data-home-photo-count]');
    counts.forEach((el) => {
      el.textContent = `${list.length} frames`;
    });

    // Prefer a rich portrait/vertical frame for the hero plate, fallback to first frame
    const heroIdx = Math.max(
      0,
      list.findIndex((it) => it.width && it.height && it.height > it.width)
    );
    const hero = list[heroIdx];
    const heroImg = root.querySelector('[data-home-hero-img]');
    const heroCap = root.querySelector('[data-home-hero-cap]');

    if (heroImg && hero) {
      const src = hero.thumb || hero.src;
      if (src && heroImg.src !== src) heroImg.src = src;
      heroImg.alt = hero.alt || hero.title || 'Selected photograph';
    }
    if (heroCap && hero) {
      const num = String(heroIdx + 1).padStart(2, '0');
      const shortMeta = (hero.meta || '').split('·').slice(0, 3).map((s) => s.trim()).filter(Boolean).join(' · ');
      heroCap.textContent = shortMeta ? `Plate ${num} · ${shortMeta}` : `Plate ${num} · ${hero.title || ''}`;
    }

    // Pick 2 distinct frames for the Monograph diptych
    const rest = list.filter((_, i) => i !== heroIdx);
    const dip1 = rest[1] || rest[0];
    const dip2 = rest.find((it) => it !== dip1 && it.height > it.width) || rest[2] || rest[1] || rest[0];

    const dip1Img = root.querySelector('[data-home-diptych-1]');
    const dip2Img = root.querySelector('[data-home-diptych-2]');
    if (dip1Img && dip1) {
      const src = dip1.thumb || dip1.src;
      if (src && dip1Img.src !== src) dip1Img.src = src;
      dip1Img.alt = dip1.alt || dip1.title || 'Gallery frame';
    }
    if (dip2Img && dip2) {
      const src = dip2.thumb || dip2.src;
      if (src && dip2Img.src !== src) dip2Img.src = src;
      dip2Img.alt = dip2.alt || dip2.title || 'Gallery frame';
    }
  };

  const hydrate = () => {
    const root = document.querySelector('[data-home-photos]');
    if (!root) return;
    const remote = root.getAttribute('data-remote-manifest');
    if (!remote) return;
    fetchManifest(remote).then((list) => {
      if (!list) return;
      const current = document.querySelector('[data-home-photos]');
      if (current) applyList(current, list);
    });
  };

  window.addEventListener('pjax:swap', hydrate);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hydrate, { once: true });
  } else {
    hydrate();
  }
})();
