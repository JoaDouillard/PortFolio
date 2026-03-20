/**
 * Scroll Reveal — IntersectionObserver for .reveal, .reveal-left, .stagger-children
 */

export function initReveal(): void {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.reveal, .reveal-left, .stagger-children').forEach((el) => {
    observer.observe(el);
  });
}
