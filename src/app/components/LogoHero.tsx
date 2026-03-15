import { useScroll, useTransform, motion } from "motion/react";
import imgLogoAmonFondoNegroPuntoAzul1 from "figma:asset/e93e1324338502942ef425b5c7be6c5c1a8818c7.png";

export default function LogoHero() {
  const { scrollYProgress } = useScroll();

  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3], [1, 1.1]);

  return (
    <motion.div 
      className="fixed inset-0 z-0 overflow-hidden"
      style={{ opacity, scale }}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <img 
          alt="Amōn Logo" 
          className="w-full h-full object-cover pointer-events-none" 
          src={imgLogoAmonFondoNegroPuntoAzul1} 
        />
      </div>
    </motion.div>
  );
}