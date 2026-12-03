import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { marqueeItems } from "@/content/services";
import { heroStats } from "@/content/stats";
import { messages, whatsappHref } from "@/lib/whatsapp";

const MARQUEE_REPETITIONS = 6;

const marqueeTrack = Array.from(
  { length: MARQUEE_REPETITIONS },
  () => marqueeItems,
).flat();

export function HeroSection() {
  return (
    <section
      id="inicio"
      data-hide-floating-cta
      className="relative overflow-hidden pt-11.5 sm:pt-21"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-30 left-1/2 h-125 w-225 -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,var(--color-accent-glow),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid"
      />

      <Container className="flex flex-col items-center pt-8.5 pb-20 text-center sm:pb-27.5">
        <div className="flex w-full max-w-230 flex-col items-center">
          <Eyebrow>Desarrollo Web & Meta Ads</Eyebrow>
          <h1 className="mb-6.5 text-hero leading-hero tracking-hero xs:text-hero-xs">
            Hacemos que tu negocio <span className="text-accent">destaque</span>{" "}
            en internet
          </h1>
          <p className="mx-auto mb-8 max-w-138 text-lead text-muted sm:mb-11">
            Creamos experiencias digitales pensadas para conectar con tus
            clientes y convertir cada visita en una oportunidad.
          </p>
          <div className="mb-10 flex w-full flex-col gap-3 sm:mb-12.5 sm:w-auto sm:flex-row sm:gap-4.5">
            <ButtonLink
              href={whatsappHref(messages.quote)}
              isExternal
              size="lg"
            >
              Solicitar presupuesto
            </ButtonLink>
            <ButtonLink href="#proyectos" variant="secondary" size="lg">
              Ver proyectos
            </ButtonLink>
          </div>

          <ul className="flex w-full flex-col overflow-hidden rounded-md border border-line-strong bg-bg-elevated sm:w-auto sm:flex-row">
            {heroStats.map(({ value, label }) => (
              <li
                key={value}
                className="flex flex-col items-center gap-1.75 border-b border-line px-8.5 py-5.75 text-center last:border-b-0 sm:items-start sm:border-r sm:border-b-0 sm:text-left sm:last:border-r-0"
              >
                <span className="text-stat font-bold text-accent">{value}</span>
                <span className="text-stat-label text-faint sm:whitespace-nowrap">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div
        aria-hidden="true"
        className="relative overflow-hidden border-t border-line bg-bg-dark py-5"
      >
        <div className="flex w-max [--marquee-duration:73s] motion-safe:animate-marquee md:[--marquee-duration:93s]">
          {marqueeTrack.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex items-center px-4.5 text-marquee font-semibold whitespace-nowrap text-faint after:ml-7 after:text-accent after:content-['•'] md:px-7 md:text-marquee-md"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
