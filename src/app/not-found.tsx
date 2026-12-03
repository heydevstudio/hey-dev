import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { homeHref } from "@/content/site";
import { messages, whatsappHref } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Página no encontrada",
  alternates: { canonical: null },
};

export default function SiteNotFound() {
  return (
    <main id="main" className="relative overflow-hidden py-20 md:py-29">
      <Container className="flex flex-col items-center text-center">
        <Eyebrow className="motion-safe:animate-hero-in motion-safe:[animation-delay:150ms]">
          Error 404
        </Eyebrow>
        <h1 className="mb-6.5 text-title tracking-title motion-safe:animate-hero-in motion-safe:[animation-delay:250ms]">
          No encontramos esta página
        </h1>
        <p className="mb-11 max-w-138 text-lead text-muted motion-safe:animate-hero-in motion-safe:[animation-delay:350ms]">
          Puede que el enlace esté mal escrito o que la página ya no exista.
        </p>
        <div className="flex w-full flex-col gap-3 motion-safe:animate-hero-in motion-safe:[animation-delay:450ms] sm:w-auto sm:flex-row sm:gap-4.5">
          <ButtonLink href={homeHref} size="lg">
            Volver al inicio
          </ButtonLink>
          <ButtonLink
            href={whatsappHref(messages.contact)}
            isExternal
            variant="secondary"
            size="lg"
          >
            Escribinos por WhatsApp
          </ButtonLink>
        </div>
      </Container>
    </main>
  );
}
