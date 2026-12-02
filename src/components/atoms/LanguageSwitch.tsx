import { Link } from "react-router";
import type { Language } from "~/lib/i18n";

const languages = {
  es: { code: "ES", name: "Español" },
  en: { code: "EN", name: "English" },
} as const;

const segment =
  "inline-flex min-h-target min-w-target items-center justify-center rounded-chip px-1 text-sm font-semibold";

// Interruptor de idioma. Los dos códigos se ven siempre, en el mismo orden. El de la página
// actual no es un enlace; el otro sí, y lleva a la página equivalente. Funciona sin JavaScript.
// El nombre accesible del enlace empieza por el código que se ve (WCAG 2.5.3).
export function LanguageSwitch({
  to,
  code,
  name,
  language,
}: {
  to: string;
  code: string;
  name: string;
  language: Language;
}) {
  const sides = (["es", "en"] as const).map((id) =>
    id === language ? { id, code, name } : { id, ...languages[id] },
  );

  return (
    <div className="lang-toggle inline-flex items-center rounded-chip">
      {sides.map((side) =>
        side.id === language ? (
          <Link
            key={side.id}
            to={to}
            hrefLang={language}
            lang={language}
            className={`${segment} text-text transition-colors duration-state hover:text-primary-hover active:text-primary-active`}
          >
            {side.code} <span className="sr-only">{side.name}</span>
          </Link>
        ) : (
          <span
            key={side.id}
            lang={side.id}
            aria-current="true"
            className={`${segment} bg-primary text-on-primary`}
          >
            {side.code} <span className="sr-only">{side.name}</span>
          </span>
        ),
      )}
    </div>
  );
}
