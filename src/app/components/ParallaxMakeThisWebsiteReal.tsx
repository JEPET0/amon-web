import { useScroll, useTransform, motion } from "motion/react";
import { useRef } from "react";
import MakeThisWebsiteReal from "../../imports/MakeThisWebsiteReal";

export default function ParallaxMakeThisWebsiteReal() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Hero Section Parallax
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroY = useTransform(heroProgress, [0, 1], [0, 300]);
  const heroOpacity = useTransform(heroProgress, [0, 0.5, 1], [1, 0.8, 0.3]);
  const heroScale = useTransform(heroProgress, [0, 1], [1, 0.95]);
  const heroRotate = useTransform(heroProgress, [0, 1], [0, -2]);

  // Value Proposition Parallax
  const valueRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: valueProgress } = useScroll({
    target: valueRef,
    offset: ["start end", "end start"]
  });
  const valueY = useTransform(valueProgress, [0, 1], [150, -150]);
  const valueOpacity = useTransform(valueProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const valueScale = useTransform(valueProgress, [0, 0.5, 1], [0.9, 1.05, 0.95]);

  // Services Parallax
  const servicesRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: servicesProgress } = useScroll({
    target: servicesRef,
    offset: ["start end", "end start"]
  });
  const servicesY = useTransform(servicesProgress, [0, 1], [200, -200]);
  const servicesOpacity = useTransform(servicesProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const servicesRotate = useTransform(servicesProgress, [0, 0.5, 1], [3, 0, -3]);

  // Process Parallax
  const processRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: processProgress } = useScroll({
    target: processRef,
    offset: ["start end", "end start"]
  });
  const processY = useTransform(processProgress, [0, 1], [100, -100]);
  const processOpacity = useTransform(processProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const processScale = useTransform(processProgress, [0, 0.3, 0.7, 1], [0.85, 1, 1, 0.9]);

  // Contact Parallax
  const contactRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: contactProgress } = useScroll({
    target: contactRef,
    offset: ["start end", "end start"]
  });
  const contactY = useTransform(contactProgress, [0, 1], [150, -50]);
  const contactOpacity = useTransform(contactProgress, [0, 0.3, 1], [0, 1, 1]);
  const contactScale = useTransform(contactProgress, [0, 0.5, 1], [0.9, 1.05, 1]);

  return (
    <div ref={containerRef} className="relative">
      {/* Hero Section con parallax */}
      <motion.div 
        ref={heroRef}
        style={{ 
          y: heroY, 
          opacity: heroOpacity,
          scale: heroScale,
          rotateX: heroRotate,
          transformPerspective: 1000
        }}
        className="will-change-transform"
      >
        <div className="h-[1218px] overflow-hidden">
          <HeroSectionContent />
        </div>
      </motion.div>

      {/* Value Proposition con parallax */}
      <motion.div 
        ref={valueRef}
        style={{ 
          y: valueY, 
          opacity: valueOpacity,
          scale: valueScale
        }}
        className="will-change-transform"
      >
        <div className="h-[649px] overflow-hidden">
          <ValuePropositionContent />
        </div>
      </motion.div>

      {/* Services con parallax */}
      <motion.div 
        ref={servicesRef}
        style={{ 
          y: servicesY, 
          opacity: servicesOpacity,
          rotateY: servicesRotate,
          transformPerspective: 1500
        }}
        className="will-change-transform"
      >
        <div className="h-[1059.5px] overflow-hidden">
          <ServicesSectionContent />
        </div>
      </motion.div>

      {/* Process con parallax */}
      <motion.div 
        ref={processRef}
        style={{ 
          y: processY, 
          opacity: processOpacity,
          scale: processScale
        }}
        className="will-change-transform"
      >
        <div className="h-[2024px] overflow-hidden">
          <ProcessSectionContent />
        </div>
      </motion.div>

      {/* Contact con parallax */}
      <motion.div 
        ref={contactRef}
        style={{ 
          y: contactY, 
          opacity: contactOpacity,
          scale: contactScale
        }}
        className="will-change-transform"
      >
        <div className="h-[832px] overflow-hidden">
          <ContactSectionContent />
        </div>
      </motion.div>

      {/* Header siempre visible */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <HeaderContent />
      </div>
    </div>
  );
}

// Importamos y separamos las secciones del componente original
import svgPaths from "../../imports/svg-z8scad8el3";
import imgImageAuditoriaInicial from "figma:asset/cea2cea957e1ea75ed67adb2f56be0af4e1488c3.png";
import imgImagePropuestaEstrategica from "figma:asset/98cbf6a25360a25b1ec0afef58abdba3aa3a9e0f.png";
import imgImageImplementacionYSoporte from "figma:asset/a81474ec62479b852a66550073ddc3cb93d91106.png";
import imgImageAmon from "figma:asset/7edc8fa82d2804f8f7bff3fccf76ea7b58a5a0cb.png";

// Hero Section Components
function Container1() {
  return <div className="bg-[rgba(37,99,235,0.45)] h-[110.151px] rounded-[4px] w-[290px]" data-name="Container" />;
}

function Text() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const x = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-5, 5]);

  return (
    <motion.div 
      ref={ref}
      style={{ x, rotate }}
      className="absolute h-[110px] left-[278.81px] top-[110px] w-[290.359px]" 
      data-name="Text"
    >
      <p className="-translate-x-1/2 absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[110px] left-[145.5px] not-italic text-[#18181b] text-[88px] text-center top-px tracking-[-2.2px] whitespace-nowrap">tiempo</p>
      <div className="absolute flex h-[110px] items-center justify-center left-[-2.7px] top-[-4px] w-[295.765px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="-skew-x-3 flex-none">
          <Container1 />
        </div>
      </div>
    </motion.div>
  );
}

function Container2() {
  return <div className="bg-[rgba(37,99,235,0.45)] h-[110.151px] rounded-[4px] w-[715px]" data-name="Container" />;
}

function Text1() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const x = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const rotate = useTransform(scrollYProgress, [0, 1], [5, -5]);

  return (
    <motion.div 
      ref={ref}
      style={{ x, rotate }}
      className="absolute h-[110px] left-[66.3px] top-[330px] w-[715.391px]" 
      data-name="Text"
    >
      <p className="-translate-x-1/2 absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[110px] left-[358.5px] not-italic text-[#18181b] text-[88px] text-center top-px tracking-[-2.2px] whitespace-nowrap">presencia digital.</p>
      <div className="absolute flex h-[110px] items-center justify-center left-[-2.69px] top-[-4px] w-[720.765px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="-skew-x-3 flex-none">
          <Container2 />
        </div>
      </div>
    </motion.div>
  );
}

function Heading() {
  return (
    <div className="absolute h-[440px] left-[24px] top-0 w-[848px]" data-name="Heading 1">
      <p className="-translate-x-1/2 absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[110px] left-[424.23px] not-italic text-[#18181b] text-[88px] text-center top-px tracking-[-2.2px] whitespace-nowrap">{`Rentabilizamos tu `}</p>
      <p className="-translate-x-1/2 absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[110px] left-[423.52px] not-italic text-[#18181b] text-[88px] text-center top-[221px] tracking-[-2.2px] whitespace-nowrap">{`y potenciamos tu `}</p>
      <Text />
      <Text1 />
    </div>
  );
}

function Paragraph() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.5]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.98]);

  return (
    <motion.div 
      ref={ref}
      style={{ opacity, scale }}
      className="absolute h-[97.5px] left-[64px] top-[472px] w-[768px]" 
      data-name="Paragraph"
    >
      <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[32.5px] left-[384.48px] not-italic text-[#71717b] text-[20px] text-center top-[-1px] w-[708px]">Somos especialistas en soluciones tecnológicas para comercios y clínicas. Diseñamos tu página web para atraer nuevos clientes y automatizamos tus tareas diarias.</p>
    </motion.div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[178.55px] size-[20px] top-[18px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon" opacity="0.9">
          <path d="M4.16667 10H15.8333" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p1ae0b780} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.1, 0.9]);

  return (
    <motion.div 
      ref={ref}
      style={{ y, scale }}
      className="absolute bg-[#18181b] h-[56px] left-[332.72px] rounded-[16px] shadow-[0px_8px_24px_0px_rgba(0,0,0,0.3)] top-[617.5px] w-[230.547px]" 
      data-name="Button"
      whileHover={{ scale: 1.15, rotate: 2 }}
      whileTap={{ scale: 0.95 }}
    >
      <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] left-[99.5px] not-italic text-[16px] text-center text-white top-[15px] whitespace-nowrap">Ver qué hacemos</p>
      <Icon />
    </motion.div>
  );
}

function Container() {
  return (
    <div className="absolute h-[673.5px] left-[1094px] top-[312.25px] w-[896px]" data-name="Container">
      <Heading />
      <Paragraph />
      <Button />
    </div>
  );
}

function HeroSectionContent() {
  return (
    <div className="bg-white h-[1218px] overflow-clip relative shrink-0 w-full" data-name="HeroSection">
      <Container />
    </div>
  );
}

// Value Proposition Section
function Container3() {
  return <div className="bg-[rgba(37,99,235,0.45)] h-[60.037px] rounded-[4px] w-[400px]" data-name="Container" />;
}

function Text2() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const x = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-10, 10]);

  return (
    <motion.div 
      ref={ref}
      style={{ x, rotate }}
      className="absolute h-[60px] left-[335.39px] top-0 w-[400.344px]" 
      data-name="Text"
    >
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[60px] left-[200.5px] not-italic text-[#18181b] text-[48px] text-center top-[-1px] tracking-[-1.2px] whitespace-nowrap">horas a la semana</p>
      <div className="absolute flex h-[60px] items-center justify-center left-[-0.88px] top-[-4px] w-[402.095px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="-skew-x-2 flex-none">
          <Container3 />
        </div>
      </div>
    </motion.div>
  );
}

function Heading1() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.3]);

  return (
    <motion.div 
      ref={ref}
      style={{ scale, opacity }}
      className="absolute h-[180px] left-[1118px] top-[160px] w-[848px]" 
      data-name="Heading 2"
    >
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[60px] left-[224.75px] not-italic text-[#18181b] text-[48px] text-center top-[-1px] tracking-[-1.2px] whitespace-nowrap">{`¿Cuántas `}</p>
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[60px] left-[424.16px] not-italic text-[#18181b] text-[48px] text-center top-[59px] tracking-[-1.2px] w-[806px]">inviertes en tareas que una máquina podría hacer por ti?</p>
      <Text2 />
    </motion.div>
  );
}

function Paragraph1() {
  return (
    <div className="absolute h-[117px] left-[1158px] top-[372px] w-[768px]" data-name="Paragraph">
      <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[0] left-[384.3px] not-italic text-[#71717b] text-[0px] text-[24px] text-center top-0 w-[693px]">
        <span className="leading-[39px]">{`La gestión de reservas, el envío de recordatorios o la falta de visibilidad en internet limitan tu crecimiento. `}</span>
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[39px] text-[#18181b]">Nosotros lo solucionamos.</span>
      </p>
    </div>
  );
}

function ValuePropositionContent() {
  return (
    <div className="bg-[#fafafa] h-[649px] relative shrink-0 w-full" data-name="ValuePropositionSection">
      <Heading1 />
      <Paragraph1 />
    </div>
  );
}

// Services Section (simplificada)
function ServicesSectionContent() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const leftCardY = useTransform(scrollYProgress, [0, 1], [200, -150]);
  const rightCardY = useTransform(scrollYProgress, [0, 1], [150, -200]);
  const leftCardRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-5, 0, 3]);
  const rightCardRotate = useTransform(scrollYProgress, [0, 0.5, 1], [5, 0, -3]);

  return (
    <div ref={ref} className="bg-white h-[1059.5px] relative shrink-0 w-full" data-name="ServicesSection">
      <div className="absolute h-[120px] left-[926px] top-[128px] w-[1232px]">
        <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[60px] left-[616.48px] not-italic text-[#1d1d1b] text-[48px] text-center top-[-1px] tracking-[-1.2px] whitespace-nowrap">{`No vendemos tecnología, diseñamos `}</p>
        <div className="absolute h-[60px] left-[352.52px] top-[60px] w-[526.953px]">
          <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[60px] left-[263px] not-italic text-[#1d1d1b] text-[48px] text-center top-[-1px] tracking-[-1.2px] whitespace-nowrap">soluciones a tu medida.</p>
        </div>
      </div>
      
      {/* Simplified service cards with parallax */}
      <div className="absolute h-[603.5px] left-[966px] top-[328px] w-[1152px] flex gap-12">
        <motion.div 
          style={{ y: leftCardY, rotateY: leftCardRotate, transformPerspective: 1000 }}
          className="flex-1 bg-white rounded-3xl p-12 shadow-lg"
        >
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-4">01 — Diseño Web</p>
          <h3 className="text-3xl font-bold text-zinc-900 mb-4">Tu escaparate en internet, diseñado para convertir.</h3>
          <p className="text-slate-600">Webs a medida para comercios y clínicas que generan confianza desde el primer segundo.</p>
        </motion.div>
        
        <motion.div 
          style={{ y: rightCardY, rotateY: rightCardRotate, transformPerspective: 1000 }}
          className="flex-1 bg-zinc-900 rounded-3xl p-12 shadow-lg text-white"
        >
          <p className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-4">02 — Automatización</p>
          <h3 className="text-3xl font-bold mb-4">Tu negocio funcionando sin que toques nada.</h3>
          <p className="text-slate-300">Conectamos tus herramientas para que los procesos repetitivos ocurran solos.</p>
        </motion.div>
      </div>
    </div>
  );
}

// Process Section
function ProcessSectionContent() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const card1Y = useTransform(scrollYProgress, [0, 0.33], [150, -100]);
  const card2Y = useTransform(scrollYProgress, [0.33, 0.66], [150, -100]);
  const card3Y = useTransform(scrollYProgress, [0.66, 1], [150, -100]);
  
  const card1Opacity = useTransform(scrollYProgress, [0, 0.2, 0.4], [0, 1, 1]);
  const card2Opacity = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [0, 1, 1]);
  const card3Opacity = useTransform(scrollYProgress, [0.6, 0.8, 1], [0, 1, 1]);

  return (
    <div ref={ref} className="bg-white h-[2024px] relative shrink-0 w-full pt-32" data-name="ProcessSection">
      <div className="max-w-6xl mx-auto space-y-32">
        {/* Card 1 */}
        <motion.div 
          style={{ y: card1Y, opacity: card1Opacity }}
          className="flex gap-24 items-center"
        >
          <div className="flex-1">
            <p className="text-7xl font-black text-gray-200">01</p>
            <h3 className="text-3xl font-bold text-zinc-900 mt-6 mb-4">Auditoría Inicial</h3>
            <p className="text-lg text-zinc-600">Analizamos tus procesos actuales para identificar fugas de tiempo y encontrar las mejores oportunidades de conversión.</p>
          </div>
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 2 }}
            className="w-[504px] h-[504px] rounded-3xl overflow-hidden shadow-xl"
          >
            <img src={imgImageAuditoriaInicial} alt="" className="w-full h-full object-cover" />
          </motion.div>
        </motion.div>

        {/* Card 2 */}
        <motion.div 
          style={{ y: card2Y, opacity: card2Opacity }}
          className="flex gap-24 items-center flex-row-reverse"
        >
          <div className="flex-1">
            <p className="text-7xl font-black text-gray-200">02</p>
            <h3 className="text-3xl font-bold text-zinc-900 mt-6 mb-4">Propuesta Estratégica</h3>
            <p className="text-lg text-zinc-600">Diseñamos un plan de acción claro y transparente, priorizando las soluciones tecnológicas de mayor impacto para tu negocio.</p>
          </div>
          <motion.div 
            whileHover={{ scale: 1.05, rotate: -2 }}
            className="w-[504px] h-[504px] rounded-3xl overflow-hidden shadow-xl"
          >
            <img src={imgImagePropuestaEstrategica} alt="" className="w-full h-full object-cover" />
          </motion.div>
        </motion.div>

        {/* Card 3 */}
        <motion.div 
          style={{ y: card3Y, opacity: card3Opacity }}
          className="flex gap-24 items-center"
        >
          <div className="flex-1">
            <p className="text-7xl font-black text-gray-200">03</p>
            <h3 className="text-3xl font-bold text-zinc-900 mt-6 mb-4">Implementación y Soporte</h3>
            <p className="text-lg text-zinc-600">Desarrollamos e integramos la tecnología sin interrumpir tu operación diaria, acompañándote y dándote soporte en cada paso.</p>
          </div>
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 2 }}
            className="w-[504px] h-[504px] rounded-3xl overflow-hidden shadow-xl"
          >
            <img src={imgImageImplementacionYSoporte} alt="" className="w-full h-full object-cover" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

// Contact Section
function ContactSectionContent() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1.05, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 1], [0, 1, 1]);

  return (
    <div ref={ref} className="bg-[#fafafa] h-[832px] relative shrink-0 w-full border-t border-gray-200">
      <motion.div 
        style={{ scale, opacity }}
        className="max-w-3xl mx-auto pt-40 px-6"
      >
        <h2 className="text-5xl font-bold text-zinc-900 text-center mb-12">Cuéntanos sobre tu negocio.</h2>
        <div className="space-y-8">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="border-b border-gray-300 pb-1"
          >
            <input 
              type="text" 
              placeholder="Tu Nombre" 
              className="w-full bg-transparent text-xl text-zinc-900 placeholder-gray-400 outline-none"
            />
          </motion.div>
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="border-b border-gray-300 pb-1"
          >
            <input 
              type="email" 
              placeholder="Tu Correo Electrónico" 
              className="w-full bg-transparent text-xl text-zinc-900 placeholder-gray-400 outline-none"
            />
          </motion.div>
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="border-b border-gray-300 pb-1"
          >
            <select className="w-full bg-transparent text-xl text-zinc-900 outline-none">
              <option>Tipo de negocio</option>
              <option>Comercio</option>
              <option>Clínica</option>
              <option>Otro</option>
            </select>
          </motion.div>
          <div className="flex justify-center pt-8">
            <motion.button
              whileHover={{ scale: 1.1, rotate: 2 }}
              whileTap={{ scale: 0.95 }}
              className="bg-zinc-900 text-white px-12 py-5 rounded-2xl text-lg font-semibold shadow-xl"
            >
              Enviar Solicitud
            </motion.button>
          </div>
        </div>
        <p className="text-center text-sm text-zinc-600 mt-8">Te responderemos en menos de 24 horas</p>
      </motion.div>
    </div>
  );
}

// Header
function HeaderContent() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.95)"]
  );
  
  const backdropBlur = useTransform(
    scrollY,
    [0, 100],
    ["blur(0px)", "blur(12px)"]
  );

  return (
    <motion.div 
      ref={ref}
      style={{ 
        backgroundColor,
        backdropFilter: backdropBlur,
        WebkitBackdropFilter: backdropBlur
      }}
      className="flex h-20 items-center justify-between px-24 border-b border-gray-200/50"
    >
      <div className="w-12 h-12">
        <img src={imgImageAmon} alt="Amōn" className="w-full h-full object-cover" />
      </div>
      
      <nav className="flex gap-8 items-center">
        <motion.a 
          whileHover={{ scale: 1.1, y: -2 }}
          href="#" 
          className="text-sm font-medium text-zinc-900"
        >
          Diseño Web
        </motion.a>
        <motion.a 
          whileHover={{ scale: 1.1, y: -2 }}
          href="#" 
          className="text-sm font-medium text-zinc-900"
        >
          Automatización
        </motion.a>
        <motion.a 
          whileHover={{ scale: 1.1, y: -2 }}
          href="#" 
          className="text-sm font-medium text-zinc-900"
        >
          Contacto
        </motion.a>
      </nav>
      
      <motion.button
        whileHover={{ scale: 1.1, rotate: 2 }}
        whileTap={{ scale: 0.95 }}
        className="bg-zinc-900 text-white px-6 py-2 rounded-full text-sm font-semibold"
      >
        Empezar
      </motion.button>
    </motion.div>
  );
}
