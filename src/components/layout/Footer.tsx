import { Container } from "@/components/ui/Container";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer
      data-hide-floating-cta
      className="border-t border-line bg-bg-dark pt-5.5 pb-[calc(--spacing(8)+env(safe-area-inset-bottom))]"
    >
      <Container className="flex flex-col items-center gap-0.5 text-center">
        <Logo imageClassName="h-5.5" />
        <p className="text-small text-faint">
          © <CurrentYear publishedYear={new Date().getFullYear()} /> {site.name}
          . Todos los derechos reservados.
        </p>
      </Container>
    </footer>
  );
}
