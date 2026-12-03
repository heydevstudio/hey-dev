import type { StaticImageData } from "next/image";

import ccServiciosIntegralesImage from "@/assets/images/proyecto-cc-servicios-integrales.jpg";
import contiBusImage from "@/assets/images/proyecto-conti-bus.jpg";
import descansoFrenteAlMarImage from "@/assets/images/proyecto-descanso-frente-al-mar.jpg";
import draGasconImage from "@/assets/images/proyecto-dra-gascon.jpg";
import mejoraContinuaShopImage from "@/assets/images/proyecto-mejora-continua-shop.jpg";
import unionMalargueImage from "@/assets/images/proyecto-union-malargue.jpg";

type Project = {
  name: string;
  url: string;
  image: StaticImageData;
};

export const projects: Project[] = [
  {
    name: "CC Servicios Integrales",
    url: "https://ccserviciosintegrales.com.ar",
    image: ccServiciosIntegralesImage,
  },
  {
    name: "Conti Bus",
    url: "https://contibus.com.ar",
    image: contiBusImage,
  },
  {
    name: "Dra. Gascón",
    url: "https://dragascon.com",
    image: draGasconImage,
  },
  {
    name: "Unión Malargüe",
    url: "https://unionmalargue.com.ar",
    image: unionMalargueImage,
  },
  {
    name: "Descanso Frente al Mar",
    url: "https://descansofrentealmar.com.ar",
    image: descansoFrenteAlMarImage,
  },
  {
    name: "Mejora Continua Shop",
    url: "https://mejoracontinuashop.com.ar",
    image: mejoraContinuaShopImage,
  },
];
