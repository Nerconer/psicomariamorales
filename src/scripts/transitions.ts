const bar = document.querySelector('.quick-contact');
if ('IntersectionObserver' in window) {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const targets = [
    'main h2',
    'main .card',
    'main .reason',
    'main article > p',
    '#maria > div',
    'main .orientation-quiz',
    'main details',
    '#contacto > div',
    'main .prose-brand > p',
  ].join(', ');

  const entrance = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      entrance.unobserve(target);
      if (motion.matches && !target.matches(':focus-within')) target.classList.add('entering');
    }
  });

  // Animate each block once, without translating its headings a second time.
  document.querySelectorAll(targets).forEach((item) => {
    if (item.parentElement?.closest(targets)) return;
    if (item.getBoundingClientRect().top >= innerHeight) entrance.observe(item);
  });

  // Keyboard focus should reveal content immediately and permanently.
  document.addEventListener('focusin', ({ target }) => {
    if (target instanceof Element) target.closest('.entering')?.classList.remove('entering');
  });
  document.addEventListener('animationend', ({ target, animationName }) => {
    if (animationName === 'appear' && target instanceof Element) target.classList.remove('entering');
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
      .querySelectorAll('.intro .reserve, .orientation-quiz, #contacto, footer')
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
