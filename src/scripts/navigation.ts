let initialized = false;

export const initializeNavigation = () => {
  if (initialized) return;
  initialized = true;
  const header = document.querySelector('.site-header');
  const menuToggle = header?.querySelector<HTMLButtonElement>('.menu-toggle');
  const navigation = header?.querySelector<HTMLElement>('#site-navigation');
  const sectionLinks = Array.from(
    navigation?.querySelectorAll<HTMLAnchorElement>('[data-nav-target]') ?? [],
  );

  const setActiveSection = (id: string) => {
    for (const link of sectionLinks) {
      if (link.dataset.navTarget === id) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  };

  const updateActiveSection = () => {
    const activationLine = (header?.offsetHeight ?? 0) + Math.min(window.innerHeight * 0.2, 150);
    let activeId = sectionLinks[0]?.dataset.navTarget ?? 'home';

    for (const link of sectionLinks) {
      const section = document.getElementById(link.dataset.navTarget ?? '');
      if (section && section.getBoundingClientRect().top <= activationLine) {
        activeId = link.dataset.navTarget ?? activeId;
      }
    }

    setActiveSection(activeId);
  };

  const updateHeaderAppearance = () => {
    header?.classList.toggle('header-is-scrolled', window.scrollY > 8);
  };

  const updateActiveFromHash = () => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (sectionLinks.some((link) => link.dataset.navTarget === id)) {
      setActiveSection(id);
    } else {
      updateActiveSection();
    }
  };

  if (header && menuToggle && navigation) {
    const closeMenu = () => {
      header.classList.remove('menu-is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation menu');
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      header.classList.toggle('menu-is-open', !isOpen);
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
    });

    navigation.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        const target = (link as HTMLAnchorElement).dataset.navTarget;
        if (target) setActiveSection(target);
        closeMenu();
      });
    });

    header.querySelector('.brand')?.addEventListener('click', () => {
      setActiveSection('home');
      closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        menuToggle.focus();
      }
    });

    window.matchMedia('(min-width: 961px)').addEventListener('change', (event) => {
      if (event.matches) closeMenu();
    });

    let scrollScheduled = false;
    window.addEventListener('scroll', () => {
      if (scrollScheduled) return;
      scrollScheduled = true;
      window.requestAnimationFrame(() => {
        updateActiveSection();
        updateHeaderAppearance();
        scrollScheduled = false;
      });
    }, { passive: true });

    window.addEventListener('resize', updateActiveSection);
    window.addEventListener('hashchange', updateActiveFromHash);
    window.addEventListener('pageshow', updateActiveFromHash);
    updateActiveFromHash();
    updateHeaderAppearance();
  }
};
