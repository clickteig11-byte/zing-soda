import { useEffect } from 'react';

/**
 * Observes all `.reveal-on-scroll` elements inside the document and adds `.is-visible`
 * once they enter the viewport. Honors `prefers-reduced-motion: reduce`.
 */
export function useScrollReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal-on-scroll'));
    if (elements.length === 0) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.06,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));

    const mut = new MutationObserver(() => {
      document.querySelectorAll<HTMLElement>('.reveal-on-scroll:not(.is-visible)').forEach((el) => {
        observer.observe(el);
      });
    });
    mut.observe(document.body, { childList: true, subtree: true });

    return () => {
      mut.disconnect();
      observer.disconnect();
    };
  }, []);
}
