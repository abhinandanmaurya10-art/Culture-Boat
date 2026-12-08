/* Small, dependency-free controls shared by both pages. */
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.primary-nav');

if (menuButton && navigation) {
  const setMenuOpen = (isOpen) => {
    menuButton.setAttribute('aria-expanded', String(isOpen));
    const menuLabel = menuButton.querySelector('.sr-only');
    if (menuLabel) {
      menuLabel.textContent = isOpen ? 'Close navigation' : 'Open navigation';
    }
    navigation.classList.toggle('is-open', isOpen);
    document.body.classList.toggle('menu-is-open', isOpen);
  };

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
  });

  navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    setMenuOpen(false);
  }));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (
      menuButton.getAttribute('aria-expanded') === 'true'
      && !menuButton.contains(event.target)
      && !navigation.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  const desktopQuery = window.matchMedia('(min-width: 768px)');
  const closeMenuOnDesktop = (event) => {
    if (event.matches) {
      setMenuOpen(false);
    }
  };
  if (typeof desktopQuery.addEventListener === 'function') {
    desktopQuery.addEventListener('change', closeMenuOnDesktop);
  } else {
    desktopQuery.addListener(closeMenuOnDesktop);
  }
}

document.querySelectorAll('[data-current-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealTargets = document.querySelectorAll(
    '.hero-copy, .hero-art-wrap, .statement-grid > *, .section-heading, .service-list li, .project-card, .about-grid > *, .value-grid article, .people-grid > *, .contact-inner > *'
  );
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((target) => {
    target.classList.add('reveal');
    revealObserver.observe(target);
  });
}
