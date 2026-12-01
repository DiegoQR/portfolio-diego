import { useEffect, useRef, useState, type ReactNode } from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, title, children, className = '' }: SectionProps) {
  const sectionElement = useRef<HTMLElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const element = sectionElement.current;
    if (!element) return;

    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) {
        setIsRevealed(true);
        observer.disconnect();
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    element.dataset.observed = '';
    observer.observe(element);
    return () => {
      observer.disconnect();
      delete element.dataset.observed;
    };
  }, []);

  return (
    <section
      ref={sectionElement}
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
      className={`section section-reveal ${isRevealed ? 'is-revealed' : ''} ${className}`}
    >
      <div className="section-layout page-width">
        <h2 id={`${id}-title`} className="section-title">{title}</h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
