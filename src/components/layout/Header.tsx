import { MobileMenu } from "@/components/layout/MobileMenu";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { nav } from "@/content/site";

export function Header() {
  return (
    <header className="sticky top-0 z-100 h-18 border-b border-line before:absolute before:inset-0 before:-z-1 before:bg-bg-dark/82 before:backdrop-blur-md">
      <Container className="flex h-full items-center justify-between gap-6">
        <Logo imageClassName="h-6.5" preload />
        <nav aria-label="Navegación principal" className="hidden md:block">
          <ul className="flex gap-8.5">
            {nav.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="relative text-menu-md text-muted transition-colors after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform hover:text-foreground hover:after:scale-x-100 motion-reduce:after:transition-none"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <MobileMenu />
      </Container>
    </header>
  );
}
