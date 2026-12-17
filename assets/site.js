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

  const CATALOG = {
    featured: [
      { label: 'fuji-ptp', title: 'fuji-ptp-android', desc: 'Read & write Fujifilm X100VI Custom Recipes over USB PTP.', pill: 'Kotlin', color: 'amber', ic: 'fuji', icls: 'tile-icon--fuji', href: 'https://github.com/AlPeFe/fuji-ptp-android', ext: true },
      { label: 'hantho', title: 'hantho', desc: 'Terminal manga reader with Sixel/Kitty graphics & AniList sync.', pill: 'Rust', color: 'coral', ic: 'hantho', icls: 'tile-icon--hantho', href: 'https://github.com/AlPeFe/hantho', ext: true },
      { label: 'esp32', title: 'mascota-esp32', desc: 'PS1-style low-poly ESP32 desk pet reacting to live PC load.', pill: 'ESP32', color: 'lime', ic: 'pet', icls: 'tile-icon--pet', href: 'https://github.com/AlPeFe/mascota-esp32', ext: true },
      { label: 'x5h-prt', title: 'x5h-printer', desc: 'Rust library & web UI driving Bluetooth thermal receipt printers.', pill: 'Rust · Private', color: 'sky', ic: 'print', icls: 'tile-icon--print', href: 'projects/#x5h-printer', ext: false },
      { label: 'hannigram', title: 'HanniGram', desc: 'Persistent project memory for AI coding agents via SQLite FTS5.', pill: 'C#', color: 'teal', ic: 'gram', icls: 'tile-icon--gram', href: 'https://github.com/AlPeFe/HanniGram', ext: true },
      { label: 'sana-0.6b', title: 'sana-0.6b LoRA', desc: '0.35s local diffusion style training, weights & write-up.', pill: 'PyTorch', color: 'violet', ic: 'sana', icls: 'tile-icon--sana', href: 'blog/2026-12-02-sana-06b-maximalist-style.html', ext: false }
    ],
    ai: [
      { label: 'sana-0.6b', title: 'sana-style-project', desc: 'End-to-end LoRA training & weight fusion on SANA-Sprint 0.6B.', pill: 'PyTorch', color: 'violet', ic: 'sana', icls: 'tile-icon--sana', href: 'https://github.com/AlPeFe/sana-style-project', ext: true },
      { label: 'hannipi', title: 'HanniPI', desc: 'AI agent toolkit with unified LLM API, loop, TUI and coding CLI.', pill: 'Toolkit', color: 'ink', ic: 'pi', icls: 'tile-icon--pi', href: 'https://github.com/AlPeFe/HanniPI', ext: true },
      { label: 'hannigram', title: 'HanniGram', desc: 'Persistent SQLite + FTS5 project memory for AI coding agents.', pill: 'C#', color: 'teal', ic: 'gram', icls: 'tile-icon--gram', href: 'https://github.com/AlPeFe/HanniGram', ext: true },
      { label: 'sql-mcp', title: 'SqlServerMcp', desc: 'MCP server exposing SQL Server schemas & business rules to LLMs.', pill: 'C# / MCP', color: 'violet', ic: 'mcp', icls: 'tile-icon--mcp', href: 'https://github.com/AlPeFe/SqlServerMcp', ext: true },
      { label: 'hermes', title: 'hermes-asterisk-voip', desc: 'LAN voice pipeline connecting AI agents to Asterisk VoIP via TTS.', pill: 'C# · VoIP', color: 'teal', ic: 'pi', icls: 'tile-icon--pi', href: 'https://github.com/AlPeFe/hermes-asterisk-voip', ext: true },
      { label: 'gam-mcp', title: 'gam-mcp', desc: 'Vendor-neutral MCP tooling for live medical transport operations.', pill: 'Private', color: 'sky', ic: 'mcp', icls: 'tile-icon--mcp', href: 'projects/', ext: false }
    ],
    systems: [
      { label: 'fuji-ptp', title: 'fuji-ptp-android', desc: 'Android app reading & writing X100VI recipes over USB PTP.', pill: 'Kotlin', color: 'amber', ic: 'fuji', icls: 'tile-icon--fuji', href: 'https://github.com/AlPeFe/fuji-ptp-android', ext: true },
      { label: 'ozure', title: 'ozure', desc: 'CLI and agent skill pushing Fujifilm recipes to C1–C7 slots.', pill: 'Python', color: 'amber', ic: 'fuji', icls: 'tile-icon--fuji', href: 'https://github.com/AlPeFe/ozure', ext: true },
      { label: 'hantho', title: 'hantho', desc: 'Terminal manga reader with Sixel/Kitty & Mihon extensions.', pill: 'Rust', color: 'coral', ic: 'hantho', icls: 'tile-icon--hantho', href: 'https://github.com/AlPeFe/hantho', ext: true },
      { label: 'kivotos', title: 'kivotos', desc: 'Local-first ROM library manager & LAN server in a single binary.', pill: 'Rust', color: 'coral', ic: 'rom', icls: 'tile-icon--rom', href: 'https://github.com/AlPeFe/kivotos', ext: true },
      { label: 'hannime', title: 'HanniMe', desc: 'Reusable OpenID Connect & OAuth 2.0 identity server on .NET 10.', pill: '.NET 10', color: 'teal', ic: 'gram', icls: 'tile-icon--gram', href: 'https://github.com/AlPeFe/HanniMe', ext: true },
      { label: 'esp32', title: 'mascota-esp32', desc: 'PS1-style low-poly ESP32 desk pet reacting to live PC load.', pill: 'C / ESP32', color: 'lime', ic: 'pet', icls: 'tile-icon--pet', href: 'https://github.com/AlPeFe/mascota-esp32', ext: true }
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
    const banner = document.getElementById('cartBanner');
    const cSlot = document.getElementById('cSlot');
    const cTitle = document.getElementById('cTitle');
    const cDesc = document.getElementById('cDesc');
    const cPill = document.getElementById('cPill');
    const cOpen = document.getElementById('cOpen');
    const tabBtns = Array.from(document.querySelectorAll('#folderTabs .tab-btn'));
    const btnPrev = document.getElementById('btnPrev');
    const btnNext = document.getElementById('btnNext');

    if (deck) {
      let curCat = 'featured';
      let curIdx = 0;

      const selectIdx = (idx, animate = true) => {
        const tiles = Array.from(deck.querySelectorAll('.ds-tile'));
        if (!tiles.length) return;
        curIdx = (idx + tiles.length) % tiles.length;
        const tile = tiles[curIdx];
        tiles.forEach((t, i) => t.classList.toggle('is-selected', i === curIdx));
        if (cSlot) cSlot.textContent = tile.dataset.slot || pad2(curIdx + 1);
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
        if (animate && banner) {
          banner.classList.remove('is-flash');
          void banner.offsetWidth;
          banner.classList.add('is-flash');
        }
      };

      const bindTiles = () => {
        Array.from(deck.querySelectorAll('.ds-tile')).forEach((tile, i) => {
          tile.addEventListener('mouseenter', () => selectIdx(i));
          tile.addEventListener('focus', () => selectIdx(i));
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
            ` data-slot="${n}" data-title="${it.title}" data-pill="${it.pill}" data-color="${it.color}" data-desc="${it.desc}">` +
            `<span class="ds-icon ${it.icls}" aria-hidden="true">${ICONS[it.ic]}</span>` +
            `<span class="ds-label">${it.label}</span>` +
            `<span class="ds-idx">${n}</span></a>`;
        }).join('');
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

    // Global keyboard shortcuts (1-7 nav, arrows on home, T theme, M sfx)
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
      } else if (e.key === 't' || e.key === 'T') {
        const tb = document.querySelector('.theme-btn');
        if (tb) { tb.click(); playSfx('tap'); }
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

  window.addEventListener('scroll', updateScrollMeter, { passive: true });
  window.addEventListener('pjax:swap', mountPage);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountPage, { once: true });
  } else {
    mountPage();
  }
})();
