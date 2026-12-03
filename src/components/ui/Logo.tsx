import Image from "next/image";

import logo from "@/assets/brand/logo.svg";
import { homeHref, site } from "@/content/site";

type Props = {
  imageClassName: string;
  preload?: boolean;
};

export function Logo({ imageClassName, preload = false }: Props) {
  return (
    <a href={homeHref} className="flex min-h-11 items-center">
      <Image
        src={logo}
        alt={`${site.name}, ir al inicio`}
        preload={preload}
        style={{ aspectRatio: `${logo.width} / ${logo.height}` }}
        className={`w-auto ${imageClassName}`}
      />
    </a>
  );
}
