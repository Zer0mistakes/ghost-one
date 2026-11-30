import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'fade-up' | 'fade-down' | 'scale-in';
  eager?: boolean;
  duration?: number;
  delay?: number;
  style?: React.CSSProperties;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  direction = 'fade-up',
  eager = false,
  duration = 700,
  delay = 0,
  style,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(eager);

  useEffect(() => {
    if (eager) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [eager]);

  const mergedStyle = {
    '--reveal-duration': `${duration}ms`,
    '--reveal-delay': `${delay}ms`,
    ...style,
  } as React.CSSProperties;

  return (
    <div
      ref={ref}
      className={`ghost-reveal ${className}`}
      data-reveal={direction}
      data-visible={visible ? 'true' : 'false'}
      style={mergedStyle}
    >
      {children}
    </div>
  );
};
