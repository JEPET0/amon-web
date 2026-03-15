import { useScroll, useTransform, motion } from "motion/react";
import { useRef, ReactNode } from "react";

interface ParallaxWrapperProps {
  children: ReactNode;
  className?: string;
}

export default function ParallaxWrapper({ children, className = "" }: ParallaxWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.95]);

  return (
    <div ref={containerRef} className={className}>
      <motion.div
        style={{ opacity, y, scale }}
      >
        {children}
      </motion.div>
    </div>
  );
}
