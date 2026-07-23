import { Link } from "react-router-dom";

const V = "#4300FF";
const B = "#1D1D1B";

export default function PoliticaPrivacidad() {
  return (
    <div className="relative w-full" style={{ background: B }}>
      {/* Header mínimo */}
      <header className="sticky top-0 z-50 flex h-20 items-center px-6 md:px-16 border-b-4 border-white/10" style={{ background: B }}>
        <Link to="/" className="font-black text-xl uppercase tracking-widest text-white">
          AMŌN
        </Link>
        <Link
          to="/"
          className="ml-auto text-sm font-black uppercase tracking-widest text-white/50 hover:text-white transition-colors"
        >
          ← Volver
        </Link>
      </header>

      {/* Título */}
      <section className="border-b-4 border-white/10" style={{ paddingTop: "80px", paddingBottom: "64px" }}>
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <p className="text-xs font-black uppercase tracking-[0.3em] mb-6" style={{ color: V }}>
            LEGAL
          </p>
          <h1 className="text-[clamp(40px,7vw,96px)] font-black text-white uppercase tracking-tight leading-[0.95]">
            POLÍTICA DE<br />PRIVACIDAD.
          </h1>
          <p className="mt-8 text-lg text-white/50 font-medium">
            Última actualización: mayo de 2026
          </p>
        </div>
      </section>

      {/* Contenido */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6 md:px-8 space-y-16">

          {/* 1. Responsable */}
          <Block num="01" title="RESPONSABLE DEL TRATAMIENTO">
            <p>
              En cumplimiento del Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD),
              te informamos de que el responsable del tratamiento de tus datos personales es:
            </p>
            <Table rows={[
              ["Titular", "Víctor Jaén Ruiz"],
              ["Actividad", "Automatización de procesos empresariales (autónomo)"],
              ["Domicilio", "España"],
              ["Correo electrónico", "victorjaenruiz@gmail.com"],
              ["Sitio web", "studioamon.com"],
            ]} />
          </Block>

          {/* 2. Datos que recogemos */}
          <Block num="02" title="DATOS QUE RECOGEMOS">
            <p>
              Al rellenar el formulario de auditoría disponible en el sitio web, puedes
              facilitar los siguientes datos:
            </p>
            <ul className="mt-4 space-y-2">
              {[
                "Nombre y apellidos (obligatorio)",
                "Dirección de correo electrónico (obligatorio)",
                "Número de teléfono (opcional)",
                "Nombre de la empresa o negocio (opcional)",
                "Sector de actividad (opcional)",
                "Tamaño del equipo (opcional)",
                "Herramientas que utilizas actualmente (opcional)",
                "Descripción de tus necesidades o consulta (opcional)",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-white/70 font-medium text-lg">
                  <span className="mt-1.5 w-2 h-2 flex-shrink-0 rounded-full" style={{ background: V }} />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6">
              No se recogen datos especialmente protegidos (salud, ideología, origen racial, etc.).
            </p>
          </Block>

          {/* 3. Finalidad */}
          <Block num="03" title="FINALIDAD DEL TRATAMIENTO">
            <p>Tus datos se utilizan exclusivamente para:</p>
            <ul className="mt-4 space-y-3">
              {[
                "Estudiar tu caso y preparar la propuesta de auditoría solicitada.",
                "Ponernos en contacto contigo para concertar la llamada o reunión inicial.",
                "Gestionar la relación comercial derivada del servicio contratado, si fuera el caso.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-white/70 font-medium text-lg">
                  <span className="font-black flex-shrink-0" style={{ color: V }}>→</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6">
              No se utilizan tus datos para envíos de publicidad masiva ni se elaboran perfiles
              automatizados con fines de decisión vinculante.
            </p>
          </Block>

          {/* 4. Base jurídica */}
          <Block num="04" title="BASE JURÍDICA">
            <p>
              El tratamiento de tus datos se fundamenta en el{" "}
              <span className="text-white font-black">consentimiento</span> que prestas al rellenar y
              enviar el formulario de contacto (art. 6.1.a RGPD). Puedes retirar ese consentimiento
              en cualquier momento sin que ello afecte a la licitud del tratamiento previo.
            </p>
            <p className="mt-4">
              En el caso de que exista una relación contractual, la base jurídica será la{" "}
              <span className="text-white font-black">ejecución de un contrato</span> (art. 6.1.b RGPD).
            </p>
          </Block>

          {/* 5. Conservación */}
          <Block num="05" title="CONSERVACIÓN DE LOS DATOS">
            <p>
              Los datos se conservarán durante el tiempo necesario para gestionar tu solicitud y,
              en su caso, mantener la relación comercial. Una vez concluida dicha relación, se
              conservarán bloqueados durante los plazos legales aplicables (generalmente 5 años)
              para atender posibles reclamaciones, tras lo cual serán suprimidos.
            </p>
            <p className="mt-4">
              Si no se llega a contratar ningún servicio, los datos de la auditoría se eliminarán
              en un plazo máximo de <span className="text-white font-black">12 meses</span> desde
              la última comunicación.
            </p>
          </Block>

          {/* 6. Encargados */}
          <Block num="06" title="TERCEROS Y ENCARGADOS DE TRATAMIENTO">
            <p>
              Para la recepción de los formularios enviados a través del sitio web se utiliza el
              servicio <span className="text-white font-black">Web3Forms</span> (web3forms.com),
              que actúa como encargado del tratamiento y procesa los datos únicamente para
              transmitirlos al correo del responsable. Puedes consultar su política de privacidad en{" "}
              <a
                href="https://web3forms.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:opacity-70 transition-opacity"
                style={{ color: V }}
              >
                web3forms.com/privacy
              </a>.
            </p>
            <p className="mt-4">
              No se ceden datos a terceros para fines comerciales propios ni se realizan
              transferencias internacionales de datos fuera del Espacio Económico Europeo, salvo
              las inherentes a los servicios tecnológicos indicados y con las garantías adecuadas.
            </p>
          </Block>

          {/* 7. Cookies */}
          <Block num="07" title="COOKIES Y RASTREO">
            <p>
              Este sitio web <span className="text-white font-black">no utiliza cookies propias
              ni de terceros</span> con fines analíticos o publicitarios. No se instala ningún
              tracker ni herramienta de medición de audiencia. La navegación es completamente
              anónima salvo que decidas enviar el formulario de contacto.
            </p>
          </Block>

          {/* 8. Derechos */}
          <Block num="08" title="TUS DERECHOS">
            <p>
              Como interesado, puedes ejercer en cualquier momento los siguientes derechos ante el
              responsable del tratamiento:
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                ["Acceso", "Conocer qué datos tuyos tratamos."],
                ["Rectificación", "Corregir datos inexactos o incompletos."],
                ["Supresión", "Solicitar que eliminemos tus datos."],
                ["Oposición", "Oponerte al tratamiento en determinadas circunstancias."],
                ["Limitación", "Restringir el tratamiento en ciertos supuestos."],
                ["Portabilidad", "Recibir tus datos en formato estructurado."],
              ].map(([right, desc]) => (
                <div key={right} className="border-2 border-white/10 p-5">
                  <p className="font-black uppercase tracking-wide text-white mb-1">{right}</p>
                  <p className="text-white/50 font-medium text-base">{desc}</p>
                </div>
              ))}
            </div>
            <p className="mt-8">
              Para ejercer cualquiera de estos derechos, escríbenos a{" "}
              <a
                href="mailto:victorjaenruiz@gmail.com"
                className="font-black underline underline-offset-2 hover:opacity-70 transition-opacity"
                style={{ color: V }}
              >
                victorjaenruiz@gmail.com
              </a>{" "}
              indicando el derecho que quieres ejercer y adjuntando una copia de tu DNI u otro
              documento identificativo. Te responderemos en el plazo máximo de un mes.
            </p>
            <p className="mt-4">
              Si consideras que el tratamiento no se ajusta a la normativa vigente, tienes derecho
              a presentar una reclamación ante la{" "}
              <span className="text-white font-black">
                Agencia Española de Protección de Datos (AEPD)
              </span>{" "}
              —{" "}
              <a
                href="https://www.aepd.es"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:opacity-70 transition-opacity"
                style={{ color: V }}
              >
                www.aepd.es
              </a>.
            </p>
          </Block>

          {/* 9. Modificaciones */}
          <Block num="09" title="MODIFICACIONES DE ESTA POLÍTICA">
            <p>
              Esta política puede actualizarse para adaptarse a cambios legislativos o a nuevas
              funcionalidades del sitio web. La fecha de la última actualización figura siempre al
              inicio del documento. Te recomendamos revisarla periódicamente.
            </p>
          </Block>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 px-6 md:px-16">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <Link to="/" className="font-black text-xl uppercase tracking-widest text-white">
            AMŌN
          </Link>
          <p className="text-xs font-semibold uppercase tracking-widest text-white/40">
            © 2026 AMŌN
          </p>
          <Link
            to="/"
            className="text-xs font-black uppercase tracking-widest text-white/60 hover:text-white transition-colors"
          >
            Volver al inicio →
          </Link>
        </div>
      </footer>
    </div>
  );
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function Block({ num, title, children }: { num: string; title: string; children: React.ReactNode }) {
  return (
    <div className="border-t-4 border-white/10 pt-10">
      <div className="flex items-start gap-6 mb-6">
        <p className="text-4xl font-black leading-none flex-shrink-0" style={{ color: V }}>{num}</p>
        <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight leading-tight pt-1">
          {title}
        </h2>
      </div>
      <div className="pl-0 md:pl-16 text-white/60 font-medium text-lg leading-relaxed space-y-4">
        {children}
      </div>
    </div>
  );
}

function Table({ rows }: { rows: [string, string][] }) {
  return (
    <div className="mt-6 border-2 border-white/10 overflow-hidden">
      {rows.map(([label, value], i) => (
        <div
          key={label}
          className={`flex flex-col sm:flex-row ${i < rows.length - 1 ? "border-b-2 border-white/10" : ""}`}
        >
          <div className="sm:w-44 flex-shrink-0 px-5 py-4 font-black uppercase tracking-wide text-sm text-white border-b-2 sm:border-b-0 sm:border-r-2 border-white/10">
            {label}
          </div>
          <div className="px-5 py-4 text-white/60 font-medium text-base">
            {value}
          </div>
        </div>
      ))}
    </div>
  );
}
