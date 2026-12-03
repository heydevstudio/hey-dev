import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { messages, whatsappHref } from "@/lib/whatsapp";

export function ClosingSection() {
  return (
    <section
      data-hide-floating-cta
      className="relative overflow-hidden border-t border-line bg-bg-alt py-25"
    >
      <Container>
        <div className="mx-auto max-w-200 text-center">
          <h2 data-reveal className="mb-4.25 text-closing tracking-title">
            ¿Listo para llevar tu negocio al siguiente nivel?
          </h2>
          <p
            data-reveal
            className="mx-auto mb-8 max-w-138 text-lead text-muted"
          >
            Contanos sobre tu proyecto y te ayudamos a definir la mejor solución
            web para tu negocio.
          </p>
          <div data-reveal>
            <ButtonLink
              href={whatsappHref(messages.start)}
              isExternal
              size="lg"
              className="w-full sm:w-auto"
            >
              Empezar mi proyecto
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
