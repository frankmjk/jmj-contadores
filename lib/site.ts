/**
 * Contenido editable del sitio.
 * Todo el texto, planes y datos de contacto viven aquí para que puedas
 * cambiarlos sin tocar los componentes.
 */

export const site = {
  name: "JMJ Contadores",
  shortName: "JMJ",
  tagline: "Contadores públicos colegiados",
  description:
    "Estudio contable en Perú: asesoría tributaria, outsourcing contable y outsourcing de planillas para pymes y emprendedores. Atención 100% online.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  contact: {
    whatsappNumber: "51967731927",
    phoneDisplay: "+51 967 731 927",
    /** Déjalo vacío para ocultarlo en la web */
    email: "",
    /** Modalidad de atención: el estudio no tiene oficina física abierta al público */
    office: "Oficina Online",
    officeDetail: "Atención en todo el Perú",
    /** Reuniones presenciales: siempre previa coordinación y en la oficina del cliente */
    inPerson: "Previa coordinación, en la oficina del cliente",
    responseTime: "Respuesta en menos de 24 horas hábiles",
    /**
     * Horario de atención por WhatsApp (hora de Lima). Define el estado "Disponible ahora".
     * days: 1 = lunes … 7 = domingo. ⚠️ Confírmalo con el estudio.
     */
    hours: { days: [1, 2, 3, 4, 5], open: 9, close: 18, label: "Lunes a viernes, 9:00 a 18:00" },
  },
} as const;

export const whatsappHref = (text = "Hola, quisiera agendar una consulta con JMJ Contadores.") =>
  `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;

/** Navegación por capítulos (arquitectura Stitch). El 01 es el hero. */
export const nav = [
  { id: "sunat", n: "02", label: "SUNAT", long: "Consola SUNAT" },
  { id: "servicios", n: "03", label: "Servicios", long: "Servicios" },
  { id: "planes", n: "04", label: "Planes", long: "Planes" },
  { id: "contacto", n: "05", label: "Contacto", long: "Contacto" },
] as const;

export type SectionId = (typeof nav)[number]["id"];

export const metrics = [
  { value: 10, prefix: "", suffix: "", label: "años de experiencia" },
  { value: 100, prefix: "", suffix: "%", label: "atención remota" },
  { text: "SUNAT", label: "Vencimiento de obligaciones tributarias" },
] as const;

export type ServiceIcon = "tributaria" | "contabilidad" | "planillas";

export const services: {
  id: string;
  icon: ServiceIcon;
  title: string;
  description: string;
  points: string[];
}[] = [
  {
    id: "tributaria",
    icon: "tributaria",
    title: "Asesoría tributaria",
    description:
      "Planificamos tu carga tributaria conforme a la legislación vigente, sin dejar de cumplir con SUNAT.",
    points: ["Declaraciones mensuales de IGV y Renta", "Planeamiento tributario", "Atención de fiscalizaciones"],
  },
  {
    id: "contabilidad",
    icon: "contabilidad",
    title: "Outsourcing contable",
    description:
      "Llevamos tu contabilidad completa: libros y estados financieros claros, ordenados y al día para que tomes mejores decisiones.",
    points: ["Libros electrónicos PLE y SIRE", "Estados financieros mensuales", "Conciliaciones bancarias"],
  },
  {
    id: "planillas",
    icon: "planillas",
    title: "Outsourcing de planillas",
    description:
      "Nos encargamos de tu planilla de punta a punta: cálculo, beneficios sociales y cumplimiento laboral de tu equipo.",
    points: ["PLAME y T-Registro", "CTS, gratificaciones y vacaciones", "Boletas y liquidaciones"],
  },
];

export type Plan = {
  id: string;
  name: string;
  regime: string;
  audience: string;
  featured?: boolean;
  features: string[];
};

export const plans: Plan[] = [
  {
    id: "emprendedor",
    name: "Emprendedor",
    regime: "Nuevo RUS",
    audience: "Para personas con negocio que recién se formalizan.",
    features: [
      "Pago mensual de la cuota del Nuevo RUS",
      "Control de tus límites de ingresos y compras",
      "Guía para emitir comprobantes electrónicos",
      "Recordatorios antes de cada vencimiento",
      "Soporte por WhatsApp",
    ],
  },
  {
    id: "pyme",
    name: "Pyme",
    regime: "RER · Régimen MYPE Tributario",
    audience: "Para pequeñas y medianas empresas en crecimiento.",
    featured: true,
    features: [
      "Contabilidad completa y libros electrónicos",
      "Declaraciones mensuales de IGV y Renta",
      "Outsourcing de planillas (hasta 5 trabajadores)",
      "Declaración jurada anual",
      "Reporte financiero mensual",
      "Contador asignado",
    ],
  },
  {
    id: "corporativo",
    name: "Corporativo",
    regime: "Régimen General",
    audience: "Para empresas con mayor volumen y estructura.",
    features: [
      "Estados financieros y análisis mensual",
      "Planeamiento tributario anual",
      "Outsourcing de planillas sin límite de trabajadores",
      "Revisión tributaria preventiva semestral",
      "Reunión mensual de cierre",
      "Atención prioritaria",
    ],
  },
];

export const pricingNote =
  "Cada plan se cotiza según el volumen de operaciones de tu empresa. Te enviamos la propuesta después del diagnóstico gratuito, sin compromiso.";

export const steps = [
  {
    title: "Diagnóstico gratuito",
    text: "Revisamos tu situación tributaria y contable actual, y detectamos riesgos y oportunidades. Sin costo.",
    deliverable: "Informe de diagnóstico",
  },
  {
    title: "Plan a medida",
    text: "Te proponemos el régimen, el servicio y el plan de trabajo que tu empresa realmente necesita.",
    deliverable: "Propuesta y plan de trabajo",
  },
  {
    title: "Acompañamiento continuo",
    text: "Gestionamos tu contabilidad mes a mes y te avisamos antes de cada vencimiento del cronograma SUNAT.",
    deliverable: "Reporte mensual y alertas de vencimiento",
  },
];

export const faqs = [
  {
    q: "¿Con qué regímenes tributarios trabajan?",
    a: "Con los cuatro regímenes vigentes en Perú: Nuevo RUS, Régimen Especial de Renta (RER), Régimen MYPE Tributario y Régimen General. Analizamos tu caso y te recomendamos el que te permite pagar lo justo, sin contingencias.",
  },
  {
    q: "¿Puedo cambiarme de régimen tributario?",
    a: "Sí, aunque cada cambio tiene plazos y condiciones propias que fija SUNAT, y algunos solo pueden hacerse al inicio del año. Lo evaluamos antes de que superes los límites de tu régimen actual para que el cambio no te genere multas.",
  },
  {
    q: "¿La atención es remota o necesito ir a una oficina?",
    a: "Trabajamos 100% online: coordinamos por videollamada, correo o WhatsApp, según lo que te acomode, y compartimos tus reportes de forma segura. Si necesitas una reunión presencial, la agendamos previa coordinación y el lugar de reunión siempre será en tu oficina.",
  },
  {
    q: "¿Qué pasa si SUNAT me notifica o me fiscaliza?",
    a: "Revisamos la notificación contigo, preparamos la documentación de sustento y te acompañamos en cada requerimiento hasta el cierre del procedimiento.",
  },
  {
    q: "¿Cómo se calculan los honorarios?",
    a: "Dependen del volumen de operaciones, el régimen y los servicios contratados. Los planes mensuales son una referencia; tras el diagnóstico inicial te damos una cotización clara y sin letra pequeña.",
  },
];

/** Opciones del formulario de contacto (servicios + planes) */
export const contactTopics = [
  ...services.map((s) => ({ value: `servicio:${s.id}`, label: s.title })),
  ...plans.map((p) => ({ value: `plan:${p.id}`, label: `Plan ${p.name} · ${p.regime.split(" · ")[0]}` })),
  { value: "otro", label: "Otro" },
];

/* ──────────────────────────────────────────────────────────────
   Tablero de cumplimiento del Hero: DATOS DE EJEMPLO.
   Se muestran rotulados como ilustrativos; no son fechas oficiales.
   ────────────────────────────────────────────────────────────── */
export const demoBoard = {
  company: "Empresa Ejemplo S.A.C.",
  /** Día de vencimiento ilustrativo según el último dígito del RUC (0–9). */
  dueDayByDigit: [14, 15, 16, 17, 18, 21, 22, 23, 24, 25],
  obligations: [
    { name: "IGV y Renta mensual", form: "PDT 621", status: "Declarado" },
    { name: "Planilla electrónica", form: "PLAME", status: "Declarado" },
    { name: "Registros de compras y ventas", form: "SIRE", status: "Al día" },
  ],
};
