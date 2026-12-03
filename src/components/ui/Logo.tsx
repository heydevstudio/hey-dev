import Image from "next/image";

import logo from "@/assets/brand/logo.svg";
import { homeHref, site } from "@/content/site";

type Props = {
  imageClassName: string;
  preload?: boolean;
  onClick?: () => void;
};

export function Logo({ imageClassName, preload = false, onClick }: Props) {
  return (
    <a href={homeHref} onClick={onClick} className="flex min-h-11 items-center">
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
