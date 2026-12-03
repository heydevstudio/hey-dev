import { LuMegaphone } from "react-icons/lu";

import { ReelPlayer } from "@/components/sections/ReelPlayer";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function VideoSection() {
  return (
    <Section id="video">
      <Container className="grid grid-cols-1 items-center gap-8 md:gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-15">
        <div>
          <SectionHeading
            eyebrow="Video"
            title="Web y presencia digital, en un mismo proyecto"
            hasSpacing={false}
          />
          <p data-reveal className="mt-5 mb-7.5 max-w-115 text-muted">
            Cómo acompañamos a los negocios que ya facturan bien y quieren
            seguir creciendo: una web de alto rendimiento y una estrategia en
            redes sociales que trabajan en conjunto.
          </p>
        </div>
        <div data-reveal className="flex justify-center">
          <ReelPlayer />
        </div>
      </Container>

      <Container id="meta-ads" className="pt-17.5">
        <div
          data-reveal
          className="rounded-lg border border-line-strong bg-bg-elevated bg-[radial-gradient(ellipse_at_50%_0%,var(--color-accent-glow),transparent_60%)] px-5 py-9 text-center xs:px-7 xs:py-11 lg:px-10 lg:py-14"
        >
          <LuMegaphone
            aria-hidden="true"
            className="mx-auto mt-2.5 mb-7.5 size-8.5 text-accent"
          />
          <p className="mb-5.5 flex flex-wrap items-baseline justify-center gap-x-[0.3em] gap-y-1 text-subtitle leading-tight font-semibold">
            <span className="whitespace-nowrap">
              Tu web <span className="font-normal text-faint">+</span>{" "}
              <span className="text-accent">Meta Ads</span>
            </span>
            <span className="whitespace-nowrap">
              <span className="font-normal text-faint">=</span> Más alcance
            </span>
          </p>
          <p className="mx-auto max-w-150 text-item text-muted">
            El desarrollo es el punto de partida. Como complemento, podemos
            acompañarlo con campañas en Instagram y Facebook para que lleguen
            más personas.
          </p>
        </div>
      </Container>
    </Section>
  );
}
