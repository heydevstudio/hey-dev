"use client";

import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type MouseEvent,
} from "react";

import { Container } from "@/components/ui/Container";
import { CloseIcon, MenuIcon } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import { nav } from "@/content/site";

const DESKTOP_QUERY = "(min-width: 53.8125rem)";
const MENU_ID = "mobile-menu";

const toggleClasses =
  "-mr-3.25 flex size-11 items-center justify-center rounded-sm md:hidden";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  function openMenu() {
    dialogRef.current?.showModal();
    firstLinkRef.current?.focus({ preventScroll: true });
    setIsOpen(true);
  }

  function closeMenu() {
    dialogRef.current?.close();
  }

  function handleDialogClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) closeMenu();
  }

  const handleDesktopChange = useEffectEvent((event: MediaQueryListEvent) => {
    if (event.matches) closeMenu();
  });

  useEffect(() => {
    if (!isOpen) return;
    const mediaQuery = window.matchMedia(DESKTOP_QUERY);
    mediaQuery.addEventListener("change", handleDesktopChange);
    return () => mediaQuery.removeEventListener("change", handleDesktopChange);
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={MENU_ID}
        aria-label="Abrir menú"
        onClick={openMenu}
        className={toggleClasses}
      >
        <MenuIcon />
      </button>

      <dialog
        ref={dialogRef}
        id={MENU_ID}
        aria-label="Menú"
        onClose={() => setIsOpen(false)}
        onClick={handleDialogClick}
        className="group m-0 size-full max-h-none max-w-none bg-transparent text-foreground transition-[display,overlay] transition-discrete backdrop:bg-black/60 backdrop:opacity-0 backdrop:transition-[opacity,display,overlay] backdrop:transition-discrete open:backdrop:opacity-100 motion-reduce:transition-none motion-reduce:backdrop:transition-none md:hidden starting:open:backdrop:opacity-0"
      >
        <div className="h-18 border-b border-line bg-bg-dark">
          <Container className="flex h-full items-center justify-between gap-6">
            <Logo imageClassName="h-6.5" onClick={closeMenu} />
            <button
              type="button"
              aria-label="Cerrar menú"
              onClick={closeMenu}
              className={toggleClasses}
            >
              <CloseIcon />
            </button>
          </Container>
        </div>
        <nav
          aria-label="Navegación principal"
          className="bg-bg pt-4 pb-8 opacity-0 transition-opacity group-open:opacity-100 motion-reduce:transition-none starting:group-open:opacity-0"
        >
          <Container>
            <ul className="flex flex-col">
              {nav.map(({ href, label }, index) => (
                <li key={href}>
                  <a
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={href}
                    onClick={closeMenu}
                    className="flex min-h-12 items-center border-b border-line px-1 py-3.5 text-menu leading-tight text-muted transition-colors hover:text-foreground"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      </dialog>
    </>
  );
}
