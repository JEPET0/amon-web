import svgPaths from "./svg-z8scad8el3";
import imgImageAuditoriaInicial from "figma:asset/cea2cea957e1ea75ed67adb2f56be0af4e1488c3.png";
import imgImagePropuestaEstrategica from "figma:asset/98cbf6a25360a25b1ec0afef58abdba3aa3a9e0f.png";
import imgImageImplementacionYSoporte from "figma:asset/a81474ec62479b852a66550073ddc3cb93d91106.png";
import imgImageAmon from "figma:asset/7edc8fa82d2804f8f7bff3fccf76ea7b58a5a0cb.png";
import imgLogoAmonFondoNegroPuntoAzul1 from "figma:asset/e93e1324338502942ef425b5c7be6c5c1a8818c7.png";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

function Container1() {
  return <div className="bg-[rgba(37,99,235,0.45)] h-[110.151px] rounded-[4px] w-[290px]" data-name="Container" />;
}

function Text() {
  return (
    <div className="absolute h-[110px] left-[278.81px] top-[110px] w-[290.359px]" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[110px] left-[145.5px] not-italic text-[#18181b] text-[88px] text-center top-px tracking-[-2.2px] whitespace-nowrap">tiempo</p>
      <div className="absolute flex h-[110px] items-center justify-center left-[-2.7px] top-[-4px] w-[295.765px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="-skew-x-3 flex-none">
          <Container1 />
        </div>
      </div>
    </div>
  );
}

function Container2() {
  return <div className="bg-[rgba(37,99,235,0.45)] h-[110.151px] rounded-[4px] w-[715px]" data-name="Container" />;
}

function Text1() {
  return (
    <div className="absolute h-[110px] left-[66.3px] top-[330px] w-[715.391px]" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[110px] left-[358.5px] not-italic text-[#18181b] text-[88px] text-center top-px tracking-[-2.2px] whitespace-nowrap">presencia digital.</p>
      <div className="absolute flex h-[110px] items-center justify-center left-[-2.69px] top-[-4px] w-[720.765px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="-skew-x-3 flex-none">
          <Container2 />
        </div>
      </div>
    </div>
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
  return (
    <div className="absolute h-[97.5px] left-[64px] top-[472px] w-[768px]" data-name="Paragraph">
      <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[32.5px] left-[384.48px] not-italic text-[#71717b] text-[20px] text-center top-[-1px] w-[708px]">Somos especialistas en soluciones tecnológicas para comercios y clínicas. Diseñamos tu página web para atraer nuevos clientes y automatizamos tus tareas diarias.</p>
    </div>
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
  return (
    <div className="absolute bg-[#18181b] h-[56px] left-[332.72px] rounded-[16px] shadow-[0px_8px_24px_0px_rgba(0,0,0,0.3)] top-[617.5px] w-[230.547px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] left-[99.5px] not-italic text-[16px] text-center text-white top-[15px] whitespace-nowrap">Ver qué hacemos</p>
      <Icon />
    </div>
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

function HeroSection() {
  return (
    <div 
      className="bg-white h-[1218px] overflow-clip shrink-0 w-full relative" 
      data-name="HeroSection"
    >
      <Container />
    </div>
  );
}

function Container3() {
  return <div className="bg-[rgba(37,99,235,0.45)] h-[60.037px] rounded-[4px] w-[400px]" data-name="Container" />;
}

function Text2() {
  return (
    <div className="absolute h-[60px] left-[335.39px] top-0 w-[400.344px]" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[60px] left-[200.5px] not-italic text-[#18181b] text-[48px] text-center top-[-1px] tracking-[-1.2px] whitespace-nowrap">horas a la semana</p>
      <div className="absolute flex h-[60px] items-center justify-center left-[-0.88px] top-[-4px] w-[402.095px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="-skew-x-2 flex-none">
          <Container3 />
        </div>
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="absolute h-[180px] left-[1118px] top-[160px] w-[848px]" data-name="Heading 2">
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[60px] left-[224.75px] not-italic text-[#18181b] text-[48px] text-center top-[-1px] tracking-[-1.2px] whitespace-nowrap">{`¿Cuántas `}</p>
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[60px] left-[424.16px] not-italic text-[#18181b] text-[48px] text-center top-[59px] tracking-[-1.2px] w-[806px]">inviertes en tareas que una máquina podría hacer por ti?</p>
      <Text2 />
    </div>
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

function ValuePropositionSection() {
  return (
    <div
      className="bg-[#fafafa] h-[649px] shrink-0 w-full relative" 
      data-name="ValuePropositionSection"
    >
      <Heading1 />
      <Paragraph1 />
    </div>
  );
}

function Container4() {
  return <div className="bg-[rgba(67,0,255,0.15)] h-[60.037px] rounded-[4px] w-[527px]" data-name="Container" />;
}

function Text3() {
  return (
    <div className="absolute h-[60px] left-[352.52px] top-[60px] w-[526.953px]" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[60px] left-[263px] not-italic text-[#1d1d1b] text-[48px] text-center top-[-1px] tracking-[-1.2px] whitespace-nowrap">soluciones a tu medida.</p>
      <div className="absolute flex h-[60px] items-center justify-center left-[-1.07px] top-[-4px] w-[529.095px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="-skew-x-2 flex-none">
          <Container4 />
        </div>
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="absolute h-[120px] left-[926px] top-[128px] w-[1232px]" data-name="Heading 2">
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[60px] left-[616.48px] not-italic text-[#1d1d1b] text-[48px] text-center top-[-1px] tracking-[-1.2px] whitespace-nowrap">{`No vendemos tecnología, diseñamos `}</p>
      <Text3 />
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-[49px] top-[49px] w-[454px]" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16px] min-h-px min-w-px not-italic relative text-[#64748b] text-[12px] tracking-[1.2px] uppercase">01 — Diseño Web</p>
    </div>
  );
}

function Heading3() {
  return (
    <div className="absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[75px] leading-[37.5px] left-[49px] text-[#1d1d1b] text-[30px] top-[81px] w-[454px] whitespace-nowrap" data-name="Heading 3">
      <p className="absolute left-0 top-[-1px]">Tu escaparate en internet,</p>
      <p className="absolute left-0 top-[36.5px]">diseñado para convertir.</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="absolute h-[78px] left-[49px] top-[180px] w-[454px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[26px] left-0 not-italic text-[#64748b] text-[16px] top-[-1px] w-[453px]">Webs a medida para comercios y clínicas que generan confianza desde el primer segundo. Posicionamiento local, arquitectura de persuasión y velocidad de carga impecable.</p>
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-0 size-[20px] top-[2px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.pb8f0300} id="Vector" stroke="var(--stroke-0, #4300FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.08333" />
        </g>
      </svg>
    </div>
  );
}

function Text4() {
  return (
    <div className="absolute h-[20px] left-[32px] top-0 w-[313.094px]" data-name="Text">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#1d1d1b] text-[14px] top-0 whitespace-nowrap">Diseño 100% a medida, sin plantillas genéricas</p>
    </div>
  );
}

function ListItem() {
  return (
    <div className="h-[22px] relative shrink-0 w-full" data-name="List Item">
      <Icon1 />
      <Text4 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="absolute left-0 size-[20px] top-[2px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.pb8f0300} id="Vector" stroke="var(--stroke-0, #4300FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.08333" />
        </g>
      </svg>
    </div>
  );
}

function Text5() {
  return (
    <div className="absolute h-[20px] left-[32px] top-0 w-[284.141px]" data-name="Text">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#1d1d1b] text-[14px] top-0 whitespace-nowrap">SEO local para aparecer cuando te buscan</p>
    </div>
  );
}

function ListItem1() {
  return (
    <div className="h-[22px] relative shrink-0 w-full" data-name="List Item">
      <Icon2 />
      <Text5 />
    </div>
  );
}

function Icon3() {
  return (
    <div className="absolute left-0 size-[20px] top-[2px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.pb8f0300} id="Vector" stroke="var(--stroke-0, #4300FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.08333" />
        </g>
      </svg>
    </div>
  );
}

function Text6() {
  return (
    <div className="absolute h-[20px] left-[32px] top-0 w-[269.984px]" data-name="Text">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#1d1d1b] text-[14px] top-0 whitespace-nowrap">Optimización móvil y velocidad de carga</p>
    </div>
  );
}

function ListItem2() {
  return (
    <div className="h-[22px] relative shrink-0 w-full" data-name="List Item">
      <Icon3 />
      <Text6 />
    </div>
  );
}

function List() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[98px] items-start left-[49px] top-[290px] w-[454px]" data-name="List">
      <ListItem />
      <ListItem1 />
      <ListItem2 />
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] font-extrabold leading-[32px] left-0 text-[#1d1d1b] text-[24px] top-0 whitespace-nowrap">+60%</p>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[#64748b] text-[12px] tracking-[0.6px] uppercase">Visitas orgánicas</p>
    </div>
  );
}

function Container8() {
  return (
    <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <Paragraph4 />
      <Paragraph5 />
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] font-extrabold leading-[32px] left-0 text-[#1d1d1b] text-[24px] top-0 whitespace-nowrap">2-3x</p>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[#64748b] text-[12px] tracking-[0.6px] uppercase">Más conversiones</p>
    </div>
  );
}

function Container9() {
  return (
    <div className="col-2 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <Paragraph6 />
      <Paragraph7 />
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute bg-[#f8fafc] gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[96px] left-[49px] p-[24px] rounded-[16px] top-[428px] w-[454px]" data-name="Container">
      <Container8 />
      <Container9 />
    </div>
  );
}

function Container6() {
  return (
    <div className="bg-white col-1 justify-self-stretch relative rounded-[24px] row-1 self-stretch shrink-0" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#f1f5f9] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Paragraph2 />
      <Heading3 />
      <Paragraph3 />
      <List />
      <Container7 />
    </div>
  );
}

function Container11() {
  return <div className="absolute bg-[rgba(67,0,255,0.3)] blur-[50px] left-[392px] rounded-[33554400px] size-[256px] top-[-96px]" data-name="Container" />;
}

function Paragraph8() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-0 top-0 w-[456px]" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16px] min-h-px min-w-px not-italic relative text-[#94a3b8] text-[12px] tracking-[1.2px] uppercase">02 — Automatización</p>
    </div>
  );
}

function Heading4() {
  return (
    <div className="absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[112.5px] leading-[37.5px] left-0 text-[30px] text-white top-[32px] w-[456px]" data-name="Heading 3">
      <p className="absolute left-0 top-[-1px] w-[396px]">Tu negocio funcionando sin que</p>
      <p className="absolute left-0 top-[74px] whitespace-nowrap">toques nada.</p>
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="absolute h-[78px] left-0 top-[168.5px] w-[456px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[26px] left-0 not-italic text-[#94a3b8] text-[16px] top-[-1px] w-[450px]">Conectamos tus herramientas para que los procesos repetitivos ocurran solos. Reservas, recordatorios, CRM, facturación — todo en automático, sin intervención manual.</p>
    </div>
  );
}

function Icon4() {
  return (
    <div className="absolute left-0 size-[20px] top-[2px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.pb8f0300} id="Vector" stroke="var(--stroke-0, #4300FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.08333" />
        </g>
      </svg>
    </div>
  );
}

function Text7() {
  return (
    <div className="absolute h-[20px] left-[32px] top-0 w-[267.078px]" data-name="Text">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[14px] text-white top-0 whitespace-nowrap">Reservas y confirmaciones automáticas</p>
    </div>
  );
}

function ListItem3() {
  return (
    <div className="h-[22px] relative shrink-0 w-full" data-name="List Item">
      <Icon4 />
      <Text7 />
    </div>
  );
}

function Icon5() {
  return (
    <div className="absolute left-0 size-[20px] top-[2px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.pb8f0300} id="Vector" stroke="var(--stroke-0, #4300FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.08333" />
        </g>
      </svg>
    </div>
  );
}

function Text8() {
  return (
    <div className="absolute h-[20px] left-[32px] top-0 w-[244.516px]" data-name="Text">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[14px] text-white top-0 whitespace-nowrap">Recordatorios por email y WhatsApp</p>
    </div>
  );
}

function ListItem4() {
  return (
    <div className="h-[22px] relative shrink-0 w-full" data-name="List Item">
      <Icon5 />
      <Text8 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="absolute left-0 size-[20px] top-[2px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.pb8f0300} id="Vector" stroke="var(--stroke-0, #4300FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.08333" />
        </g>
      </svg>
    </div>
  );
}

function Text9() {
  return (
    <div className="absolute h-[20px] left-[32px] top-0 w-[231.672px]" data-name="Text">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[14px] text-white top-0 whitespace-nowrap">Integración con CRM y facturación</p>
    </div>
  );
}

function ListItem5() {
  return (
    <div className="h-[22px] relative shrink-0 w-full" data-name="List Item">
      <Icon6 />
      <Text9 />
    </div>
  );
}

function List1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[98px] items-start left-0 top-[278.5px] w-[456px]" data-name="List">
      <ListItem3 />
      <ListItem4 />
      <ListItem5 />
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] font-extrabold leading-[28px] left-0 text-[20px] text-white top-0 whitespace-nowrap">15h</p>
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[15px] left-0 not-italic text-[#94a3b8] text-[10px] top-0 tracking-[-0.25px] uppercase whitespace-nowrap">Ahorro/semana</p>
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute content-stretch flex flex-col h-[43px] items-start left-[24px] top-[24px] w-[130.656px]" data-name="Container">
      <Paragraph10 />
      <Paragraph11 />
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] font-extrabold leading-[28px] left-0 text-[20px] text-white top-0 whitespace-nowrap">24/7</p>
    </div>
  );
}

function Paragraph13() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[15px] left-0 not-italic text-[#94a3b8] text-[10px] top-0 tracking-[-0.25px] uppercase whitespace-nowrap">Operación</p>
    </div>
  );
}

function Container15() {
  return (
    <div className="absolute content-stretch flex flex-col h-[43px] items-start left-[162.66px] px-[9px] top-[24px] w-[130.672px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-l border-r border-solid inset-0 pointer-events-none" />
      <Paragraph12 />
      <Paragraph13 />
    </div>
  );
}

function Paragraph14() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] font-extrabold leading-[28px] left-0 text-[20px] text-white top-0 whitespace-nowrap">0</p>
    </div>
  );
}

function Paragraph15() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[15px] left-0 not-italic text-[#94a3b8] text-[10px] top-0 tracking-[-0.25px] uppercase whitespace-nowrap">Errores manuales</p>
    </div>
  );
}

function Container16() {
  return (
    <div className="absolute content-stretch flex flex-col h-[43px] items-start left-[301.33px] top-[24px] w-[130.672px]" data-name="Container">
      <Paragraph14 />
      <Paragraph15 />
    </div>
  );
}

function Container13() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.1)] h-[91px] left-0 rounded-[16px] top-[416.5px] w-[456px]" data-name="Container">
      <Container14 />
      <Container15 />
      <Container16 />
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute h-[507.5px] left-[48px] top-[48px] w-[456px]" data-name="Container">
      <Paragraph8 />
      <Heading4 />
      <Paragraph9 />
      <List1 />
      <Container13 />
    </div>
  );
}

function Container10() {
  return (
    <div className="bg-[#1d1d1b] col-2 justify-self-stretch overflow-clip relative rounded-[24px] row-1 self-stretch shadow-[0px_0px_0px_8px_#f8fafc] shrink-0" data-name="Container">
      <Container11 />
      <Container12 />
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute gap-x-[48px] gap-y-[48px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[603.5px] left-[966px] top-[328px] w-[1152px]" data-name="Container">
      <Container6 />
      <Container10 />
    </div>
  );
}

function ServicesSection() {
  return (
    <div className="bg-white h-[1059.5px] relative shrink-0 w-full" data-name="ServicesSection">
      <Heading2 />
      <Container5 />
    </div>
  );
}

function Paragraph16() {
  return (
    <div className="h-[72px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Black',sans-serif] font-black leading-[72px] left-0 not-italic text-[#e4e4e7] text-[72px] top-0 tracking-[-1.8px] whitespace-nowrap">01</p>
    </div>
  );
}

function Heading5() {
  return (
    <div className="content-stretch flex h-[36px] items-start relative shrink-0 w-full" data-name="Heading 3">
      <p className="flex-[1_0_0] font-['Inter:Bold',sans-serif] font-bold leading-[36px] min-h-px min-w-px not-italic relative text-[#18181b] text-[30px] tracking-[-0.75px]">Auditoría Inicial</p>
    </div>
  );
}

function Paragraph17() {
  return (
    <div className="h-[87.75px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[29.25px] left-0 not-italic text-[#71717b] text-[18px] top-px w-[503px]">Analizamos tus procesos actuales para identificar fugas de tiempo y encontrar las mejores oportunidades de conversión.</p>
    </div>
  );
}

function Container18() {
  return (
    <div className="flex-[1_0_0] h-[243.75px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative size-full">
        <Paragraph16 />
        <Heading5 />
        <Paragraph17 />
      </div>
    </div>
  );
}

function ImageAuditoriaInicial() {
  return (
    <div className="h-[502px] relative shrink-0 w-full" data-name="Image (Auditoría Inicial)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageAuditoriaInicial} />
    </div>
  );
}

function Container19() {
  return (
    <div className="bg-white relative rounded-[24px] shrink-0 size-[504px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <ImageAuditoriaInicial />
      </div>
      <div aria-hidden="true" className="absolute border border-[#f4f4f5] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex gap-[96px] h-[504px] items-center relative shrink-0 w-full" data-name="Container">
      <Container18 />
      <Container19 />
    </div>
  );
}

function ImagePropuestaEstrategica() {
  return (
    <div className="h-[502px] relative shrink-0 w-full" data-name="Image (Propuesta Estratégica)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImagePropuestaEstrategica} />
    </div>
  );
}

function Container21() {
  return (
    <div className="bg-white relative rounded-[24px] shrink-0 size-[504px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <ImagePropuestaEstrategica />
      </div>
      <div aria-hidden="true" className="absolute border border-[#f4f4f5] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Paragraph18() {
  return (
    <div className="h-[72px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Black',sans-serif] font-black leading-[72px] left-0 not-italic text-[#e4e4e7] text-[72px] top-0 tracking-[-1.8px] whitespace-nowrap">02</p>
    </div>
  );
}

function Heading6() {
  return (
    <div className="content-stretch flex h-[36px] items-start relative shrink-0 w-full" data-name="Heading 3">
      <p className="flex-[1_0_0] font-['Inter:Bold',sans-serif] font-bold leading-[36px] min-h-px min-w-px not-italic relative text-[#18181b] text-[30px] tracking-[-0.75px]">Propuesta Estratégica</p>
    </div>
  );
}

function Paragraph19() {
  return (
    <div className="h-[87.75px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[29.25px] left-0 not-italic text-[#71717b] text-[18px] top-px w-[494px]">Diseñamos un plan de acción claro y transparente, priorizando las soluciones tecnológicas de mayor impacto para tu negocio.</p>
    </div>
  );
}

function Container22() {
  return (
    <div className="flex-[1_0_0] h-[243.75px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative size-full">
        <Paragraph18 />
        <Heading6 />
        <Paragraph19 />
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex gap-[96px] h-[504px] items-center justify-end relative shrink-0 w-full" data-name="Container">
      <Container21 />
      <Container22 />
    </div>
  );
}

function Paragraph20() {
  return (
    <div className="h-[72px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Black',sans-serif] font-black leading-[72px] left-0 not-italic text-[#e4e4e7] text-[72px] top-0 tracking-[-1.8px] whitespace-nowrap">03</p>
    </div>
  );
}

function Heading7() {
  return (
    <div className="content-stretch flex h-[36px] items-start relative shrink-0 w-full" data-name="Heading 3">
      <p className="flex-[1_0_0] font-['Inter:Bold',sans-serif] font-bold leading-[36px] min-h-px min-w-px not-italic relative text-[#18181b] text-[30px] tracking-[-0.75px]">Implementación y Soporte</p>
    </div>
  );
}

function Paragraph21() {
  return (
    <div className="h-[87.75px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[29.25px] left-0 not-italic text-[#71717b] text-[18px] top-px w-[502px]">Desarrollamos e integramos la tecnología sin interrumpir tu operación diaria, acompañándote y dándote soporte en cada paso.</p>
    </div>
  );
}

function Container24() {
  return (
    <div className="flex-[1_0_0] h-[243.75px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative size-full">
        <Paragraph20 />
        <Heading7 />
        <Paragraph21 />
      </div>
    </div>
  );
}

function ImageImplementacionYSoporte() {
  return (
    <div className="h-[502px] relative shrink-0 w-full" data-name="Image (Implementación y Soporte)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageImplementacionYSoporte} />
    </div>
  );
}

function Container25() {
  return (
    <div className="bg-white relative rounded-[24px] shrink-0 size-[504px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <ImageImplementacionYSoporte />
      </div>
      <div aria-hidden="true" className="absolute border border-[#f4f4f5] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex gap-[96px] h-[504px] items-center relative shrink-0 w-full" data-name="Container">
      <Container24 />
      <Container25 />
    </div>
  );
}

function ProcessSection() {
  return (
    <div className="bg-white h-[2024px] relative shrink-0 w-full" data-name="ProcessSection">
      <div className="content-stretch flex flex-col gap-[128px] items-start pt-[128px] px-[990px] relative size-full">
        <Container17 />
        <Container20 />
        <Container23 />
      </div>
    </div>
  );
}

function Heading8() {
  return (
    <div className="absolute h-[48px] left-[24px] top-0 w-[720px]" data-name="Heading 2">
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[48px] left-[360.27px] not-italic text-[#1d1d1b] text-[48px] text-center top-[-1px] tracking-[-1.2px] whitespace-nowrap">Cuéntanos sobre tu negocio.</p>
    </div>
  );
}

function TextInput() {
  return (
    <div className="content-stretch flex h-[28px] items-center overflow-clip relative shrink-0 w-full" data-name="Text Input">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#9f9fa9] text-[20px] whitespace-nowrap">Tu Nombre</p>
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex flex-col h-[45px] items-start pb-px relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e4e4e7] border-b border-solid inset-0 pointer-events-none" />
      <TextInput />
    </div>
  );
}

function EmailInput() {
  return (
    <div className="content-stretch flex h-[28px] items-center overflow-clip relative shrink-0 w-full" data-name="Email Input">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#9f9fa9] text-[20px] whitespace-nowrap">Tu Correo Electrónico</p>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col h-[45px] items-start pb-px relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e4e4e7] border-b border-solid inset-0 pointer-events-none" />
      <EmailInput />
    </div>
  );
}

function Option() {
  return <div className="absolute left-[-1182px] size-0 top-[-5377.5px]" data-name="Option" />;
}

function Option1() {
  return <div className="absolute left-[-1182px] size-0 top-[-5377.5px]" data-name="Option" />;
}

function Option2() {
  return <div className="absolute left-[-1182px] size-0 top-[-5377.5px]" data-name="Option" />;
}

function Option3() {
  return <div className="absolute left-[-1182px] size-0 top-[-5377.5px]" data-name="Option" />;
}

function Option4() {
  return <div className="absolute left-[-1182px] size-0 top-[-5377.5px]" data-name="Option" />;
}

function Option5() {
  return <div className="absolute left-[-1182px] size-0 top-[-5377.5px]" data-name="Option" />;
}

function Dropdown() {
  return (
    <div className="absolute h-[28px] left-0 top-0 w-[720px]" data-name="Dropdown">
      <Option />
      <Option1 />
      <Option2 />
      <Option3 />
      <Option4 />
      <Option5 />
    </div>
  );
}

function Icon7() {
  return (
    <div className="absolute left-[700px] size-[20px] top-[12px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d="M5 7.5L10 12.5L15 7.5" id="Vector" stroke="var(--stroke-0, #9F9FA9)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container29() {
  return (
    <div className="h-[45px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e4e4e7] border-b border-solid inset-0 pointer-events-none" />
      <Dropdown />
      <Icon7 />
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#1d1d1b] h-[68px] relative rounded-[16px] shadow-[0px_8px_24px_0px_rgba(0,0,0,0.3)] shrink-0 w-[214.797px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[28px] left-[107.5px] not-italic text-[18px] text-center text-white top-[20px] whitespace-nowrap">Enviar Solicitud</p>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="h-[100px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex items-start justify-center pl-[252.594px] pr-[252.609px] pt-[32px] relative size-full">
          <Button1 />
        </div>
      </div>
    </div>
  );
}

function Form() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[32px] h-[331px] items-start left-[24px] top-[112px] w-[720px]" data-name="Form">
      <Container27 />
      <Container28 />
      <Container29 />
      <Container30 />
    </div>
  );
}

function Paragraph22() {
  return (
    <div className="absolute h-[20px] left-[24px] top-[491px] w-[720px]" data-name="Paragraph">
      <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-[360.31px] not-italic text-[#71717b] text-[14px] text-center top-0 tracking-[-0.1504px] whitespace-nowrap">Te responderemos en menos de 24 horas</p>
    </div>
  );
}

function Container26() {
  return (
    <div className="h-[511px] relative shrink-0 w-full" data-name="Container">
      <Heading8 />
      <Form />
      <Paragraph22 />
    </div>
  );
}

function ContactSection() {
  return (
    <div className="bg-[#fafafa] h-[832px] relative shrink-0 w-full" data-name="ContactSection">
      <div aria-hidden="true" className="absolute border-[#f4f4f5] border-solid border-t inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col items-start pt-[161px] px-[1158px] relative size-full">
        <Container26 />
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[1218px] items-start left-0 top-0 w-[3084px]" data-name="App">
      <HeroSection />
      <ValuePropositionSection />
      <ServicesSection />
      <ProcessSection />
      <ContactSection />
    </div>
  );
}

function ImageAmon() {
  return (
    <div className="flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Image (amon)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageAmon} />
    </div>
  );
}

function Button2() {
  return (
    <div className="relative shrink-0 size-[48px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <ImageAmon />
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="h-[20px] relative shrink-0 w-[80.219px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[40px] not-italic text-[#1d1d1b] text-[14px] text-center top-0 whitespace-nowrap">Diseño Web</p>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[52.5px] not-italic text-[#1d1d1b] text-[14px] text-center top-0 whitespace-nowrap">Automatización</p>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="h-[20px] relative shrink-0 w-[61.094px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[31px] not-italic text-[#1d1d1b] text-[14px] text-center top-0 whitespace-nowrap">Contacto</p>
      </div>
    </div>
  );
}

function Navigation() {
  return (
    <div className="h-[20px] relative shrink-0 w-[309.688px]" data-name="Navigation">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[32px] items-center relative size-full">
        <Button3 />
        <Button4 />
        <Button5 />
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="bg-[#1d1d1b] h-[40px] relative rounded-[33554400px] shrink-0 w-[99.375px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] left-[50px] not-italic text-[14px] text-center text-white top-[10px] whitespace-nowrap">Empezar</p>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="absolute bg-white content-stretch flex h-[80px] items-center justify-between left-0 px-[926px] top-0 w-[3084px]" data-name="Header">
      <Button2 />
      <Navigation />
      <Button6 />
    </div>
  );
}

export default function MakeThisWebsiteReal() {
  return (
    <div className="bg-white relative size-full" data-name="Make this website real">
      <App />
      <Header />
      <div className="absolute h-[2195px] left-[-9px] top-[5783px] w-[3103px] hidden" data-name="LOGO AMON FONDO NEGRO PUNTO AZUL 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLogoAmonFondoNegroPuntoAzul1} />
      </div>
    </div>
  );
}