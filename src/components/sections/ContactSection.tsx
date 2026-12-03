import { BsFacebook, BsInstagram, BsLinkedin, BsYoutube } from "react-icons/bs";

import { ContactForm } from "@/components/sections/ContactForm";
import { Container } from "@/components/ui/Container";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";
import { messages, whatsappHref } from "@/lib/whatsapp";

const [emailUser, emailDomain] = site.contact.email.split("@");

const socialLinks = [
  { label: "Instagram", url: site.social.instagram.url, icon: BsInstagram },
  { label: "Facebook", url: site.social.facebook.url, icon: BsFacebook },
  { label: "LinkedIn", url: site.social.linkedin.url, icon: BsLinkedin },
  { label: "YouTube", url: site.social.youtube.url, icon: BsYoutube },
];

const detailLinkClasses = "group flex min-h-11 items-center self-start";
const detailLabelClasses =
  "text-label font-medium text-muted transition-colors group-hover:text-accent";
const detailValueClasses =
  "text-body text-foreground transition-colors group-hover:text-accent";

export function ContactSection() {
  return (
    <Section id="contacto" data-hide-floating-cta>
      <Container className="grid grid-cols-1 gap-8 md:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-x-16 lg:gap-y-0">
        <div className="lg:col-start-1">
          <SectionHeading
            eyebrow="Contacto"
            title="Hablemos de tu proyecto"
            hasSpacing={false}
          />
          <p data-reveal className="mt-5 mb-7.5 max-w-100 text-muted">
            Completá el formulario y envianos tu consulta por WhatsApp.
          </p>
        </div>

        <ContactForm />

        <div data-reveal className="lg:col-start-1">
          <div className="flex flex-col border-t border-line pt-3.5">
            <ExternalLink
              href={whatsappHref(messages.contact)}
              className={detailLinkClasses}
            >
              <span className="flex items-baseline gap-1.5">
                <span className={detailLabelClasses}>Celular:</span>
                <span className={`${detailValueClasses} whitespace-nowrap`}>
                  {site.contact.whatsapp.display}
                </span>
              </span>
            </ExternalLink>
            <a
              href={`mailto:${site.contact.email}`}
              className={detailLinkClasses}
            >
              <span className="flex items-baseline gap-1.5">
                <span className={detailLabelClasses}>Email:</span>
                <span className={detailValueClasses}>
                  {emailUser}@<wbr />
                  {emailDomain}
                </span>
              </span>
            </a>
          </div>

          <div className="mt-4.5 flex flex-wrap items-center gap-x-3.5 gap-y-2">
            <p className="text-label text-faint">Seguinos en redes</p>
            <div className="flex gap-2.5">
              {socialLinks.map(({ label, url, icon: Icon }) => (
                <ExternalLink
                  key={label}
                  href={url}
                  className="flex size-11 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon aria-hidden="true" className="size-4" />
                  <span className="sr-only">{label}</span>
                </ExternalLink>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
