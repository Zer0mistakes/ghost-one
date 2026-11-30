import React, { useEffect, useRef, useState } from 'react';

interface MaskTextProps {
  children: React.ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'div' | 'p' | 'span';
  eager?: boolean;
  duration?: number;
  delay?: number;
  stagger?: number;
}

export const MaskText: React.FC<MaskTextProps> = ({
  children,
  className = '',
  as: Tag = 'div',
  eager = false,
  duration = 600,
  delay = 50,
  stagger = 75,
}) => {
  const ref = useRef<HTMLElement | null>(null);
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
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [eager]);

  const style = {
    '--mask-duration': `${duration}ms`,
    '--mask-delay': `${delay}ms`,
    '--mask-stagger': `${stagger}ms`,
  } as React.CSSProperties;

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      className={`ghost-mask-line ${className}`}
      data-visible={visible ? 'true' : 'false'}
      style={style}
    >
      <span className="ghost-mask-inner" style={{ '--i': 0 } as React.CSSProperties}>
        {children}
      </span>
    </Tag>
  );
};
