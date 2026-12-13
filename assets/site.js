(() => {
  let tickerTimer = 0;
  let cachedPhotos = null;

  const pad2 = (n) => String(n).padStart(2, '0');

  const resolveMedia = (item) => {
    const raw = (item && (item.thumb || item.grid || item.src)) || 'assets/photo-placeholder.svg';
    if (/^https?:\/\//.test(raw) || raw.startsWith('/') || raw.startsWith('../')) return raw;
    return `https://photos.alpefe.me/${raw.replace(/^\.\//, '')}`;
  };

  const updateScrollMeter = () => {
    const fill = document.getElementById('wmFill');
    const label = document.getElementById('wmLabel');
    if (!fill) return;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(14, Math.round((window.scrollY / max) * 100)));
    fill.style.width = `${pct}%`;
    if (label) {
      label.textContent = pct > 82 ? 'LVL 03 · ARCHIVIST' : pct > 40 ? 'LVL 02 · EXPLORER' : 'LVL 01 · WANDERER';
    }
  };

  const mountPage = () => {
    if (tickerTimer) {
      window.clearInterval(tickerTimer);
      tickerTimer = 0;
    }

    // 1. Subtle pixel word cycler on landing
    const ticker = document.getElementById('pixelTicker');
    if (ticker && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const words = ['COMPUTERS', 'X100VI', 'SELF-HOSTED', 'RUST / .NET', 'LOCAL AI'];
      let idx = 0;
      tickerTimer = window.setInterval(() => {
        idx = (idx + 1) % words.length;
        ticker.textContent = words[idx];
      }, 3200);
    }

    // 2. 3DS Touch Deck cartridge inspector + legacy tile inspector
    const cSlot = document.getElementById('cSlot');
    const cTitle = document.getElementById('cTitle');
    const cDesc = document.getElementById('cDesc');
    const cPill = document.getElementById('cPill');
    const cOpen = document.getElementById('cOpen');
    const dsTiles = Array.from(document.querySelectorAll('.ds-tile'));

    if (dsTiles.length) {
      const selectCart = (tile) => {
        dsTiles.forEach((t) => t.classList.toggle('is-selected', t === tile));
        if (cSlot) cSlot.textContent = tile.dataset.slot || '';
        if (cTitle) cTitle.textContent = tile.dataset.title || '';
        if (cDesc) cDesc.textContent = tile.dataset.desc || '';
        if (cPill) {
          cPill.textContent = tile.dataset.pill || '';
          cPill.className = `hl-pill hl-pill--${tile.dataset.color || 'ink'}`;
        }
        if (cOpen) {
          cOpen.setAttribute('href', tile.getAttribute('href') || '#');
          if (tile.getAttribute('target') === '_blank') {
            cOpen.setAttribute('target', '_blank');
            cOpen.setAttribute('rel', 'noopener');
          } else {
            cOpen.removeAttribute('target');
            cOpen.removeAttribute('rel');
          }
        }
      };
      dsTiles.forEach((tile) => {
        tile.addEventListener('mouseenter', () => selectCart(tile));
        tile.addEventListener('focus', () => selectCart(tile));
      });
    }

    // 3. Project filter pills (projects page)
    const pfBtns = Array.from(document.querySelectorAll('[data-pf]'));
    const projRows = Array.from(document.querySelectorAll('#projList .hl-row'));
    pfBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.pf;
        pfBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        projRows.forEach((r) => r.classList.toggle('is-hidden', cat !== 'all' && r.dataset.cat !== cat));
      });
    });

    // 4. Landing 5-frame Fuji X100VI reel (progressive enhancement)
    const heroPhoto = document.getElementById('heroPhoto');
    const photoCaption = document.getElementById('photoCaption');
    const frameCount = document.getElementById('frameCount');
    const stripDots = Array.from(document.querySelectorAll('[data-frame]'));

    if (heroPhoto && stripDots.length) {
      const applyPhotos = (list) => {
        if (!Array.isArray(list) || !list.length) return;
        if (frameCount) frameCount.textContent = String(list.length);
        const setFrame = (i) => {
          const item = list[i];
          if (!item) return;
          heroPhoto.src = resolveMedia(item);
          if (photoCaption) {
            const title = item.title || item.id || `Frame ${pad2(i + 1)}`;
            const meta = item.meta || 'Fujifilm X100VI';
            photoCaption.textContent = `Fig. ${pad2(i + 1)} — ${title} (${meta})`;
          }
          const hudFrame = document.getElementById('hudFrame');
          if (hudFrame) hudFrame.textContent = `FIG.${pad2(i + 1)} · X100VI`;
          stripDots.forEach((b) => b.classList.toggle('is-active', Number(b.dataset.frame) === i));
        };
        stripDots.forEach((b) => {
          b.onclick = () => setFrame(Number(b.dataset.frame));
        });
      };

      if (cachedPhotos) {
        applyPhotos(cachedPhotos);
      } else {
        fetch('https://photos.alpefe.me/photos.json')
          .then((r) => (r.ok ? r.json() : Promise.reject()))
          .then((data) => {
            const list = Array.isArray(data) ? data : (data.photos || []);
            if (list.length) {
              cachedPhotos = list;
              applyPhotos(list);
            }
          })
          .catch(() => {});
      }
    }

    updateScrollMeter();
  };

  window.addEventListener('scroll', updateScrollMeter, { passive: true });
  window.addEventListener('pjax:swap', mountPage);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountPage, { once: true });
  } else {
    mountPage();
  }
})();
