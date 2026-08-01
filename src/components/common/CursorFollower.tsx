import React, { useEffect, useRef } from 'react';

export const CursorFollower: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let animationFrameId: number;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let isVisible = false;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible && containerRef.current) {
        isVisible = true;
        containerRef.current.style.opacity = '1';
      }
    };

    const handleMouseLeave = () => {
      isVisible = false;
      if (containerRef.current) {
        containerRef.current.style.opacity = '0';
      }
    };

    const updatePosition = () => {
      // Smooth interpolation for fluid spotlight effect
      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }

      animationFrameId = requestAnimationFrame(updatePosition);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.body.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    animationFrameId = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-30 opacity-0 transition-opacity duration-300 hidden md:block overflow-hidden"
      style={{ willChange: 'opacity' }}
    >
      <div
        ref={glowRef}
        className="w-[450px] h-[450px] rounded-full absolute top-0 left-0 blur-2xl opacity-20 pointer-events-none"
        style={{
          willChange: 'transform',
          background: 'radial-gradient(circle, rgba(139,92,246,0.7) 0%, rgba(6,182,212,0.35) 45%, rgba(0,0,0,0) 75%)',
        }}
      />
    </div>
  );
};

