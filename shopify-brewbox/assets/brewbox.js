const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');

if (menuButton && navigation) {
  const menuLinks = Array.from(navigation.querySelectorAll('a'));
  const mobileMenu = window.matchMedia('(max-width: 900px)');

  const setMenu = (open) => {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    navigation.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);

    if (open && menuLinks.length) {
      menuLinks[0].focus();
    }
  };

  menuButton.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  menuLinks.forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    if (!isOpen || !mobileMenu.matches) return;

    if (event.key === 'Escape') {
      setMenu(false);
      menuButton.focus();
      return;
    }
    if (event.key === 'Tab' && menuLinks.length) {
      const firstItem = menuButton;
      const lastItem = menuLinks[menuLinks.length - 1];

      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    }
  });

  mobileMenu.addEventListener('change', (event) => {
    if (!event.matches) {
      navigation.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open menu');
      document.body.classList.remove('menu-open');
    }
  });
}
