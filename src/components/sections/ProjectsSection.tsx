import Image from "next/image";

import { LuExternalLink } from "react-icons/lu";

import { Container } from "@/components/ui/Container";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/content/projects";

export function ProjectsSection() {
  return (
    <Section id="proyectos">
      <Container>
        <SectionHeading
          eyebrow="Proyectos"
          title="Algunos de los trabajos que ya realizamos"
        />
        <div className="grid grid-cols-1 gap-6.5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map(({ name, url, image }) => (
            <article key={name} data-reveal>
              <ExternalLink href={url} className="group block rounded-md">
                <div className="relative overflow-hidden rounded-md border border-line-strong bg-bg-elevated">
                  <div
                    aria-hidden="true"
                    className="flex gap-1.5 border-b border-line bg-bg-elevated-2 px-3.5 py-2.5"
                  >
                    <span className="size-2 rounded-full bg-line-strong" />
                    <span className="size-2 rounded-full bg-line-strong" />
                    <span className="size-2 rounded-full bg-line-strong" />
                  </div>
                  <div data-reveal-media className="relative aspect-16/10">
                    <Image
                      src={image}
                      alt=""
                      fill
                      placeholder="blur"
                      sizes="(min-width: 64.0625rem) 24rem, (min-width: 47.5625rem) 50vw, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center gap-2 bg-bg-dark/75 font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <span>Ver proyecto</span>
                    <LuExternalLink className="size-4" />
                  </div>
                </div>
                <p className="mt-3.5 text-ui text-muted">{name}</p>
              </ExternalLink>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
