import { useEffect, useRef } from 'react';

/**
 * Reveals .reveal elements inside the host when they enter the viewport,
 * upgrading the original scroll-reveal logic to IntersectionObserver.
 */
export function useReveal(dependency = null) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const els = host.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [dependency]);

  return hostRef;
}
