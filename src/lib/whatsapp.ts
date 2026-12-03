import { site } from "@/content/site";

export const messages = {
  quote: "Hola, quiero solicitar un presupuesto para mi proyecto web",
  reel: "Hola, vi el reel de Hey Dev y quiero consultar por mi proyecto",
  start: "Hola, quiero empezar mi proyecto con Hey Dev",
  contact: "Hola, quiero consultar por mi proyecto web",
};

type ContactFormData = {
  name: string;
  email: string;
  message: string;
};

export function contactFormMessage({
  name,
  email,
  message,
}: ContactFormData): string {
  return `Hola, soy ${name} (${email}).\n\n${message}`;
}

export function whatsappHref(message: string): string {
  return `https://wa.me/${site.contact.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
