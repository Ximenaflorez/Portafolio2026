import type { MetaDescriptor } from "react-router";
import type { AlternateLink } from "./i18n";

type Env = { SITE_URL?: string; BASE_PATH?: string };

// Vite expone import.meta.env en la app; el script de sitemap corre en Node y usa process.env.
const env: Env = (import.meta as { env?: Env }).env ?? process.env;

const siteUrl = (env.SITE_URL ?? "http://localhost:5173").replace(/\/$/, "");
const basePath = (env.BASE_PATH ?? "/").replace(/\/$/, "");

export function canonicalUrl(path: string): string {
  const normalized = path === "/" ? "/" : `/${path.replace(/^\/|\/$/g, "")}/`;
  return `${siteUrl}${basePath}${normalized}`;
}

/** Imagen 1200×630 para la vista previa al compartir el sitio. */
export function shareImageUrl(): string {
  return `${siteUrl}${basePath}/og.png`;
}

export function pageMeta({
  title,
  description,
  path,
  alternates = [],
}: {
  title: string;
  description: string;
  path: string;
  /** Versiones de la página en cada idioma, para `<link rel="alternate" hreflang>`. */
  alternates?: AlternateLink[];
}): MetaDescriptor[] {
  const url = canonicalUrl(path);
  const image = shareImageUrl();
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:type", content: "website" },
    { property: "og:image", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: "Ximena Alvarez, Product designer" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
    { tagName: "link", rel: "canonical", href: url },
    ...alternates.map(({ hreflang, path: alternatePath }) => ({
      tagName: "link" as const,
      rel: "alternate",
      hrefLang: hreflang,
      href: canonicalUrl(alternatePath),
    })),
  ];
}
