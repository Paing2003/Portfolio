import { useRef } from 'react';

export default function GlassCard({
  children,
  className = '',
  interactive = true,
  as: Component = 'div',
  ...props
}) {
  const cardRef = useRef(null);

  const handleMouseMove = (event) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
  };

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`liquid-glass ${interactive ? 'liquid-glass-interactive' : ''} rounded-3xl ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
