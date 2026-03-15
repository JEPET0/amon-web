import { useScroll, useTransform, motion } from "motion/react";
import { useRef, ReactNode } from "react";

interface ParallaxSectionProps {
  children: ReactNode;
  intensity?: "low" | "medium" | "high";
  rotateEnabled?: boolean;
}

export default function ParallaxSection({ 
  children, 
  intensity = "medium",
  rotateEnabled = false 
}: ParallaxSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Configurar intensidad
  const yRange = intensity === "low" ? [50, -50] : intensity === "medium" ? [100, -100] : [150, -150];
  const scaleRange = intensity === "low" ? [0.98, 1] : intensity === "medium" ? [0.95, 1.05] : [0.9, 1.1];

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.3]);
  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [scaleRange[0], 1, scaleRange[1]]);
  const rotate = rotateEnabled 
    ? useTransform(scrollYProgress, [0, 0.5, 1], [-2, 0, 2])
    : useTransform(scrollYProgress, [0, 1], [0, 0]);

  return (
    <div ref={containerRef}>
      <motion.div
        style={{ 
          opacity, 
          y, 
          scale,
          rotateX: rotate,
          transformPerspective: 1000
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
