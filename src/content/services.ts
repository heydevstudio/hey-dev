import type { IconType } from "react-icons";
import { BsCart2 } from "react-icons/bs";
import { FiLayout } from "react-icons/fi";
import { GoGoal } from "react-icons/go";
import { LiaPuzzlePieceSolid } from "react-icons/lia";
import { LuSettings } from "react-icons/lu";

type Service = {
  icon: IconType;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    icon: GoGoal,
    title: "Landing pages",
    description:
      "Páginas enfocadas en conversión: captar leads, promover un producto o servicio y maximizar resultados.",
  },
  {
    icon: FiLayout,
    title: "Sitios web",
    description:
      "Sitios institucionales con identidad propia, navegación clara y contenido pensado para tu negocio.",
  },
  {
    icon: BsCart2,
    title: "Tiendas online",
    description:
      "Tiendas con pasarelas de pago y gestión de inventario, listas para vender.",
  },
  {
    icon: LiaPuzzlePieceSolid,
    title: "Apps web personalizadas",
    description:
      "Herramientas que automatizan procesos y mejoran la eficiencia operativa.",
  },
  {
    icon: LuSettings,
    title: "Mantenimiento y soporte",
    description:
      "Seguimiento continuo, hosting, dominio y soporte para que tu web funcione siempre.",
  },
];

export const marqueeItems = [...services.map(({ title }) => title), "Meta Ads"];
