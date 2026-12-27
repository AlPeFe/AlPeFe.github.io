// Projects page: marking a name (hover, focus or tap) shows its screenshots and description.
(() => {
  const mount = () => {
    const list = document.querySelector('.plist');
    if (!list || list.dataset.ready) return;
    list.dataset.ready = '1';

    const names = [...list.querySelectorAll('.pname')];
    const select = (btn) => {
      names.forEach((other) => {
        const open = other === btn;
        other.setAttribute('aria-expanded', String(open));
        document.getElementById(other.getAttribute('aria-controls')).classList.toggle('is-open', open);
      });
    };

    names.forEach((btn) => {
      btn.addEventListener('click', () => select(btn));
      btn.addEventListener('focus', () => select(btn));
      btn.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse' && window.matchMedia('(min-width: 861px)').matches) select(btn);
      });
    });

    const wanted = location.hash && names.find((b) => b.id === location.hash.slice(1));
    if (wanted) {
      select(wanted);
      wanted.scrollIntoView();
    }
  };

  window.addEventListener('pjax:swap', mount);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  } else {
    mount();
  }
})();
