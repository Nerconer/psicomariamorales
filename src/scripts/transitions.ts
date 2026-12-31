const bar = document.querySelector('.quick-contact');
if ('IntersectionObserver' in window) {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const targets = [
    'main h2:not(#consultas h2)',
    'main .card',
    'main .reason',
    'main article > p',
    '#ayuda .thought',
    '#ayuda .choose',
    '#ayuda > div > h3',
    '#ayuda [data-doors] > button',
    '#proceso > p',
    '#proceso li',
    '#empezar h2 + p',
    '#empezar ol + div',
    '#test h2 + p',
    '#maria .story > *',
    '#maria .education > h3',
    '#maria .education > .training > li',
    '#opiniones h2 + div',
    // In the stacked layout, show the addresses immediately, even on a fast scroll.
    ...(matchMedia('(min-width: 860px)').matches ? ['#consultas h2', '#consultas .visit-options > div'] : []),
    '#faq h2 + div + a',
    '#maria .education > p',
    '#ayuda .testlink',
    '#faq .mt-10',
    'main .orientation-quiz',
    'main details',
    '#contacto > div',
    'main .prose-brand > p',
  ].join(', ');

  // Wait until the leading edge is inside the screen, clear of the mobile bar.
  const mobile = innerWidth < 768
  const inset = mobile ? 96 : Math.min(88, Math.round(innerHeight * 0.08));
  const entrance = new IntersectionObserver(
    (entries) => {
      let order = 0;
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (!isIntersecting && boundingClientRect.top >= 0) continue;
        entrance.unobserve(target);
        target.classList.remove('reveal-pending');
        if (!isIntersecting || !motion.matches || target.matches(':focus-within, [inert]')) continue;

        // Stagger blocks that enter together, with a short cap for fast scrolling.
        if (target instanceof HTMLElement) {
          target.style.setProperty('--reveal-delay', `${Math.min(order++, 3) * (mobile ? 130 : 90)}ms`);
          target.classList.add('entering');
        }
      }
    },
    { rootMargin: `0px 0px -${inset}px 0px` }
  );

  // Keep the first screen visible and avoid animating nested targets twice.
  if (motion.matches) {
    const belowFold = Array.from(document.querySelectorAll(targets)).filter(
      (item) => !item.parentElement?.closest(targets) && item.getBoundingClientRect().top >= innerHeight - inset
    );
    for (const item of belowFold) {
      item.classList.add('reveal-pending');
      entrance.observe(item);
    }
  }

  function finish(item: Element) {
    entrance.unobserve(item);
    item.classList.remove('reveal-pending', 'entering');
    if (item instanceof HTMLElement) item.style.removeProperty('--reveal-delay');
  }

  document.addEventListener('focusin', ({ target }) => {
    const item = target instanceof Element && target.closest('.reveal-pending, .entering');
    if (item) finish(item);
  });
  document.addEventListener('animationend', ({ target, animationName }) => {
    if (animationName === 'appear' && target instanceof Element) finish(target);
  });
  motion.addEventListener('change', () => {
    document.querySelectorAll('.reveal-pending, .entering').forEach(finish);
  });

  if (bar) {
    const heroActions = document.querySelector('.intro .acts')
    const headerWhatsApp = document.querySelector('header .btn-contact[data-event-location="header"]')
    headerWhatsApp?.addEventListener('animationend', (event) => {
      if (event instanceof AnimationEvent && event.pseudoElement === '::before') {
        headerWhatsApp.classList.remove('returning-whatsapp')
      }
    })
    const updateContact = (event?: Event) => {
      const scrolled = heroActions ? heroActions.getBoundingClientRect().bottom <= 80 : scrollY > 80
      if (scrolled === document.body.classList.contains('show-booking')) return
      document.body.classList.toggle('show-booking', scrolled)
      headerWhatsApp?.classList.toggle(
        'returning-whatsapp',
        !scrolled && event?.type === 'scroll' && motion.matches && matchMedia('(min-width: 768px)').matches
      )
    }
    updateContact()
    window.addEventListener('scroll', updateContact, { passive: true })
    window.addEventListener('resize', updateContact)
  }
}

if ('IntersectionObserver' in window) {
  const artwork = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.remove('defer-art');
        artwork.unobserve(entry.target);
      }
    },
    { rootMargin: '160px' }
  );
  document.querySelectorAll('.defer-art').forEach((item) => artwork.observe(item));
} else {
  document.querySelectorAll('.defer-art').forEach((item) => item.classList.remove('defer-art'));
}
