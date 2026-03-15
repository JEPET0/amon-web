import { useScroll, useTransform, motion } from "motion/react";
import { useRef } from "react";
import MakeThisWebsiteReal from "../../imports/MakeThisWebsiteReal";

export default function EnhancedMakeThisWebsiteReal() {
  // Referencias para cada sección basadas en las posiciones aproximadas
  const heroRef = useRef<HTMLDivElement>(null);
  const valueRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  // Hero parallax
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroY = useTransform(heroProgress, [0, 1], [0, 300]);
  const heroOpacity = useTransform(heroProgress, [0, 0.5, 1], [1, 0.9, 0.5]);
  const heroScale = useTransform(heroProgress, [0, 1], [1, 0.95]);

  // Value parallax
  const { scrollYProgress: valueProgress } = useScroll({
    target: valueRef,
    offset: ["start end", "end start"]
  });
  const valueY = useTransform(valueProgress, [0, 1], [100, -100]);
  const valueOpacity = useTransform(valueProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.3]);
  const valueScale = useTransform(valueProgress, [0, 0.5, 1], [0.95, 1.05, 0.98]);

  // Services parallax
  const { scrollYProgress: servicesProgress } = useScroll({
    target: servicesRef,
    offset: ["start end", "end start"]
  });
  const servicesY = useTransform(servicesProgress, [0, 1], [150, -150]);
  const servicesOpacity = useTransform(servicesProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.3]);
  const servicesRotate = useTransform(servicesProgress, [0, 0.5, 1], [3, 0, -3]);

  // Process parallax
  const { scrollYProgress: processProgress } = useScroll({
    target: processRef,
    offset: ["start end", "end start"]
  });
  const processY = useTransform(processProgress, [0, 1], [120, -120]);
  const processOpacity = useTransform(processProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.3]);
  const processScale = useTransform(processProgress, [0, 0.3, 0.7, 1], [0.92, 1, 1, 0.95]);

  // Contact parallax
  const { scrollYProgress: contactProgress } = useScroll({
    target: contactRef,
    offset: ["start end", "end start"]
  });
  const contactY = useTransform(contactProgress, [0, 1], [80, -80]);
  const contactOpacity = useTransform(contactProgress, [0, 0.3, 1], [0, 1, 1]);
  const contactScale = useTransform(contactProgress, [0, 0.5, 1], [0.95, 1.05, 1]);

  return (
    <div className="relative">
      {/* Hero Section - primeros ~1218px */}
      <motion.div
        ref={heroRef}
        style={{
          y: heroY,
          opacity: heroOpacity,
          scale: heroScale
        }}
        className="will-change-transform"
      >
        <div className="h-[1218px] overflow-hidden relative">
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1218px' }}>
            <MakeThisWebsiteRealSlice start={0} end={1218} />
          </div>
        </div>
      </motion.div>

      {/* Value Proposition Section - ~649px */}
      <motion.div
        ref={valueRef}
        style={{
          y: valueY,
          opacity: valueOpacity,
          scale: valueScale
        }}
        className="will-change-transform bg-[#fafafa]"
      >
        <div className="h-[649px] overflow-hidden relative">
          <div style={{ position: 'absolute', top: -1218, left: 0, right: 0, height: '7978px' }}>
            <MakeThisWebsiteRealSlice start={1218} end={1867} />
          </div>
        </div>
      </motion.div>

      {/* Services Section - ~1059.5px */}
      <motion.div
        ref={servicesRef}
        style={{
          y: servicesY,
          opacity: servicesOpacity,
          rotateY: servicesRotate,
          transformPerspective: 1500
        }}
        className="will-change-transform bg-white"
      >
        <div className="h-[1059.5px] overflow-hidden relative">
          <div style={{ position: 'absolute', top: -(1218 + 649), left: 0, right: 0, height: '7978px' }}>
            <MakeThisWebsiteRealSlice start={1867} end={2926.5} />
          </div>
        </div>
      </motion.div>

      {/* Process Section - ~2024px */}
      <motion.div
        ref={processRef}
        style={{
          y: processY,
          opacity: processOpacity,
          scale: processScale
        }}
        className="will-change-transform bg-white"
      >
        <div className="h-[2024px] overflow-hidden relative">
          <div style={{ position: 'absolute', top: -(1218 + 649 + 1059.5), left: 0, right: 0, height: '7978px' }}>
            <MakeThisWebsiteRealSlice start={2926.5} end={4950.5} />
          </div>
        </div>
      </motion.div>

      {/* Contact Section - resto */}
      <motion.div
        ref={contactRef}
        style={{
          y: contactY,
          opacity: contactOpacity,
          scale: contactScale
        }}
        className="will-change-transform bg-white"
      >
        <div className="min-h-[832px] overflow-hidden relative">
          <div style={{ position: 'absolute', top: -(1218 + 649 + 1059.5 + 2024), left: 0, right: 0, height: '7978px' }}>
            <MakeThisWebsiteRealSlice start={4950.5} end={7978} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Componente auxiliar que renderiza el componente completo pero lo posiciona
function MakeThisWebsiteRealSlice({ start, end }: { start: number; end: number }) {
  return <MakeThisWebsiteReal />;
}
