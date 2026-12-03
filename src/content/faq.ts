import { site } from "@/content/site";

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    question: "¿Qué tipo de proyectos desarrollan?",
    answer:
      "Landing pages, sitios web, tiendas online y apps web personalizadas, para negocios de distintos rubros.",
  },
  {
    question: "¿Trabajan con clientes de cualquier lugar?",
    answer:
      "Sí, trabajamos de forma remota con negocios de cualquier ciudad o país.",
  },
  {
    question: "¿Cuánto tiempo lleva completar un proyecto?",
    answer:
      "Depende de la complejidad. Un desarrollo estándar suele demorar entre 3 y 8 semanas.",
  },
  {
    question: "¿Las webs se adaptan a celulares y tablets?",
    answer:
      "Sí, todos nuestros desarrollos se adaptan a cualquier tamaño de pantalla.",
  },
  {
    question: "¿Incluyen hosting y dominio?",
    answer:
      "Sí, los ofrecemos como parte del servicio de mantenimiento y soporte.",
  },
  {
    question: "¿Cómo los contacto para arrancar un proyecto?",
    answer: `Completá el formulario de contacto y envianos tu consulta por WhatsApp. También podés escribirnos a ${site.contact.email} o por nuestras redes.`,
  },
];
