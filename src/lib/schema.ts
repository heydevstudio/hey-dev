import logo from "@/assets/brand/logo.svg";
import { site } from "@/content/site";

type JsonLdObject = Record<string, unknown>;

export function getOrganizationSchema(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    logo: new URL(logo.src, site.url).toString(),
    email: site.contact.email,
    telephone: `+${site.contact.whatsapp.number}`,
    sameAs: Object.values(site.social).map(({ url }) => url),
  };
}

export function serializeJsonLd(schema: JsonLdObject): string {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}
