import React, { useEffect, useRef } from 'react';

export const CustomCursor: React.FC = () => {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let targetX = -1000;
    let targetY = -1000;
    let currentX = -1000;
    let currentY = -1000;
    let rafId = 0;
    let isActive = false;

    const update = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      currentX += dx * 0.22;
      currentY += dy * 0.22;

      el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;

      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
        rafId = requestAnimationFrame(update);
      } else {
        currentX = targetX;
        currentY = targetY;
        el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        rafId = 0;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isActive) {
        isActive = true;
        currentX = targetX;
        currentY = targetY;
        el.style.opacity = '0.2';
      }
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    const handleMouseLeave = () => {
      isActive = false;
      el.style.opacity = '0';
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed z-30 rounded-full opacity-0 mix-blend-screen hidden md:block will-change-transform"
      style={{
        width: '550px',
        height: '550px',
        top: '-275px',
        left: '-275px',
        transform: 'translate3d(-1000px, -1000px, 0)',
        background:
          'radial-gradient(circle, rgba(96, 165, 250, 0.08) 0%, rgba(59, 130, 246, 0.02) 45%, transparent 70%)'
      }}
    />
  );
};
