(() => {
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  const rootMenu = nav?.querySelector('.menu.root');
  const backToTopBtn = document.querySelector('[data-backtotop]');

  function setExpanded(el, expanded){
    el.setAttribute('aria-expanded', String(expanded));
  }

  function toggleNav(){
    const willOpen = !(nav?.classList.contains('open'));
    nav?.classList.toggle('open', willOpen);
    if(navToggle){ setExpanded(navToggle, willOpen); }
    if(!willOpen){
      nav?.querySelectorAll('.submenu-toggle').forEach(btn => btn.setAttribute('aria-expanded','false'));
    }
  }

  navToggle?.addEventListener('click', toggleNav);

  // Desktop submenu accessibility
  rootMenu?.querySelectorAll('.has-submenu').forEach(item => {
    const btn = item.querySelector('.submenu-toggle');
    const submenu = item.querySelector('.submenu');
    btn?.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      submenu?.setAttribute('data-open', String(!open));
    });
    item.addEventListener('keydown', (e) => {
      if(!submenu) return;
      const links = Array.from(submenu.querySelectorAll('a'));
      const currentIndex = links.indexOf(document.activeElement);
      if(e.key === 'ArrowDown'){
        e.preventDefault();
        const next = links[Math.max(0, currentIndex + 1)] || links[0];
        next.focus();
      } else if(e.key === 'ArrowUp'){
        e.preventDefault();
        const prev = links[Math.max(0, currentIndex - 1)] || links[links.length - 1];
        prev.focus();
      } else if(e.key === 'Escape'){
        btn?.focus();
        btn?.setAttribute('aria-expanded','false');
        submenu?.setAttribute('data-open','false');
      }
    });
  });

  // Back to top
  const onScroll = () => {
    if(window.scrollY > 600){
      backToTopBtn?.classList.add('show');
    } else {
      backToTopBtn?.classList.remove('show');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  backToTopBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();


