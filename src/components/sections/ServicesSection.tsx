import { LuArrowRight, LuMegaphone } from "react-icons/lu";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/content/services";

export function ServicesSection() {
  return (
    <Section id="servicios">
      <Container>
        <SectionHeading
          eyebrow="Servicios"
          title="Soluciones digitales para empezar, crecer y escalar"
        />
        <div className="mb-5 grid grid-cols-1 gap-5 xs:grid-cols-2 lg:grid-cols-12">
          {services.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              data-reveal
              className="flex flex-col rounded-md border border-line bg-bg-elevated px-6.5 py-7.5 lg:col-span-4 lg:nth-4:col-span-7 lg:nth-5:col-span-5"
            >
              <Icon
                aria-hidden="true"
                className="mt-2 mb-7 size-7 text-accent"
              />
              <h3 className="mb-2.5 text-item">{title}</h3>
              <p className="text-body text-muted md:text-body-md">
                {description}
              </p>
            </article>
          ))}
        </div>

        <div data-reveal>
          <a
            href="#meta-ads"
            className="group flex flex-col items-center gap-5 rounded-md border border-dashed border-accent/45 bg-accent/14 px-7 py-6 text-center transition-[border-color,translate] hover:border-accent motion-safe:hover:-translate-y-0.5 md:flex-row md:text-left"
          >
            <LuMegaphone
              aria-hidden="true"
              className="my-2 size-6.5 shrink-0 text-accent"
            />
            <div className="flex-1">
              <h3 className="mb-1 text-item">
                ¿Ya tenés tu web? Sumale Meta Ads
              </h3>
              <p className="text-body text-muted md:text-body-md">
                Como complemento al desarrollo, la potenciamos con campañas en
                Instagram y Facebook.
              </p>
            </div>
            <LuArrowRight
              aria-hidden="true"
              className="hidden size-4.5 shrink-0 text-accent transition-transform motion-safe:group-hover:translate-x-1 md:block"
            />
          </a>
        </div>
      </Container>
    </Section>
  );
}
