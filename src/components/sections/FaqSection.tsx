import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqItems } from "@/content/faq";

export function FaqSection() {
  return (
    <Section id="faq">
      <Container size="narrow">
        <SectionHeading
          eyebrow="FAQ"
          title="Todo lo que necesitás saber antes de empezar"
        />
        <FaqAccordion items={faqItems} />
      </Container>
    </Section>
  );
}
