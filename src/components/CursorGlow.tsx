import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export const CursorGlow: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const springX = useSpring(mouseX, { stiffness: 180, damping: 28, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 180, damping: 28, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const handleMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-30 w-[440px] h-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70"
      style={{
        x: springX,
        y: springY,
        background:
          'radial-gradient(circle, rgba(182, 145, 72, 0.14) 0%, rgba(111, 29, 36, 0.07) 36%, rgba(250, 248, 245, 0) 70%)',
      }}
    />
  );
};
