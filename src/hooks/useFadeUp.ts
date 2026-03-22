import { useEffect, useRef } from 'react';

export const useFadeUp = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = ref.current?.querySelectorAll('.fade-up') ?? [];
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) e.target.classList.add('visible');
        });
      },
      { threshold: 0.08 }
    );
    
    els.forEach(el => observer.observe(el));
    
    return () => observer.disconnect();
  }, []);

  return ref;
};
