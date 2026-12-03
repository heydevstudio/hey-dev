import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/content/process";

export function ProcessSection() {
  return (
    <Section id="proceso">
      <Container>
        <SectionHeading
          eyebrow="Cómo trabajamos"
          title="Un proceso ordenado, de principio a fin"
        />
        <ol className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-0 md:gap-y-10 lg:grid-cols-4 lg:gap-0">
          {processSteps.map(({ title, description }, index) => (
            <li
              key={title}
              data-reveal
              className="border-t border-line pt-7 pr-6 first:border-t-0 first:pt-0 last:pr-0 md:border-t-0 md:border-l md:pt-0 md:pl-6 md:first:border-l-0 md:first:pl-0 md:nth-3:border-l-0 md:nth-3:pl-0 lg:nth-3:border-l lg:nth-3:pl-6"
            >
              <span
                aria-hidden="true"
                className="mb-4.5 block text-step leading-none font-bold text-transparent [-webkit-text-stroke:1.5px_var(--color-accent)]"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mb-2.5 text-item">{title}</h3>
              <p className="text-body text-muted md:text-body-md">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
