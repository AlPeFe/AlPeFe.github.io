(() => {
  let cleanup = null;

  const pad2 = (n) => String(n).padStart(2, '0');

  // Curated 10-plate exhibition sequence: monumental solo plates, staggered diptychs, quiet triptychs
  const EDITORIAL_BEATS = [
    { type: 'solo-wide', count: 1 },
    { type: 'diptych-a', count: 2 },
    { type: 'solo-right', count: 1 },
    { type: 'triptych', count: 3 },
    { type: 'solo-left', count: 1 },
    { type: 'diptych-b', count: 2 },
  ];

  // Subtle darkroom tonal variety ONLY for placeholder SVG items (untouched for real photos)
  const PLACEHOLDER_TONES = [
    'brightness(1.01) saturate(0.95)',
    'brightness(0.95) saturate(1.08) hue-rotate(-5deg)',
    'brightness(1.03) saturate(0.88) hue-rotate(4deg)',
    'brightness(0.92) saturate(1.1) hue-rotate(-9deg)',
    'brightness(0.98) contrast(1.03) hue-rotate(7deg)',
    'brightness(0.89) saturate(0.94)',
  ];

  const mount = () => {
    if (cleanup) {
      cleanup();
      cleanup = null;
    }

    const wall = document.querySelector('[data-gallery-wall]');
    if (!wall) return;

    const countEl = document.querySelector('[data-gallery-count]');
    const noteEl = document.querySelector('[data-gallery-note]');
    const modeBtns = Array.from(document.querySelectorAll('[data-gallery-mode]'));

    const stage = document.querySelector('[data-photo-stage]');
    const stageFrame = document.querySelector('[data-stage-frame]');
    let stageImg = document.querySelector('[data-stage-img]');
    const stageIndex = document.querySelector('[data-stage-index]');
    const stageTitle = document.querySelector('[data-stage-title]');
    const stageMeta = document.querySelector('[data-stage-meta]');
    const stagePrev = document.querySelector('[data-stage-prev]');
    const stageNext = document.querySelector('[data-stage-next]');
    const stageCloseBtns = Array.from(document.querySelectorAll('[data-stage-close]'));

    let photos = [];
    let mode = wall.dataset.mode || 'editorial';
    let activeIndex = -1;
    let closeTimer = 0;
    let loadToken = 0;
    let isDisposed = false;
    const preloadedFull = new Set();

    const parseRatio = (str) => {
      if (!str || typeof str !== 'string') return null;
      const parts = str.split('/').map(Number);
      if (parts.length === 2 && parts[0] > 0 && parts[1] > 0) return parts[0] / parts[1];
      return null;
    };

    const createPlate = (item, idx) => {
      const fig = document.createElement('figure');
      fig.className = 'gal-plate';
      if (item.placeholder) fig.dataset.placeholder = 'true';
      const declaredRatio = parseRatio(item.ratio);
      if (declaredRatio && declaredRatio < 0.95) {
        fig.classList.add('gal-plate--portrait');
      }

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gal-trigger';
      btn.setAttribute('aria-label', `View ${item.title || `Frame ${pad2(idx + 1)}`}`);

      const media = document.createElement('div');
      media.className = 'gal-media';

      const img = document.createElement('img');
      img.src = item.thumb || item.src;
      img.alt = item.alt || item.title || `Frame ${pad2(idx + 1)}`;
      img.loading = idx < 6 ? 'eager' : 'lazy';
      img.decoding = 'async';
      if (item.width && item.height) {
        img.width = item.width;
        img.height = item.height;
      }
      if (item.placeholder) {
        img.dataset.placeholder = 'true';
        img.style.aspectRatio = item.ratio || '3/2';
        img.style.filter = PLACEHOLDER_TONES[idx % PLACEHOLDER_TONES.length];
      } else {
        img.addEventListener('load', () => {
          if (img.naturalHeight > img.naturalWidth * 1.05) {
            fig.classList.add('gal-plate--portrait');
          }
        }, { once: true });
      }

      media.appendChild(img);
      btn.appendChild(media);
      btn.addEventListener('click', () => openStage(idx, media));

      const cap = document.createElement('figcaption');
      cap.className = 'gal-cap';

      const num = document.createElement('span');
      num.className = 'gal-num';
      num.textContent = pad2(idx + 1);

      const meta = document.createElement('span');
      meta.className = 'gal-meta';
      meta.textContent = item.meta || item.title || '';

      cap.appendChild(num);
      cap.appendChild(meta);

      fig.appendChild(btn);
      fig.appendChild(cap);
      return fig;
    };

    const render = () => {
      if (isDisposed || !photos.length) return;
      wall.dataset.mode = mode;
      const frag = document.createDocumentFragment();

      if (mode === 'contact') {
        const grid = document.createElement('div');
        grid.className = 'gal-contact';
        photos.forEach((item, idx) => {
          grid.appendChild(createPlate(item, idx));
        });
        frag.appendChild(grid);
      } else {
        let cursor = 0;
        let beatIdx = 0;
        while (cursor < photos.length) {
          const beat = EDITORIAL_BEATS[beatIdx % EDITORIAL_BEATS.length];
          const remaining = photos.length - cursor;
          const take = Math.min(beat.count, remaining);

          let rowType = beat.type;
          if (take === 1 && beat.count > 1) rowType = 'solo-wide';
          else if (take === 2 && beat.count === 3) rowType = 'diptych-a';

          const row = document.createElement('section');
          row.className = `gal-row gal-row--${rowType}`;

          for (let j = 0; j < take; j++) {
            const idx = cursor + j;
            const plate = createPlate(photos[idx], idx);
            plate.classList.add(`gal-slot-${j + 1}`);
            row.appendChild(plate);
          }

          frag.appendChild(row);
          cursor += take;
          beatIdx += 1;
        }
      }

      wall.innerHTML = '';
      wall.appendChild(frag);
    };

    const setMode = (nextMode) => {
      if (nextMode !== 'editorial' && nextMode !== 'contact') return;
      if (mode === nextMode) return;
      mode = nextMode;
      modeBtns.forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.galleryMode === mode);
      });
      render();
    };

    const isImageReady = (url) => {
      if (!url) return false;
      const probe = new Image();
      probe.src = url;
      return probe.complete && probe.naturalWidth > 0;
    };

    const preloadFull = (src) => {
      if (!src || preloadedFull.has(src)) return;
      const img = new Image();
      img.decoding = 'async';
      img.addEventListener('load', () => {
        if (img.naturalWidth > 0) preloadedFull.add(src);
      }, { once: true });
      img.src = src;
    };

    const preloadNeighbors = (index) => {
      if (photos.length < 2) return;
      const next = photos[(index + 1) % photos.length];
      const prev = photos[(index - 1 + photos.length) % photos.length];
      if (next && !next.placeholder) preloadFull(next.src);
      if (prev && !prev.placeholder && prev !== next) preloadFull(prev.src);
    };

    const swapStageImg = (nextImg) => {
      if (stageImg && stageImg.parentNode) {
        stageImg.replaceWith(nextImg);
      } else if (stageFrame) {
        stageFrame.appendChild(nextImg);
      }
      stageImg = nextImg;
    };

    const clearStageImg = () => {
      const blank = document.createElement('img');
      blank.setAttribute('data-stage-img', '');
      blank.alt = '';
      swapStageImg(blank);
    };

    const applyFittedPlaceholderSize = (imgEl, item) => {
      const ratio = item.width && item.height ? item.width / item.height : parseRatio(item.ratio);
      if (!ratio) return;
      const narrow = window.innerWidth <= 560;
      const maxW = Math.min(window.innerWidth * (narrow ? 0.94 : 0.92), 1180);
      const maxH = window.innerHeight * (narrow ? 0.74 : 0.82);
      const boundW = item.width ? Math.min(item.width, maxW) : maxW;
      const boundH = item.height ? Math.min(item.height, maxH) : maxH;
      const fitW = Math.min(boundW, boundH * ratio);
      const fitH = fitW / ratio;
      imgEl.style.width = `${Math.round(fitW)}px`;
      imgEl.style.height = `${Math.round(fitH)}px`;
    };

    const openStage = (index, sourceEl = null) => {
      if (index < 0 || index >= photos.length || !stage) return;
      const item = photos[index];
      const wasClosed = stage.hidden || !stage.classList.contains('is-open');
      const srcRect = sourceEl ? sourceEl.getBoundingClientRect() : null;
      const sourceImg = sourceEl ? sourceEl.querySelector('img') : null;

      if (closeTimer) {
        window.clearTimeout(closeTimer);
        closeTimer = 0;
      }

      const token = ++loadToken;
      activeIndex = index;

      const nextImg = document.createElement('img');
      nextImg.setAttribute('data-stage-img', '');
      nextImg.alt = item.alt || item.title || `Frame ${pad2(index + 1)}`;

      if (item.placeholder) {
        nextImg.dataset.placeholder = 'true';
        if (stageFrame) stageFrame.dataset.placeholder = 'true';
        nextImg.style.aspectRatio = item.ratio || '3/2';
        nextImg.style.objectFit = 'cover';
        nextImg.style.filter = PLACEHOLDER_TONES[index % PLACEHOLDER_TONES.length];
        nextImg.src = item.src;
      } else {
        if (stageFrame) delete stageFrame.dataset.placeholder;
        nextImg.style.objectFit = 'contain';

        const fullReady = preloadedFull.has(item.src) || isImageReady(item.src);
        const thumbUrl = item.thumb && item.thumb !== item.src ? item.thumb : null;
        const sourceThumbReady = Boolean(
          thumbUrl && sourceImg && sourceImg.complete && sourceImg.naturalWidth > 0
        );
        const thumbReady = Boolean(thumbUrl && (sourceThumbReady || isImageReady(thumbUrl)));

        if (fullReady) {
          preloadedFull.add(item.src);
          nextImg.decoding = 'sync';
          nextImg.src = item.src;
          preloadNeighbors(index);
        } else if (thumbReady) {
          nextImg.decoding = 'sync';
          nextImg.src = sourceThumbReady ? (sourceImg.currentSrc || thumbUrl) : thumbUrl;

          let promoted = false;
          const hiRes = new Image();
          hiRes.decoding = 'async';
          const promote = () => {
            if (promoted || isDisposed || token !== loadToken || !hiRes.naturalWidth) return;
            promoted = true;
            preloadedFull.add(item.src);
            const commit = () => {
              if (isDisposed || token !== loadToken || !hiRes.naturalWidth) return;
              nextImg.src = item.src;
              preloadNeighbors(index);
            };
            if (typeof hiRes.decode === 'function') {
              hiRes.decode().then(commit, commit);
            } else {
              commit();
            }
          };
          hiRes.addEventListener('load', promote, { once: true });
          hiRes.src = item.src;
          if (hiRes.complete && hiRes.naturalWidth > 0) promote();
        } else {
          nextImg.decoding = 'async';
          applyFittedPlaceholderSize(nextImg, item);
          const clearPendingSize = () => {
            nextImg.style.width = '';
            nextImg.style.height = '';
          };
          nextImg.addEventListener('load', () => {
            clearPendingSize();
            if (nextImg.naturalWidth > 0) preloadedFull.add(item.src);
            if (!isDisposed && token === loadToken) preloadNeighbors(index);
          }, { once: true });
          nextImg.addEventListener('error', clearPendingSize, { once: true });
          nextImg.src = item.src;
        }
      }

      swapStageImg(nextImg);

      if (stageIndex) stageIndex.textContent = `${pad2(index + 1)} / ${pad2(photos.length)}`;
      if (stageTitle) stageTitle.textContent = item.title || `Frame ${pad2(index + 1)}`;
      if (stageMeta) stageMeta.textContent = item.meta || '';

      stage.hidden = false;
      document.documentElement.classList.add('is-stage-open');

      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (wasClosed && srcRect && stageFrame && !reduced) {
        stage.classList.remove('is-open');
        requestAnimationFrame(() => {
          if (isDisposed || token !== loadToken) return;
          const dstRect = stageFrame.getBoundingClientRect();
          if (dstRect.width > 0 && dstRect.height > 0) {
            const dx = srcRect.left + srcRect.width / 2 - (dstRect.left + dstRect.width / 2);
            const dy = srcRect.top + srcRect.height / 2 - (dstRect.top + dstRect.height / 2);
            const scale = Math.max(0.25, Math.min(1, srcRect.width / dstRect.width));
            stageFrame.style.transition = 'none';
            stageFrame.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;
            stageFrame.getBoundingClientRect();
            stageFrame.style.transition = 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)';
            stageFrame.style.transform = 'translate3d(0, 0, 0) scale(1)';
          }
          stage.classList.add('is-open');
        });
      } else {
        if (stageFrame) {
          stageFrame.style.transition = '';
          stageFrame.style.transform = '';
        }
        requestAnimationFrame(() => {
          if (isDisposed || token !== loadToken) return;
          stage.classList.add('is-open');
        });
      }
    };

    const closeStage = () => {
      if (activeIndex < 0 || !stage || stage.hidden) return;
      loadToken += 1;
      if (closeTimer) {
        window.clearTimeout(closeTimer);
        closeTimer = 0;
      }
      activeIndex = -1;
      stage.classList.remove('is-open');
      document.documentElement.classList.remove('is-stage-open');
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

      const finish = () => {
        closeTimer = 0;
        if (isDisposed) return;
        stage.hidden = true;
        if (stageFrame) {
          stageFrame.style.transition = '';
          stageFrame.style.transform = '';
        }
        clearStageImg();
      };

      if (reduced) finish();
      else closeTimer = window.setTimeout(finish, 220);
    };

    const stepStage = (delta) => {
      if (activeIndex < 0 || !photos.length) return;
      const next = (activeIndex + delta + photos.length) % photos.length;
      openStage(next, null);
    };

    const onKeyDown = (e) => {
      if (activeIndex < 0) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeStage();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepStage(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepStage(-1);
      }
    };

    const onPrev = () => stepStage(-1);
    const onNext = () => stepStage(1);
    const modeHandlers = modeBtns.map((btn) => {
      const handler = () => setMode(btn.dataset.galleryMode);
      btn.addEventListener('click', handler);
      return [btn, handler];
    });

    window.addEventListener('keydown', onKeyDown);
    if (stagePrev) stagePrev.addEventListener('click', onPrev);
    if (stageNext) stageNext.addEventListener('click', onNext);
    stageCloseBtns.forEach((btn) => btn.addEventListener('click', closeStage));

    const fetchJsonWithTimeout = (url, timeoutMs = 3500) => {
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = ctrl ? window.setTimeout(() => ctrl.abort(), timeoutMs) : 0;
      return fetch(url, ctrl ? { signal: ctrl.signal } : undefined)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .finally(() => {
          if (timer) window.clearTimeout(timer);
        });
    };

    const applyPhotos = (list) => {
      if (isDisposed) return;
      photos = list;
      if (countEl) countEl.textContent = `${photos.length} frames`;
      if (noteEl) noteEl.textContent = `${photos.length} plates · click any frame`;
      render();
    };

    const remoteManifest = wall.getAttribute('data-remote-manifest');
    const localAttr = wall.getAttribute('data-manifest') || 'photos.json';
    const localUrl = new URL(localAttr, location.href).href;

    const loadLocal = () =>
      fetchJsonWithTimeout(localUrl, 5000)
        .then((list) => {
          if (Array.isArray(list) && list.length) {
            applyPhotos(list);
          } else {
            throw new Error('empty local manifest');
          }
        })
        .catch(() => {
          applyPhotos(
            Array.from({ length: 56 }, (_, i) => ({
              id: `frame-${pad2(i + 1)}`,
              src: '../assets/photo-placeholder.svg',
              title: `Frame ${pad2(i + 1)}`,
              meta: 'Fujifilm X100VI · 23mm f/2',
              ratio: ['3/2', '4/5', '2/3', '4/3', '16/10', '1/1'][i % 6],
              placeholder: true,
            }))
          );
        });

    if (remoteManifest) {
      fetchJsonWithTimeout(remoteManifest, 3000)
        .then((list) => {
          if (Array.isArray(list) && list.length) {
            applyPhotos(list);
          } else {
            return loadLocal();
          }
        })
        .catch(loadLocal);
    } else {
      loadLocal();
    }

    cleanup = () => {
      isDisposed = true;
      loadToken += 1;
      if (closeTimer) {
        window.clearTimeout(closeTimer);
        closeTimer = 0;
      }
      document.documentElement.classList.remove('is-stage-open');
      window.removeEventListener('keydown', onKeyDown);
      if (stagePrev) stagePrev.removeEventListener('click', onPrev);
      if (stageNext) stageNext.removeEventListener('click', onNext);
      stageCloseBtns.forEach((btn) => btn.removeEventListener('click', closeStage));
      modeHandlers.forEach(([btn, handler]) => btn.removeEventListener('click', handler));
    };
  };

  window.addEventListener('pjax:swap', mount);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  } else {
    mount();
  }
})();
