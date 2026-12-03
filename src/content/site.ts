export const site = {
  name: "Hey Dev",
  url: "https://heydev.com.ar",
  title: "Hey Dev | Desarrollo Web & Meta Ads",
  description:
    "Hey Dev es una agencia de desarrollo web a medida: landing pages, sitios web, tiendas online y apps web personalizadas, con Meta Ads como complemento para potenciar resultados.",
  contact: {
    whatsapp: { display: "+54 9 341 365-6826", number: "5493413656826" },
    email: "contacto@heydev.com.ar",
  },
  social: {
    instagram: {
      url: "https://www.instagram.com/heydev.studio/",
      handle: "heydev.studio",
    },
    facebook: {
      url: "https://www.facebook.com/profile.php?id=61583560937031",
    },
    linkedin: {
      url: "https://www.linkedin.com/company/hey-dev-studio",
    },
    youtube: {
      url: "https://www.youtube.com/@heydev.studio",
      handle: "@heydev.studio",
    },
  },
} as const;

export const homeHref = "/#inicio";

export const nav = [
  { href: "/#servicios", label: "Servicios" },
  { href: "/#proyectos", label: "Proyectos" },
  { href: "/#proceso", label: "Cómo trabajamos" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contacto", label: "Contacto" },
];
