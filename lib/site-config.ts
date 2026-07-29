export const siteConfig = {
  name: "H Star Barber",
  tagline: "Estilo, Precisión y Confianza",
  description: "Barbería premium en Pinto. Estilo, precisión y confianza.",
  whatsappPhone: "34643834763",
  whatsappMessage: "Hola, quiero reservar una cita en H Star Barber.",
  address: "Paseo de Dolores Soria, 4, Local 2, 28320 Pinto, Madrid",
  // Horario provisional facilitado por el cliente (2026-07-29), pendiente de confirmación definitiva.
  hours: [
    { days: "Lunes – Sábado", time: "09:30 – 14:00 y 16:00 – 21:00" },
    { days: "Domingo", time: "09:30 – 20:00" },
  ],
  social: {
    instagram: "https://instagram.com/h_starbarber",
  },
};

export function getWhatsAppUrl(message?: string) {
  const text = encodeURIComponent(message ?? siteConfig.whatsappMessage);
  return `https://wa.me/${siteConfig.whatsappPhone}?text=${text}`;
}

export type Service = {
  name: string;
  description: string;
  price?: string;
  duration?: string;
};

// Servicios confirmados públicamente. Precios y duraciones pendientes de
// confirmación: no se muestran cifras inventadas (ver Services.tsx).
export const services: Service[] = [
  {
    name: "Corte de Barba",
    description:
      "Perfilado y arreglo de barba con acabado profesional a tijera y navaja.",
  },
  {
    name: "Afeitado de Cabeza",
    description:
      "Rasurado completo de cabeza con acabado limpio y cuidado de la piel.",
  },
  {
    name: "Afeitado con Toalla Caliente",
    description:
      "Ritual de afeitado clásico con toallas calientes para una piel suave y sin irritaciones.",
  },
];

export type GalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/hstar/fade.jpeg",
    alt: "Diseño de fade a detalle en H Star Barber",
    width: 1170,
    height: 1971,
  },
  {
    src: "/images/hstar/fade2.jpeg",
    alt: "Fade clásico con acabado limpio",
    width: 1169,
    height: 2027,
  },
  {
    src: "/images/hstar/fade3.jpeg",
    alt: "Perfilado y fade en H Star Barber",
    width: 1170,
    height: 2264,
  },
  {
    src: "/images/hstar/corte.webp",
    alt: "Detalle de corte y ambiente del interior de H Star Barber",
    width: 574,
    height: 1020,
  },
];

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number;
};

// Reseñas reales de clientes de H Star Barber (resumidas a partir de
// opiniones publicadas en Google), facilitadas por el cliente (2026-07-29).
export const testimonials: Testimonial[] = [
  {
    name: "Javi Sánchez",
    role: "Cliente habitual",
    quote:
      "La mejor barbería de Pinto. Atención muy profesional, trato cercano y cortes de gran calidad. Muy recomendable.",
    rating: 5,
  },
  {
    name: "Sara Lopez",
    role: "Madre de cliente",
    quote:
      "Llevé a mi hijo por primera vez y quedé muy satisfecha. Trato amable, profesional y un resultado excelente.",
    rating: 5,
  },
  {
    name: "Jose",
    role: "Cliente habitual",
    quote:
      "Grandes profesionales, trato excelente y cortes de mucha calidad. Se nota la experiencia y el cuidado en cada detalle.",
    rating: 5,
  },
  {
    name: "Leo Gutiérrez",
    role: "Cliente habitual",
    quote:
      "Cortan exactamente como lo pides, trabajan rápido y el ambiente del local es muy agradable.",
    rating: 5,
  },
  {
    name: "Mostapha Berrou",
    role: "Cliente habitual",
    quote:
      "Excelente experiencia desde el primer momento. Muy profesionales, cercanos y totalmente recomendables.",
    rating: 5,
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

// Preguntas generales y adaptables. Las respuestas evitan afirmar políticas
// concretas (pagos, cancelación, parking) hasta tener confirmación real.
export const faqItems: FaqItem[] = [
  {
    question: "¿Es necesario pedir cita previa?",
    answer:
      "Recomendamos contactar por WhatsApp o teléfono para reservar tu cita con antelación.",
  },
  {
    question: "¿Qué servicios ofrecéis?",
    answer:
      "Actualmente ofrecemos corte de barba, afeitado de cabeza y afeitado con toalla caliente.",
  },
  {
    question: "¿Puedo cancelar o cambiar mi cita?",
    answer:
      "Si necesitas cambiar o cancelar tu cita, contáctanos con antelación por WhatsApp o teléfono.",
  },
  {
    question: "¿Atendéis sin cita (walk-ins)?",
    answer:
      "Consulta disponibilidad para atención sin cita escribiendo por WhatsApp o llamando por teléfono.",
  },
  {
    question: "¿Dónde estáis ubicados?",
    answer:
      "Nos encontramos en Paseo de Dolores Soria, 4, Local 2, 28320 Pinto (Madrid).",
  },
];
