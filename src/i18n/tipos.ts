export type Idioma = "es" | "en";

export type Diccionario = {
  meta: {
    title: string;
    description: string;
    ogLocale: string;
  };
  comun: {
    volverArriba: string;
    menu: string;
    cerrarMenu: string;
    hablemos: string;
    contacto: string;
    privacidad: string;
    politicaPrivacidad: string;
    volver: string;
    volverInicio: string;
  };
  portada: {
    tagline: string;
    desliza: string;
  };
  inicio: {
    nav: {
      soluciones: string;
      proceso: string;
    };
    hero: {
      titulo: string;
      subtituloAntes: string;
      subtituloNegrita: string;
      subtituloDespues: string;
      cta: string;
      stats: [string, string, string];
    };
    problema: {
      titulo: string;
      sintomas: string[];
      caja: string;
      cta: string;
    };
    automatizacion: {
      titulo: string;
      masVendido: string;
      cards1: { title: string; tag: string; desc: string; featured: boolean }[];
      cards2: { title: string; tag: string; desc: string; featured: boolean }[];
      trust: string;
      muestra: string;
      cta: string;
    };
    proceso: {
      titulo: string;
      steps: { num: string; title: string; desc: string }[];
      cta: string;
    };
    footer: {
      eyebrow: string;
      titulo: string;
      subtitulo: string;
      cta: string;
    };
    formulario: {
      eyebrow: string;
      titulo: string;
      intro: string;
      datosContacto: string;
      nombre: string;
      email: string;
      prefijo: string;
      telefono: string;
      empresa: string;
      sobreNegocio: string;
      sector: string;
      sectores: { value: string; label: string }[];
      tamano: string;
      tamanos: { value: string; label: string }[];
      herramientas: string;
      ayuda: string;
      mensaje: string;
      enviando: string;
      enviar: string;
      recibido: string;
      recibidoDesc: string;
      cerrar: string;
      errorEnviar: string;
      errorConfig: string;
      errorReintento: string;
      subject: (nombre: string, sector: string) => string;
      sinSector: string;
    };
  };
  automatizacion: {
    nav: {
      inicio: string;
      contacto: string;
    };
    hero: {
      badge: string;
      titulo1: string;
      titulo2: string;
      subtitulo: string;
      cta: string;
      stats: [string, string, string][];
      nota: string;
    };
    casos: {
      eyebrow: string;
      titulo: string;
      items: { num: string; title: string; desc: string }[];
    };
    paraQuien: {
      eyebrow: string;
      titulo: string;
      clinicas: string;
      clinicasItems: string[];
      negocios: string;
      negociosItems: string[];
      cierreAntes: string;
      cierreDespues: string;
    };
    como: {
      eyebrow: string;
      titulo: string;
      steps: { num: string; title: string; desc: string; tag: string }[];
    };
    precios: {
      eyebrow: string;
      titulo: string;
      cta: string;
      tiers: {
        name: string;
        price: string;
        desc: string;
        features: string[];
        dark: boolean;
      }[];
    };
    faq: {
      eyebrow: string;
      titulo: string;
      items: { q: string; a: string }[];
    };
    ctaFinal: {
      eyebrow: string;
      titulo: string;
      cta: string;
      nota: string;
      volver: string;
    };
  };
  privacidad: {
    legal: string;
    titulo: string;
    actualizacion: string;
    bloques: {
      num: string;
      title: string;
      paragraphs: string[];
      list?: string[];
      table?: [string, string][];
      rights?: [string, string][];
      afterList?: string[];
    }[];
  };
};
