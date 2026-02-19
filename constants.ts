import React from 'react';
import { SectionContent, HelloBarContent, Testimonial, Service, Bonus, TeamMember, FAQItem, ContactInfo, Achievement, ComparisonRow, ComparisonTableContent } from './types';
import {
  SparklesIcon, HandThumbUpIcon, ShieldCheckIcon, QuestionMarkCircleIcon, ChatBubbleOvalLeftEllipsisIcon, PhoneIcon, EnvelopeIcon, ClockIcon, MapPinIcon, CheckCircleIcon, ChevronRightIcon, ChevronDownIcon
} from '@heroicons/react/24/outline';

// --- Hello Bar Content ---
export const HELLO_BAR_CONTENT: HelloBarContent = {
  message: '¡Oferta especial por tiempo limitado! ¡Contáctanos ahora!',
  whatsappText: '+569 555 55 555',
  whatsappLink: '',
  emailText: 'miempresa@mail.com',
  emailLink: '',
};

// --- Hero Section Content ---
export const HERO_SECTION_CONTENT: SectionContent = {
  preTitle: 'Bienvenido a nuestra empresa',
  title: 'Soluciones innovadoras para tu futuro digital',
  postTitle: 'Transformamos tus ideas en realidad con tecnología de vanguardia y diseño excepcional.',
  ctaText: 'Descubre Nuestros Servicios',
  ctaLink: '',
};

// --- Contact Form Section Content ---
export const CONTACT_FORM_SECTION_CONTENT: SectionContent = {
  // Ajustado para coincidir con la imagen de la columna derecha
  title: 'Contáctanos', // Coincide con H4 en la imagen
  postTitle: 'Estamos disponibles', // Coincide con H5 en la imagen
  // preTitle y description eliminados ya que no aparecen en la imagen
};

// Nuevo texto para el separador del formulario, según la imagen
export const CONTACT_FORM_PROMPT_TEXT = 'Déjanos tus datos y te contactaremos'; // Coincide con H5 en la imagen

// Contenido para la nueva columna izquierda (beneficios)
export const CONTACT_BENEFITS_COLUMN_TITLE = 'Titular sección beneficios'; // Coincide con H3 en la imagen
export const CONTACT_BENEFITS_COLUMN_SUBTITLE = 'Beneficio de contactarnos:'; // Coincide con P en la imagen
export const CONTACT_BENEFITS_LIST_DATA: string[] = [
  'Beneficio 1',
  'Beneficio 2',
  'Beneficio 3',
  'Beneficio n',
];

// Estos datos se eliminan o vacían ya que la columna de beneficios anterior no está en el diseño de la imagen actual.
export const CONTACT_BENEFITS_HEADLINE = '';
export const CONTACT_BENEFITS_DATA: string[] = [];

// --- Testimonials Section Content ---
export const TESTIMONIALS_SECTION_CONTENT: SectionContent = {
  preTitle: 'Lo que dicen nuestros clientes',
  title: 'Historias de éxito',
  postTitle: 'La satisfacción de nuestros clientes es nuestro mayor orgullo y la prueba de nuestro compromiso.',
};

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    name: 'Ana García',
    title: 'CEO, InnovaTech Solutions',
    quote: 'El equipo superó nuestras expectativas. Su profesionalismo y atención al detalle fueron excepcionales. ¡Recomendados 100%!',
    image: '/user-avatar.png',
  },
  {
    name: 'Carlos Rodríguez',
    title: 'Director de Marketing, Global Brands',
    quote: 'Nuestra plataforma digital tuvo un antes y un después. El impacto en nuestras ventas fue inmediato y significativo. ¡Excelente trabajo!',
    image: '/user-avatar.png',
  },
  {
    name: 'María Fernanda',
    title: 'Emprendedora, Creative Hub',
    quote: 'Desde la primera consulta, me sentí en buenas manos. El resultado final fue justo lo que necesitaba para lanzar mi negocio. Gracias por todo.',
    image: '/user-avatar.png',
  },
  {
    name: 'Javier Pérez',
    title: 'CTO, Data Systems',
    quote: 'La integración de su solución en nuestra infraestructura fue fluida y eficiente. El soporte técnico es de primera. Muy satisfecho.',
    image: '/user-avatar.png',
  },
];

// --- Services Section Content ---
export const SERVICES_SECTION_CONTENT: SectionContent = {
  preTitle: 'Expertos a tu servicio',
  title: 'Servicios que ofrecemos',
  postTitle: 'Explora nuestra gama completa de servicios diseñados para impulsar tu éxito.',
};

export const SERVICES_DATA: Service[] = [
  {
    id: '1',
    image: '',
    title: 'Desarrollo Web Personalizado',
    description: 'Creamos sitios web y aplicaciones a medida, optimizados para rendimiento y experiencia de usuario.',
    buttonText: 'Más Información',
    buttonLink: '',
  },
  {
    id: '2',
    image: '',
    title: 'Consultoría Digital Estratégica',
    description: 'Te asesoramos en la implementación de las mejores estrategias digitales para tu negocio.',
    buttonText: 'Más Información',
    buttonLink: '',
  },
  {
    id: '3',
    image: '',
    title: 'Diseño UX/UI Avanzado',
    description: 'Diseñamos interfaces intuitivas y atractivas que enamoran a tus usuarios.',
    buttonText: 'Más Información',
    buttonLink: '',
  },
  {
    id: '4',
    image: '',
    title: 'Marketing Digital Integral',
    description: 'Potenciamos tu marca con SEO, SEM, redes sociales y campañas publicitarias efectivas.',
    buttonText: 'Más Información',
    buttonLink: '',
  },
];

// --- Achievements Section Content ---
export const ACHIEVEMENTS_SECTION_CONTENT: SectionContent = {
  preTitle: 'Nuestros resultados',
  title: 'Logros que nos enorgullecen',
  postTitle: 'Números que reflejan nuestro compromiso y la confianza de nuestros clientes.',
};

export const ACHIEVEMENTS_DATA: Achievement[] = [
  {
    prefix: '+',
    value: 250,
    suffix: 'proyectos',
    description: 'Proyectos completados exitosamente en todo el mundo.',
  },
  {
    prefix: '+',
    value: 98,
    suffix: '%',
    description: 'Satisfacción garantizada en cada entrega realizada.',
  },
  {
    prefix: '+',
    value: 10,
    suffix: ' años',
    description: 'De trayectoria ininterrumpida liderando el mercado digital global.',
  },
];

// --- Bonuses/Guarantees Section Content ---
export const BONUSES_SECTION_CONTENT: SectionContent = {
  preTitle: 'Valor adicional',
  title: 'Por qué elegirnos',
  postTitle: 'Nuestros compromisos y beneficios exclusivos que te dan la tranquilidad que necesitas.',
};

export const BONUSES_DATA: Bonus[] = [
  {
    title: 'Soporte 24/7',
    description: 'Estamos disponibles para ti en cualquier momento para resolver tus dudas y problemas.',
    icon: React.createElement(ChatBubbleOvalLeftEllipsisIcon, { className: "h-8 w-8 text-primary" }),
  },
  {
    title: 'Garantía de Satisfacción',
    description: 'Tu felicidad es nuestra prioridad. Te garantizamos resultados que superarán tus expectativas.',
    icon: React.createElement(CheckCircleIcon, { className: "h-8 w-8 text-primary" }),
  },
  {
    title: 'Confidencialidad Total',
    description: 'Protegemos tu información y la de tu proyecto con los más altos estándares de seguridad.',
    icon: React.createElement(ShieldCheckIcon, { className: "h-8 w-8 text-primary" }),
  },
];

// --- Rest Phrase Section Content ---
export const REST_PHRASE_SECTION_CONTENT: SectionContent = {
  title: 'Innovación constante, resultados excepcionales',
  postTitle: 'Nuestro compromiso es tu crecimiento, siempre a la vanguardia de la tecnología.',
};

// --- Team Section Content ---
export const TEAM_SECTION_CONTENT: SectionContent = {
  preTitle: 'Conoce a nuestro equipo',
  title: 'Expertos apasionados',
  postTitle: 'Un grupo de profesionales dedicados a convertir tus desafíos en oportunidades.',
};

export const TEAM_DATA: TeamMember[] = [
  {
    name: 'Juan Pérez',
    role: 'Arquitecto de Soluciones',
    description: 'Certificado en AWS Solutions Architect.\nExperto en Kubernetes y Docker.\nMást en Ingeniería de Software.\n+100 proyectos desplegados.',
    image: '/user-avatar.png',
  },
  {
    name: 'Laura Méndez',
    role: 'Líder de Diseño UX/UI',
    description: 'Premio Nacional de Diseño 2024.\nEspecialista en Accesibilidad Web.\nCertificación Nielsen Norman Group.\nCreativa y orientada al detalle.',
    image: '/user-avatar.png',
  },
  {
    name: 'Roberto Castro',
    role: 'Especialista SEO/SEM',
    description: 'Google Ads Certified Professional.\nExperiencia en mercados internacionales.\nEstratega de contenidos B2B.\nAnalítico y orientado a ROI.',
    image: '/user-avatar.png',
  },
  {
    name: 'Sofía Ramos',
    role: 'Senior Frontend Dev',
    description: 'Contributora Core de React.\nSpeaker en conferencias tech.\nMentora de nuevas generaciones.\nApasionada por el código limpio.',
    image: '/user-avatar.png',
  },
];

// --- Comparison Table Section Content ---
export const COMPARISON_SECTION_CONTENT: SectionContent = {
  preTitle: '¿Por qué elegirnos?',
  title: 'Nosotros vs. la competencia',
  postTitle: 'Descubre la diferencia que nos hace la mejor opción para tu proyecto.',
};

export const COMPARISON_TABLE_DATA: ComparisonTableContent = {
  ourLabel: 'Nosotros',
  theirLabel: 'Otros',
  rows: [
    { feature: 'Soporte 24/7 personalizado', ours: true, theirs: false },
    { feature: 'Garantía de satisfacción', ours: true, theirs: false },
    { feature: 'Entrega en tiempo y forma', ours: true, theirs: false },
    { feature: 'Diseño 100% a medida', ours: true, theirs: false },
    { feature: 'Precios transparentes', ours: true, theirs: false },
    { feature: 'Revisiones ilimitadas', ours: true, theirs: false },
    { feature: 'Consultoría estratégica incluida', ours: true, theirs: false },
    { feature: 'Tecnología de vanguardia', ours: true, theirs: false },
  ],
};

// --- FAQ Section Content ---
export const FAQ_SECTION_CONTENT: SectionContent = {
  preTitle: 'Preguntas frecuentes',
  title: '¿Tienes dudas?',
  postTitle: 'Encuentra aquí las respuestas a las preguntas más comunes sobre nuestros servicios.',
};

export const FAQ_DATA: FAQItem[] = [
  {
    question: '¿Cómo puedo solicitar un presupuesto?',
    answer: 'Puedes solicitar un presupuesto a través de nuestro formulario de contacto en la sección de "Contáctanos Hoy Mismo" o enviándonos un correo electrónico directamente. Uno de nuestros asesores se pondrá en contacto contigo para entender tus necesidades y ofrecerte una propuesta personalizada.',
  },
  {
    question: '¿Qué tipo de proyectos de desarrollo web realizan?',
    answer: 'Realizamos una amplia variedad de proyectos, desde sitios web corporativos y e-commerce hasta aplicaciones web complejas y sistemas a medida. Nos adaptamos a las necesidades específicas de cada cliente.',
  },
  {
    question: '¿Ofrecen mantenimiento y soporte post-lanzamiento?',
    answer: 'Sí, ofrecemos planes de mantenimiento y soporte continuos para asegurar que tu plataforma funcione siempre de manera óptima y esté actualizada con las últimas tecnologías y medidas de seguridad.',
  },
  {
    question: '¿Cuál es el tiempo promedio para desarrollar un sitio web?',
    answer: 'El tiempo de desarrollo varía según la complejidad del proyecto y las funcionalidades requeridas. Después de una consulta inicial, te proporcionaremos un cronograma detallado y transparente para tu proyecto específico.',
  },
];

// --- Contact Info & Map Section Content ---
export const CONTACT_INFO_SECTION_CONTENT: SectionContent = {
  preTitle: 'Información de contacto',
  title: 'Estamos aquí para ayudarte',
  postTitle: 'Conéctate con nosotros a través de tu canal preferido.',
};

export const CONTACT_INFO_DATA: ContactInfo = {
  whatsapp: '+569 555 55 55',
  whatsappLink: '',
  email: 'contacto@mail.com',
  emailLink: '',
  phone: '+569 555 55 55',
  phoneLink: '',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.2081125218776!2d-122.4194158846812!3d37.77492947975841!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858085d7f1d44f%3A0x7c7f9c7f9c7f9c7f!2sGolden%20Gate%20Bridge!5e0!3m2!1sen!2sus!4v1678901234567!5m2!1sen!2sus',
  address: 'Av. Providencia 1234, Of. 601, Santiago, Chile',
  hours: ['Lunes - Viernes: 9:00 AM - 6:00 PM'],
  items: [
    { id: '1', label: 'Dirección', value: 'Av. Providencia 1234, Of. 601, Santiago, Chile', iconType: 'address' },
    { id: '2', label: 'Teléfono', value: '+569 555 55 55', iconType: 'phone' },
    { id: '3', label: 'Email', value: 'contacto@mail.com', iconType: 'email' },
    { id: '4', label: 'Horario', value: 'Lunes - Viernes: 9:00 AM - 6:00 PM', iconType: 'clock' },
  ]
};

// --- Final CTA Section Content ---
export const FINAL_CTA_SECTION_CONTENT: SectionContent = {
  preTitle: 'No esperes más',
  title: '¡Impulsa tu negocio hoy!',
  postTitle: 'Aprovecha nuestra experiencia para transformar tu presencia digital. Haz clic para empezar.',
  ctaText: 'Solicita una Consulta Gratuita',
  ctaLink: '',
  buttonColor: 'accent',
};