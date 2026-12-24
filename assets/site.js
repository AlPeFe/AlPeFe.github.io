(() => {
  let tickerTimer = 0;
  let clockTimer = 0;
  let cachedPhotos = null;
  let keyHandler = null;
  let audioCtx = null;

  const isSfxOn = () => {
    try { return localStorage.getItem('sfx') === 'on'; } catch { return false; }
  };

  const playSfx = (kind = 'tap') => {
    if (!isSfxOn()) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      if (kind === 'nav') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(660, now);
        osc.frequency.setValueAtTime(990, now + 0.032);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
        osc.start(now);
        osc.stop(now + 0.09);
      } else if (kind === 'shutter') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(1400, now);
        osc.frequency.exponentialRampToValueAtTime(280, now + 0.028);
        gain.gain.setValueAtTime(0.025, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
        osc.start(now);
        osc.stop(now + 0.035);
      } else {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(1240, now + 0.024);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.034);
        osc.start(now);
        osc.stop(now + 0.038);
      }
    } catch {}
  };

  const syncSfxBtn = () => {
    const on = isSfxOn();
    document.querySelectorAll('.sfx-btn').forEach((btn) => {
      btn.classList.toggle('is-on', on);
      btn.textContent = on ? 'sfx:on' : 'sfx:off';
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  };

  const updateClock = () => {
    const el = document.getElementById('sysClock');
    if (!el) return;
    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Madrid',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).formatToParts(new Date());
      const hh = (parts.find((p) => p.type === 'hour') || {}).value || '00';
      const mm = (parts.find((p) => p.type === 'minute') || {}).value || '00';
      el.innerHTML = `${hh}<span class="sys-colon">:</span>${mm}`;
    } catch {}
  };

  const pad2 = (n) => String(n).padStart(2, '0');

  const resolveMedia = (item) => {
    const raw = (item && (item.thumb || item.grid || item.src)) || 'assets/photo-placeholder.svg';
    if (/^https?:\/\//.test(raw) || raw.startsWith('/') || raw.startsWith('../')) return raw;
    return `https://photos.alpefe.me/${raw.replace(/^\.\//, '')}`;
  };

  const ICONS = {
    fuji: '<svg viewBox="0 0 32 32" width="22" height="22" fill="none"><rect x="4" y="8" width="24" height="17" rx="3" stroke="currentColor" stroke-width="2"/><circle cx="17" cy="16.5" r="5" stroke="currentColor" stroke-width="2"/><circle cx="10" cy="12" r="1.4" fill="currentColor"/></svg>',
    hantho: '<svg viewBox="0 0 32 32" width="22" height="22" fill="none"><rect x="5" y="5" width="22" height="22" rx="2" stroke="currentColor" stroke-width="2"/><path d="M16 5v22M5 16h11M16 12h11" stroke="currentColor" stroke-width="1.8"/></svg>',
    pet: '<svg viewBox="0 0 32 32" width="22" height="22" fill="none"><path d="M8 12l3-5 3 4h4l3-4 3 5v9l-4 4h-8l-4-4v-9z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="11.5" y="15" width="2.5" height="2.5" fill="currentColor"/><rect x="18" y="15" width="2.5" height="2.5" fill="currentColor"/></svg>',
    print: '<svg viewBox="0 0 32 32" width="22" height="22" fill="none"><rect x="6" y="11" width="20" height="10" rx="2" stroke="currentColor" stroke-width="2"/><path d="M10 11V6h12v5M10 18h12v8l-3-2-3 2-3-2-3 2v-8z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    gram: '<svg viewBox="0 0 32 32" width="22" height="22" fill="none"><ellipse cx="16" cy="10" rx="9" ry="3.5" stroke="currentColor" stroke-width="2"/><path d="M7 10v12c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5V10M7 16c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5" stroke="currentColor" stroke-width="2"/></svg>',
    sana: '<svg viewBox="0 0 32 32" width="22" height="22" fill="none"><circle cx="16" cy="16" r="9" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3 2"/><circle cx="16" cy="16" r="4" fill="currentColor"/></svg>',
    pi: '<svg viewBox="0 0 32 32" width="22" height="22" fill="none"><rect x="5" y="7" width="22" height="18" rx="2.5" stroke="currentColor" stroke-width="2"/><path d="M10 13l4 3-4 3M16 19h6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    rom: '<svg viewBox="0 0 32 32" width="22" height="22" fill="none"><path d="M7 7h14l4 4v14H7V7z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="11" y="7" width="8" height="6" stroke="currentColor" stroke-width="1.6"/><rect x="10" y="17" width="12" height="8" stroke="currentColor" stroke-width="1.6"/></svg>',
    mcp: '<svg viewBox="0 0 32 32" width="22" height="22" fill="none"><circle cx="10" cy="10" r="3.5" stroke="currentColor" stroke-width="2"/><circle cx="22" cy="10" r="3.5" stroke="currentColor" stroke-width="2"/><circle cx="16" cy="22" r="3.5" stroke="currentColor" stroke-width="2"/><path d="M13 11.5l2 7.5M19 11.5l-2 7.5M13.5 10h5" stroke="currentColor" stroke-width="1.6"/></svg>'
  };

  const GLOW = {
    amber: 'rgba(244, 211, 94, 0.24)',
    coral: 'rgba(242, 95, 58, 0.28)',
    lime: 'rgba(163, 230, 122, 0.26)',
    sky: 'rgba(140, 200, 255, 0.28)',
    teal: 'rgba(126, 224, 198, 0.26)',
    violet: 'rgba(198, 181, 255, 0.28)',
    ink: 'rgba(242, 184, 216, 0.24)'
  };

  const CATALOG = {
    featured: [
      { label: 'fuji-ptp', title: 'fuji-ptp-android', line: 'OPT · ANDROID / USB PTP', desc: 'Read and write Fujifilm X100VI Custom Recipes over USB PTP.', pill: 'Kotlin', color: 'amber', ic: 'fuji', icls: 'tile-icon--fuji', href: 'https://github.com/AlPeFe/fuji-ptp-android', ext: true },
      { label: 'hantho', title: 'hantho', line: 'ARC · TUI / SIXEL', desc: 'Terminal manga reader with Sixel/Kitty graphics and AniList sync.', pill: 'Rust', color: 'coral', ic: 'hantho', icls: 'tile-icon--hantho', href: 'https://github.com/AlPeFe/hantho', ext: true },
      { label: 'esp32', title: 'mascota-esp32', line: 'DEV · EMBEDDED / C', desc: 'PS1-style low-poly ESP32 desk pet reacting to live PC load.', pill: 'ESP32', color: 'lime', ic: 'pet', icls: 'tile-icon--pet', href: 'https://github.com/AlPeFe/mascota-esp32', ext: true },
      { label: 'x5h-prt', title: 'x5h-printer', line: 'DEV · BLE / THERMAL', desc: 'Rust library and web UI driving Bluetooth thermal receipt printers.', pill: 'Rust · Private', color: 'sky', ic: 'print', icls: 'tile-icon--print', href: 'projects/#x5h-printer', ext: false },
      { label: 'hannigram', title: 'HanniGram', line: 'AGT · .NET / SQLITE', desc: 'Persistent project memory for AI coding agents via SQLite FTS5.', pill: 'C#', color: 'teal', ic: 'gram', icls: 'tile-icon--gram', href: 'https://github.com/AlPeFe/HanniGram', ext: true },
      { label: 'sana-0.6b', title: 'sana-0.6b LoRA', line: 'OPT · DIFFUSION / GPU', desc: '0.35s local diffusion style training, weights and write-up.', pill: 'PyTorch', color: 'violet', ic: 'sana', icls: 'tile-icon--sana', href: 'blog/2026-12-02-sana-06b-maximalist-style.html', ext: false }
    ],
    ai: [
      { label: 'sana-0.6b', title: 'sana-style-project', line: 'OPT · DIFFUSION / LORA', desc: 'End-to-end LoRA training and weight fusion on SANA-Sprint 0.6B.', pill: 'PyTorch', color: 'violet', ic: 'sana', icls: 'tile-icon--sana', href: 'https://github.com/AlPeFe/sana-style-project', ext: true },
      { label: 'hannipi', title: 'HanniPI', line: 'AGT · CLI / TUI', desc: 'AI agent toolkit with unified LLM API, loop, TUI and coding CLI.', pill: 'Toolkit', color: 'ink', ic: 'pi', icls: 'tile-icon--pi', href: 'https://github.com/AlPeFe/HanniPI', ext: true },
      { label: 'hannigram', title: 'HanniGram', line: 'AGT · .NET / SQLITE', desc: 'Persistent SQLite and FTS5 project memory for AI coding agents.', pill: 'C#', color: 'teal', ic: 'gram', icls: 'tile-icon--gram', href: 'https://github.com/AlPeFe/HanniGram', ext: true },
      { label: 'sql-mcp', title: 'SqlServerMcp', line: 'AGT · MCP / SQL', desc: 'MCP server exposing SQL Server schemas and business rules to LLMs.', pill: 'C# / MCP', color: 'violet', ic: 'mcp', icls: 'tile-icon--mcp', href: 'https://github.com/AlPeFe/SqlServerMcp', ext: true },
      { label: 'hermes', title: 'hermes-asterisk-voip', line: 'AGT · VOIP / TTS', desc: 'LAN voice pipeline connecting AI agents to Asterisk VoIP via TTS.', pill: 'C# · VoIP', color: 'teal', ic: 'pi', icls: 'tile-icon--pi', href: 'https://github.com/AlPeFe/hermes-asterisk-voip', ext: true },
      { label: 'gam-mcp', title: 'gam-mcp', line: 'AGT · MCP / PRIVATE', desc: 'Vendor-neutral MCP tooling for live medical transport operations.', pill: 'Private', color: 'sky', ic: 'mcp', icls: 'tile-icon--mcp', href: 'projects/', ext: false }
    ],
    systems: [
      { label: 'fuji-ptp', title: 'fuji-ptp-android', line: 'OPT · ANDROID / USB PTP', desc: 'Android app reading and writing X100VI recipes over USB PTP.', pill: 'Kotlin', color: 'amber', ic: 'fuji', icls: 'tile-icon--fuji', href: 'https://github.com/AlPeFe/fuji-ptp-android', ext: true },
      { label: 'ozure', title: 'ozure', line: 'OPT · CLI / USB PTP', desc: 'CLI and agent skill pushing Fujifilm recipes to C1-C7 slots.', pill: 'Python', color: 'amber', ic: 'fuji', icls: 'tile-icon--fuji', href: 'https://github.com/AlPeFe/ozure', ext: true },
      { label: 'hantho', title: 'hantho', line: 'ARC · TUI / SIXEL', desc: 'Terminal manga reader with Sixel/Kitty and Mihon extensions.', pill: 'Rust', color: 'coral', ic: 'hantho', icls: 'tile-icon--hantho', href: 'https://github.com/AlPeFe/hantho', ext: true },
      { label: 'kivotos', title: 'kivotos', line: 'ARC · LAN / SINGLE BIN', desc: 'Local-first ROM library manager and LAN server in a single binary.', pill: 'Rust', color: 'coral', ic: 'rom', icls: 'tile-icon--rom', href: 'https://github.com/AlPeFe/kivotos', ext: true },
      { label: 'hannime', title: 'HanniMe', line: 'ARC · .NET 10 / OIDC', desc: 'Reusable OpenID Connect and OAuth 2.0 identity server on .NET 10.', pill: '.NET 10', color: 'teal', ic: 'gram', icls: 'tile-icon--gram', href: 'https://github.com/AlPeFe/HanniMe', ext: true },
      { label: 'esp32', title: 'mascota-esp32', line: 'DEV · EMBEDDED / C', desc: 'PS1-style low-poly ESP32 desk pet reacting to live PC load.', pill: 'C / ESP32', color: 'lime', ic: 'pet', icls: 'tile-icon--pet', href: 'https://github.com/AlPeFe/mascota-esp32', ext: true }
    ]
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

  const runBootSplash = () => {
    const root = document.documentElement;
    const screen = document.getElementById('bootScreen');
    if (!root.classList.contains('is-booting') || !screen) {
      root.classList.remove('is-booting');
      return;
    }

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      try { sessionStorage.setItem('alpefe_booted', '1'); } catch {}
      screen.classList.add('is-exiting');
      window.setTimeout(() => {
        root.classList.remove('is-booting');
        screen.remove();
      }, 430);
    };

    const t = window.setTimeout(finish, 1650);
    const skip = () => {
      window.clearTimeout(t);
      finish();
    };
    screen.addEventListener('click', skip, { once: true });
    window.addEventListener('keydown', skip, { once: true });
  };

  const mountPage = () => {
    runBootSplash();
    if (tickerTimer) {
      window.clearInterval(tickerTimer);
      tickerTimer = 0;
    }
    if (clockTimer) {
      window.clearInterval(clockTimer);
      clockTimer = 0;
    }
    if (keyHandler) {
      window.removeEventListener('keydown', keyHandler);
      keyHandler = null;
    }

    // 0. Keitai live clock + SFX toggle
    updateClock();
    clockTimer = window.setInterval(updateClock, 15000);
    syncSfxBtn();
    document.querySelectorAll('.sfx-btn').forEach((btn) => {
      btn.onclick = () => {
        const next = !isSfxOn();
        try { localStorage.setItem('sfx', next ? 'on' : 'off'); } catch {}
        syncSfxBtn();
        if (next) playSfx('nav');
      };
    });
    document.querySelectorAll('.softkey-nav a').forEach((a) => {
      a.addEventListener('click', () => playSfx('nav'));
    });

    // 1. Subtle ticker on landing
    const ticker = document.getElementById('pixelTicker');
    if (ticker && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const words = ['COMPUTERS', 'X100VI', 'SELF-HOSTED', 'AI / .NET', 'SECURITY'];
      let idx = 0;
      tickerTimer = window.setInterval(() => {
        idx = (idx + 1) % words.length;
        ticker.textContent = words[idx];
      }, 3200);
    }

    // 2. Landing project deck (tabs + prev/next + keyboard arrows)
    const deck = document.getElementById('tileDeck');
    const cGlow = document.getElementById('cGlow');
    const cIconSlot = document.getElementById('cIconSlot');
    const cKicker = document.getElementById('cKicker');
    const cTitle = document.getElementById('cTitle');
    const cDesc = document.getElementById('cDesc');
    const cPill = document.getElementById('cPill');
    const cOpen = document.getElementById('cOpen');
    const sCount = document.getElementById('sCount');
    const tabBtns = Array.from(document.querySelectorAll('#folderTabs .tab-btn'));
    const btnPrev = document.getElementById('btnPrev');
    const btnNext = document.getElementById('btnNext');

    if (deck) {
      let curCat = 'featured';
      let curIdx = 0;
      const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

      const swapBannerIcon = (icKey, icls, animate) => {
        if (!cIconSlot) return;
        const svg = ICONS[icKey] || '';
        const prev = cIconSlot.querySelector('.stage-ic:not(.is-leaving)');
        if (prev) {
          if (animate && !reducedMotion) {
            prev.classList.add('is-leaving');
            window.setTimeout(() => prev.remove(), 270);
          } else {
            prev.remove();
          }
        }
        const el = document.createElement('div');
        el.className = `stage-ic ${icls || ''}` + (animate && !reducedMotion ? ' is-entering' : '');
        el.innerHTML = svg;
        cIconSlot.appendChild(el);
        if (animate && !reducedMotion) {
          requestAnimationFrame(() => el.classList.remove('is-entering'));
        }
      };

      const selectIdx = (idx, animate = true) => {
        const tiles = Array.from(deck.querySelectorAll('.ds-tile'));
        if (!tiles.length) return;
        const nextIdx = (idx + tiles.length) % tiles.length;
        const changed = nextIdx !== curIdx;
        curIdx = nextIdx;
        const tile = tiles[curIdx];
        const slotStr = tile.dataset.slot || pad2(curIdx + 1);
        const colorKey = tile.dataset.color || 'ink';

        tiles.forEach((t, i) => t.classList.toggle('is-selected', i === curIdx));
        if (sCount) sCount.textContent = `${slotStr} / ${pad2(tiles.length)}`;
        if (cKicker) cKicker.textContent = `${slotStr} · ${tile.dataset.line || curCat.toUpperCase()}`;
        if (cTitle) cTitle.textContent = tile.dataset.title || '';
        if (cDesc) cDesc.textContent = tile.dataset.desc || '';
        if (cPill) {
          cPill.textContent = tile.dataset.pill || '';
          cPill.className = `hl-pill hl-pill--${colorKey}`;
        }
        if (cGlow) {
          const glow = GLOW[colorKey] || GLOW.ink;
          cGlow.style.background = `radial-gradient(circle at 12% 50%, ${glow}, transparent 52%)`;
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
        if (changed || animate) {
          swapBannerIcon(tile.dataset.ic, tile.dataset.icls, animate);
        }
      };

      const bindTiles = () => {
        Array.from(deck.querySelectorAll('.ds-tile')).forEach((tile, i) => {
          tile.addEventListener('mouseenter', () => { if (i !== curIdx) selectIdx(i, true); });
          tile.addEventListener('focus', () => { if (i !== curIdx) selectIdx(i, true); });
        });
      };

      const renderCat = (cat) => {
        curCat = CATALOG[cat] ? cat : 'featured';
        const items = CATALOG[curCat];
        deck.innerHTML = items.map((it, i) => {
          const n = pad2(i + 1);
          const ext = it.ext ? ' target="_blank" rel="noopener"' : '';
          return `<a class="ds-tile${i === 0 ? ' is-selected' : ''}" href="${it.href}"${ext}` +
            ` style="animation-delay:${i * 35}ms"` +
            ` data-slot="${n}" data-title="${it.title}" data-line="${it.line}" data-ic="${it.ic}" data-icls="${it.icls}" data-pill="${it.pill}" data-color="${it.color}" data-desc="${it.desc}">` +
            `<span class="ds-icon ${it.icls}" aria-hidden="true">${ICONS[it.ic]}</span>` +
            `<span class="ds-label">${it.label}</span>` +
            `<span class="tile-dot" aria-hidden="true"></span></a>`;
        }).join('');
        curIdx = -1;
        bindTiles();
        selectIdx(0, true);
      };

      bindTiles();

      tabBtns.forEach((btn) => {
        btn.onclick = () => {
          const cat = btn.dataset.cat;
          if (cat === curCat) return;
          playSfx('tap');
          tabBtns.forEach((b) => {
            const on = b === btn;
            b.classList.toggle('is-on', on);
            b.setAttribute('aria-selected', on ? 'true' : 'false');
          });
          renderCat(cat);
        };
      });

      if (btnPrev) btnPrev.onclick = () => { playSfx('tap'); selectIdx(curIdx - 1); };
      if (btnNext) btnNext.onclick = () => { playSfx('tap'); selectIdx(curIdx + 1); };
    }

    // Global keyboard shortcuts (1-7 nav, arrows on home, M sfx)
    keyHandler = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (deck && e.key === 'ArrowLeft') {
        playSfx('tap');
        const prev = document.getElementById('btnPrev');
        if (prev) prev.click();
      } else if (deck && e.key === 'ArrowRight') {
        playSfx('tap');
        const next = document.getElementById('btnNext');
        if (next) next.click();
      } else if (/^[1-7]$/.test(e.key)) {
        const links = document.querySelectorAll('.softkey-nav a');
        const target = links[Number(e.key) - 1];
        if (target && !target.classList.contains('is-active')) {
          target.click();
        }
      } else if (e.key === 'm' || e.key === 'M') {
        const sb = document.querySelector('.sfx-btn');
        if (sb) sb.click();
      }
    };
    window.addEventListener('keydown', keyHandler);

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

    // 4. Landing 5-frame Fuji X100VI reel (with crossfade)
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
          heroPhoto.classList.add('is-fading');
          window.setTimeout(() => {
            heroPhoto.src = resolveMedia(item);
            if (photoCaption) {
              const title = item.title || item.id || `Frame ${pad2(i + 1)}`;
              const meta = item.meta || 'Fujifilm X100VI';
              photoCaption.textContent = `Fig. ${pad2(i + 1)} — ${title} (${meta})`;
            }
            const hudFrame = document.getElementById('hudFrame');
            if (hudFrame) hudFrame.textContent = `FIG.${pad2(i + 1)} · X100VI`;
            heroPhoto.classList.remove('is-fading');
          }, 90);
          stripDots.forEach((b) => b.classList.toggle('is-active', Number(b.dataset.frame) === i));
        };
        stripDots.forEach((b) => {
          b.onclick = () => { playSfx('shutter'); setFrame(Number(b.dataset.frame)); };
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

  let bgStarted = false;

  const initDynamicBg = () => {
    if (bgStarted || !document.body) return;
    bgStarted = true;

    const canvas = document.createElement('canvas');
    canvas.id = 'bgCanvas';
    canvas.className = 'bg-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let px = 0;
    let py = 0;
    let tx = 0;
    let ty = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Seeded 3DS / Keitai geometric motes (wireframe cubes, 3x3 micro-matrices, rounded tiles, plus marks)
    const kinds = ['cube', 'matrix', 'tile', 'plus'];
    const motes = Array.from({ length: 18 }, (_, i) => ({
      kind: kinds[i % kinds.length],
      x: ((i * 197 + 43) % 1000) / 1000,
      y: ((i * 313 + 71) % 1000) / 1000,
      size: 14 + (i % 5) * 6,
      vx: ((i % 2 === 0 ? 1 : -1) * (2.5 + (i % 4) * 1.4)) / 1000,
      vy: -(3.2 + (i % 5) * 1.6) / 1000,
      rot: (i * 0.7) % (Math.PI * 2),
      vrot: (i % 2 === 0 ? 1 : -1) * (0.12 + (i % 3) * 0.06),
      depth: 0.35 + (i % 4) * 0.22,
      pink: i % 4 === 0
    }));

    // Subtle grid intersection pulses
    const pulses = Array.from({ length: 7 }, (_, i) => ({
      gx: (i * 5 + 3) % 24,
      gy: (i * 3 + 2) % 16,
      phase: (i * 0.17) % 1,
      speed: 0.14 + (i % 3) * 0.04
    }));

    const drawIsoCube = (x, y, r, angle, stroke) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1;
      const pts = [];
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i - Math.PI / 6;
        pts.push([Math.cos(a) * r, Math.sin(a) * r]);
      }
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < 6; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath();
      // Inner isometric Y-edges
      for (let i = 0; i < 6; i += 2) {
        ctx.moveTo(0, 0);
        ctx.lineTo(pts[i][0], pts[i][1]);
      }
      ctx.stroke();
      ctx.restore();
    };

    const drawMatrix = (x, y, s, angle, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle * 0.35);
      const step = s * 0.36;
      const dot = Math.max(2, s * 0.16);
      for (let r = -1; r <= 1; r++) {
        for (let c = -1; c <= 1; c++) {
          const isPink = (r === -1 && c === 1) || (r === 0 && c === 0);
          ctx.fillStyle = isPink
            ? `rgba(207, 124, 166, ${(alpha * 1.65).toFixed(3)})`
            : `rgba(27, 28, 25, ${alpha.toFixed(3)})`;
          ctx.fillRect(c * step - dot / 2, r * step - dot / 2, dot, dot);
        }
      }
      ctx.restore();
    };

    const drawTile = (x, y, s, angle, stroke) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1;
      const hs = s * 0.65;
      const rad = 4;
      ctx.beginPath();
      ctx.roundRect(-hs, -hs, hs * 2, hs * 2, rad);
      ctx.stroke();
      ctx.restore();
    };

    const drawPlus = (x, y, s, angle, stroke) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.25;
      const arm = s * 0.45;
      ctx.beginPath();
      ctx.moveTo(-arm, 0); ctx.lineTo(arm, 0);
      ctx.moveTo(0, -arm); ctx.lineTo(0, arm);
      ctx.stroke();
      ctx.restore();
    };

    const renderFrame = (t, dt) => {
      ctx.clearRect(0, 0, w, h);

      // Smooth pointer parallax
      px += (tx - px) * 0.05;
      py += (ty - py) * 0.05;
      const scrollOff = (window.scrollY || 0) * 0.18;

      // 1. Soft breathing tonal washes (warm ivory + subtle pale pink)
      const g1x = w * (0.24 + Math.sin(t * 0.14) * 0.08) + px * 18;
      const g1y = h * (0.22 + Math.cos(t * 0.11) * 0.07) + py * 14;
      const grad1 = ctx.createRadialGradient(g1x, g1y, 10, g1x, g1y, Math.max(w, h) * 0.52);
      grad1.addColorStop(0, 'rgba(246, 246, 240, 0.34)');
      grad1.addColorStop(1, 'rgba(246, 246, 240, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, w, h);

      const g2x = w * (0.78 + Math.cos(t * 0.12) * 0.08) - px * 22;
      const g2y = h * (0.68 + Math.sin(t * 0.15) * 0.08) - py * 16;
      const grad2 = ctx.createRadialGradient(g2x, g2y, 10, g2x, g2y, Math.max(w, h) * 0.46);
      grad2.addColorStop(0, 'rgba(207, 124, 166, 0.10)');
      grad2.addColorStop(1, 'rgba(207, 124, 166, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, w, h);

      // 2. Subtle drifting 48px architectural grid
      const cell = 48;
      const ox = ((-px * 10 + t * 3.5) % cell + cell) % cell;
      const oy = ((-py * 8 - scrollOff) % cell + cell) % cell;
      ctx.strokeStyle = 'rgba(27, 28, 25, 0.042)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = ox; x < w; x += cell) {
        const rx = Math.round(x) + 0.5;
        ctx.moveTo(rx, 0);
        ctx.lineTo(rx, h);
      }
      for (let y = oy; y < h; y += cell) {
        const ry = Math.round(y) + 0.5;
        ctx.moveTo(0, ry);
        ctx.lineTo(w, ry);
      }
      ctx.stroke();

      // 3. Soft pale-pink grid intersection blips
      const cols = Math.max(4, Math.ceil(w / cell));
      const rows = Math.max(4, Math.ceil(h / cell));
      pulses.forEach((p) => {
        if (!reduced) {
          p.phase += dt * p.speed;
          if (p.phase >= 1) {
            p.phase = 0;
            p.gx = Math.floor(Math.random() * cols);
            p.gy = Math.floor(Math.random() * rows);
          }
        }
        const a = Math.sin(p.phase * Math.PI) * 0.34;
        if (a <= 0.01) return;
        const x = ox + (p.gx % cols) * cell;
        const y = oy + (p.gy % rows) * cell;
        ctx.strokeStyle = `rgba(207, 124, 166, ${a.toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x - 4, y); ctx.lineTo(x + 4, y);
        ctx.moveTo(x, y - 4); ctx.lineTo(x, y + 4);
        ctx.stroke();
      });

      // 4. Floating 3DS geometric motes
      motes.forEach((m) => {
        if (!reduced) {
          m.x = (m.x + m.vx * dt + 1.1) % 1.1;
          m.y = (m.y + m.vy * dt + 1.1) % 1.1;
          m.rot += m.vrot * dt;
        }
        const mx = (m.x - 0.05) * w + px * 26 * m.depth;
        const my = (m.y - 0.05) * h + py * 20 * m.depth - (scrollOff * m.depth * 0.35) % (h + 120);
        const yWrap = ((my % (h + 120)) + (h + 120)) % (h + 120) - 60;
        const alpha = 0.085 + m.depth * 0.06;
        const stroke = m.pink
          ? `rgba(207, 124, 166, ${(alpha * 1.85).toFixed(3)})`
          : `rgba(27, 28, 25, ${alpha.toFixed(3)})`;

        if (m.kind === 'cube') drawIsoCube(mx, yWrap, m.size, m.rot, stroke);
        else if (m.kind === 'matrix') drawMatrix(mx, yWrap, m.size, m.rot, alpha);
        else if (m.kind === 'tile') drawTile(mx, yWrap, m.size, m.rot, stroke);
        else drawPlus(mx, yWrap, m.size, m.rot, stroke);
      });
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', (e) => {
      tx = (e.clientX / Math.max(1, w) - 0.5) * 2;
      ty = (e.clientY / Math.max(1, h) - 0.5) * 2;
    }, { passive: true });

    if (reduced) {
      renderFrame(0, 0);
      return;
    }

    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!document.hidden) {
        renderFrame(now / 1000, dt);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  window.addEventListener('scroll', updateScrollMeter, { passive: true });
  window.addEventListener('pjax:swap', mountPage);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initDynamicBg();
      mountPage();
    }, { once: true });
  } else {
    initDynamicBg();
    mountPage();
  }
})();
