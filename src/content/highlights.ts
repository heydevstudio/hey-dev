import type { IconType } from "react-icons";
import {
  LuGauge,
  LuHeadset,
  LuLayers,
  LuRuler,
  LuSearch,
  LuSmartphone,
} from "react-icons/lu";

type Highlight = {
  icon: IconType;
  title: string;
  description: string;
};

export const highlights: Highlight[] = [
  {
    icon: LuRuler,
    title: "Diseño a medida",
    description:
      "Cada proyecto se piensa desde cero según tu negocio, no partimos de una plantilla genérica.",
  },
  {
    icon: LuGauge,
    title: "Rendimiento y velocidad",
    description:
      "Desarrollos livianos y optimizados, pensados para cargar rápido en cualquier dispositivo.",
  },
  {
    icon: LuSearch,
    title: "SEO desde la base",
    description:
      "Estructura semántica, metadatos y buenas prácticas para que tu web sea encontrada.",
  },
  {
    icon: LuSmartphone,
    title: "Experiencia responsive",
    description:
      "Cada interfaz se prueba y ajusta en celulares, tablets y computadoras antes de publicarse.",
  },
  {
    icon: LuLayers,
    title: "Soluciones escalables",
    description:
      "Construimos con una base técnica que permite sumar funcionalidades a futuro.",
  },
  {
    icon: LuHeadset,
    title: "Atención personalizada",
    description:
      "Acompañamos el proyecto de punta a punta, con comunicación directa.",
  },
];
