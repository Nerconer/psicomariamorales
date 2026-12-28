const bar = document.querySelector('.quick-contact');
if ('IntersectionObserver' in window) {
  // Reveal only as an enhancement. Unobserved and printed content stays visible.
  const entrance = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('entering');
      entrance.unobserve(entry.target);
    }
  });
  document
    .querySelectorAll(
      'main h2, main .card, main .reason, main article > p, #maria > div, main .orientation-quiz, main details, #contacto > div, main .prose-brand > p'
    )
    .forEach((item) => {
      if (item.getBoundingClientRect().top >= innerHeight) entrance.observe(item);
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
