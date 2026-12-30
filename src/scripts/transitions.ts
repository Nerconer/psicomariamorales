const bar = document.querySelector('.quick-contact');
if ('IntersectionObserver' in window) {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const targets = [
    'main h2',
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
    'main .orientation-quiz',
    'main details',
    '#contacto > div',
    'main .prose-brand > p',
  ].join(', ');

  // Wait until the leading edge is inside the screen, clear of the mobile bar.
  const inset = Math.min(88, Math.round(innerHeight * 0.08));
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
          target.style.setProperty('--reveal-delay', `${Math.min(order++, 3) * 90}ms`);
          target.classList.add('entering');
        }
      }
    },
    { rootMargin: `0px 0px -${inset}px 0px` }
  );

  // Keep the first screen visible and avoid animating nested targets twice.
  if (motion.matches) {
    const belowFold = Array.from(document.querySelectorAll(targets)).filter(
      (item) => !item.parentElement?.closest(targets) && item.getBoundingClientRect().top >= innerHeight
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
    const visible = new Set<Element>();
    const contacts = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      bar.classList.toggle('quiet', visible.size > 0);
    });
    document
      .querySelectorAll('.intro .acts, #empezar ol + div, [data-step="result"], #contacto, footer')
      .forEach((item) => contacts.observe(item));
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
