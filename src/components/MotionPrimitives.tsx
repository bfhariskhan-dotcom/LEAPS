import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#6F1D24] via-[#B69148] to-[#4F6A44] origin-left z-50 pointer-events-none"
      style={{ scaleX }}
    />
  );
};

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  className = '',
  y = 22,
  direction = 'up',
}) => {
  const initialOffset =
    direction === 'left'
      ? { x: -32, y: 0 }
      : direction === 'right'
      ? { x: 32, y: 0 }
      : direction === 'down'
      ? { x: 0, y: -y }
      : { x: 0, y };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const SlideIn: React.FC<RevealProps> = Reveal;

export const StaggerContainer: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.09,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right';
}> = ({ children, className = '', direction = 'up' }) => {
  const hiddenOffset =
    direction === 'left'
      ? { x: -24, y: 0 }
      : direction === 'right'
      ? { x: 24, y: 0 }
      : direction === 'down'
      ? { x: 0, y: -18 }
      : { x: 0, y: 18 };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, ...hiddenOffset },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: { duration: 0.55, ease: EASE_OUT_EXPO },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
