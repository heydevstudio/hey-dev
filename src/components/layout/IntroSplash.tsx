import type { CSSProperties } from "react";
import Image from "next/image";

import logo from "@/assets/brand/logo.svg";

const COLUMN_COUNT = 8;

const introScript = `(function(){var root=document.documentElement;if(location.pathname!=="/"){root.dataset.introSkip="";return}if(!matchMedia("(prefers-reduced-motion: no-preference)").matches)return;root.dataset.introLock="";addEventListener("animationstart",function unlock(event){if(event.animationName!=="intro-column")return;delete root.dataset.introLock;removeEventListener("animationstart",unlock)})})()`;

const playScript = `(function(){var root=document.documentElement;if(!("introLock" in root.dataset))return;var started=false;function play(){if(started)return;started=true;requestAnimationFrame(function(){requestAnimationFrame(function(){root.dataset.introPlay=""})})}var logo=document.querySelector("[data-intro-splash] img");if(logo&&logo.decode)logo.decode().then(play,play);else play();addEventListener("load",play)})()`;

const columns = Array.from({ length: COLUMN_COUNT }, (_, index) => index);

function columnVisibility(index: number) {
  if (index >= 6) return "hidden lg:block";
  if (index >= 4) return "hidden sm:block";
  return "";
}

export function IntroSplash() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: introScript }} />
      <div
        aria-hidden="true"
        data-intro-splash
        className="pointer-events-none fixed inset-0 z-400 in-data-intro-skip:hidden motion-reduce:hidden"
      >
        <div className="pointer-events-auto flex size-full animate-intro-hide">
          {columns.map((index) => (
            <span
              key={index}
              style={{ "--column-index": index } as CSSProperties}
              className={`flex-1 animate-intro-column bg-bg-dark ${columnVisibility(index)}`}
            />
          ))}
        </div>
        <div className="absolute inset-0 grid animate-intro-logo-out place-items-center">
          <div className="relative px-2 py-1 after:absolute after:inset-0 after:animate-intro-wipe after:bg-accent">
            <Image
              src={logo}
              alt=""
              loading="eager"
              className="h-10 w-auto animate-intro-logo xs:h-14 lg:h-20"
            />
          </div>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: playScript }} />
    </>
  );
}
