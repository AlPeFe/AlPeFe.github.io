// /about/ Y2K Photo Board viewer: keyboard & touch lightbox, smooth #board jump,
// mounts once per DOM and cleans up all listeners/state on PJAX leave.
(() => {
  let cleanup = null;

  const mount = () => {
    const root = document.querySelector('.about-page');
    if (!root) {
      if (cleanup) {
        cleanup();
        cleanup = null;
      }
      return;
    }

    if (root.dataset.mounted === '1') return;

    if (cleanup) {
      cleanup();
      cleanup = null;
    }

    root.dataset.mounted = '1';

    const triggers = Array.from(root.querySelectorAll('.ab-trigger'));
    const viewer = root.querySelector('[data-ab-viewer]');
    if (!viewer || !triggers.length) {
      cleanup = () => {};
      return;
    }

    const vImg = viewer.querySelector('[data-ab-v-img]');
    const vIndex = viewer.querySelector('[data-ab-v-index]');
    const vTitle = viewer.querySelector('[data-ab-v-title]');
    const vMeta = viewer.querySelector('[data-ab-v-meta]');
    const prevBtn = viewer.querySelector('[data-ab-prev]');
    const nextBtn = viewer.querySelector('[data-ab-next]');
    const closeEls = Array.from(viewer.querySelectorAll('[data-ab-close]'));

    const ac = new AbortController();
    const { signal } = ac;

    let current = -1;
    let lastFocus = null;
    let touchStartX = null;

    const total = triggers.length;
    const pad2 = (n) => String(n).padStart(2, '0');

    const preload = (idx) => {
      const target = triggers[(idx + total) % total];
      if (!target || !target.dataset.full) return;
      const img = new Image();
      img.src = target.dataset.full;
    };

    const show = (idx) => {
      current = (idx + total) % total;
      const btn = triggers[current];
      const thumbImg = btn.querySelector('img');
      const fullSrc = btn.dataset.full || (thumbImg ? thumbImg.src : '');
      const title = btn.dataset.title || `Frame ${pad2(current + 1)}`;
      const meta = btn.dataset.meta || '';
      const alt = thumbImg ? thumbImg.alt : title;

      vIndex.textContent = `${pad2(current + 1)} / ${pad2(total)}`;
      vTitle.textContent = title;
      vMeta.textContent = meta;
      vImg.alt = alt;
      vImg.src = fullSrc;

      preload(current + 1);
      preload(current - 1);
    };

    const open = (idx, triggerEl) => {
      lastFocus = triggerEl || document.activeElement;
      show(idx);
      viewer.hidden = false;
      document.documentElement.classList.add('is-ab-viewer-open');
      const closeBtn = viewer.querySelector('.ab-vbtn--close');
      if (closeBtn) closeBtn.focus();
    };

    const close = () => {
      if (viewer.hidden) return;
      viewer.hidden = true;
      document.documentElement.classList.remove('is-ab-viewer-open');
      current = -1;
      if (lastFocus && typeof lastFocus.focus === 'function' && document.contains(lastFocus)) {
        lastFocus.focus();
      }
      lastFocus = null;
    };

    triggers.forEach((btn, idx) => {
      btn.addEventListener('click', () => open(idx, btn), { signal });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (current >= 0) show(current - 1);
      }, { signal });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (current >= 0) show(current + 1);
      }, { signal });
    }

    closeEls.forEach((el) => {
      el.addEventListener('click', close, { signal });
    });

    viewer.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
      }
    }, { passive: true, signal });

    viewer.addEventListener('touchend', (e) => {
      if (touchStartX === null || !e.changedTouches || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) > 48 && current >= 0) {
        show(dx < 0 ? current + 1 : current - 1);
      }
    }, { passive: true, signal });

    document.addEventListener('keydown', (e) => {
      if (viewer.hidden) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        show(current - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        show(current + 1);
      }
    }, { signal });

    cleanup = () => {
      ac.abort();
      document.documentElement.classList.remove('is-ab-viewer-open');
      current = -1;
      lastFocus = null;
    };
  };

  window.addEventListener('pjax:swap', mount);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  } else {
    mount();
  }
})();
