/**
 * Navigation — Nav dots, keyboard arrows, scroll sync
 */

export function initNavigation(): void {
  const dots = document.querySelectorAll<HTMLButtonElement>('.nav-dot');
  const slides = document.querySelectorAll<HTMLElement>('.slide[id]');
  const slideElements = Array.from(slides);
  let currentSlide = 0;

  if (dots.length === 0 || slides.length === 0) return;

  // --- Active dot tracking ---
  const slideObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          dots.forEach((dot) => {
            dot.classList.toggle('active', dot.dataset.slide === id);
          });
          const idx = slideElements.indexOf(entry.target as HTMLElement);
          if (idx !== -1) currentSlide = idx;
        }
      });
    },
    { threshold: 0.5 }
  );

  slides.forEach((slide) => slideObserver.observe(slide));

  // --- Click to scroll ---
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const target = document.getElementById(dot.dataset.slide || '');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // --- Keyboard navigation ---
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      currentSlide = Math.min(currentSlide + 1, slideElements.length - 1);
      slideElements[currentSlide].scrollIntoView({ behavior: 'smooth' });
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      currentSlide = Math.max(currentSlide - 1, 0);
      slideElements[currentSlide].scrollIntoView({ behavior: 'smooth' });
    }
  });
}
