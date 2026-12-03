import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { highlights } from "@/content/highlights";

export function WhyChooseUsSection() {
  return (
    <Section id="diferenciales">
      <Container>
        <SectionHeading
          eyebrow="Por qué elegirnos"
          title="Un desarrollo pensado para durar, no solo para lanzarse"
        />
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map(({ icon: Icon, title, description }) => (
            <article key={title} className="relative bg-bg-elevated px-7 py-8">
              <div data-reveal>
                <Icon
                  aria-hidden="true"
                  className="mt-2 mb-6.5 size-6.5 text-accent"
                />
                <h3 className="mb-2 text-item">{title}</h3>
                <p className="text-body text-muted md:text-body-md">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
