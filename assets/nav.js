(() => {
  if (!window.fetch || !window.history || !history.pushState) return;

  const cache = new Map();
  const parser = new DOMParser();

  const isInternal = (a) => {
    if (!a || !a.href) return false;
    if (a.target && a.target !== '_self') return false;
    if (a.hasAttribute('download')) return false;
    let url;
    try {
      url = new URL(a.href, location.href);
    } catch {
      return false;
    }
    if (url.origin !== location.origin) return false;
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
    if (url.pathname === location.pathname && url.search === location.search && url.hash) return false;
    return url;
  };

  const fetchHtml = (href) => {
    if (!cache.has(href)) {
      cache.set(
        href,
        fetch(href, { headers: { 'X-Requested-With': 'pjax' } }).then((res) => {
          const ct = res.headers.get('content-type') || '';
          if (!res.ok || !ct.includes('text/html')) throw new Error('non-html');
          return res.text();
        })
      );
    }
    return cache.get(href);
  };

  const swap = (html, url, push) => {
    const doc = parser.parseFromString(html, 'text/html');
    const nextWrap = doc.querySelector('.wrap');
    const currWrap = document.querySelector('.wrap');
    if (!nextWrap || !currWrap) {
      location.href = url.href;
      return;
    }

    const loadScripts = (doc, baseUrl) => {
      const scripts = doc.querySelectorAll('script[data-pjax-script]');
      scripts.forEach((s) => {
        const rawSrc = s.getAttribute('src');
        if (!rawSrc) return;
        const resolved = new URL(rawSrc, baseUrl).href;
        const exists = Array.from(document.scripts).some((el) => el.src === resolved);
        if (exists) return;
        const next = document.createElement('script');
        next.src = resolved;
        next.defer = true;
        next.setAttribute('data-pjax-script', '');
        document.head.appendChild(next);
      });
    };

    const apply = () => {
      if (push) history.pushState({ pjax: true }, '', url.href);
      document.title = doc.title;
      currWrap.className = nextWrap.className;
      currWrap.innerHTML = nextWrap.innerHTML;
      loadScripts(doc, url.href);
      if (url.hash) {
        const target = document.getElementById(url.hash.slice(1));
        if (target) target.scrollIntoView();
        else window.scrollTo(0, 0);
      } else {
        window.scrollTo(0, 0);
      }
      window.dispatchEvent(new CustomEvent('pjax:swap', { detail: { url: url.href } }));
    };

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (document.startViewTransition && !reduced) {
      document.startViewTransition(apply);
    } else {
      currWrap.classList.add('is-swapping');
      requestAnimationFrame(() => {
        apply();
        requestAnimationFrame(() => currWrap.classList.remove('is-swapping'));
      });
    }
  };

  const navigate = async (url, push = true) => {
    try {
      const html = await fetchHtml(url.href);
      swap(html, url, push);
    } catch {
      cache.delete(url.href);
      location.href = url.href;
    }
  };

  // Prefetch on hover/focus for instant transitions
  const onPrefetch = (e) => {
    const a = e.target && e.target.closest ? e.target.closest('a') : null;
    const url = isInternal(a);
    if (url && url.href !== location.href) {
      fetchHtml(url.href).catch(() => cache.delete(url.href));
    }
  };
  document.addEventListener('pointerenter', onPrefetch, true);
  document.addEventListener('focusin', onPrefetch, true);

  // Intercept internal clicks
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target && e.target.closest ? e.target.closest('a') : null;
    const url = isInternal(a);
    if (!url) return;
    e.preventDefault();
    if (url.href === location.href) return;
    navigate(url, true);
  });

  // Back / Forward buttons
  window.addEventListener('popstate', () => {
    navigate(new URL(location.href), false);
  });
})();
