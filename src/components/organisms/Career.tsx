import { Plus, X } from "lucide-react";
import { useRef } from "react";
import type { Career as CareerData } from "~/content/schema";
import { useUi } from "~/lib/use-ui";
import { Heading } from "../atoms/Heading";
import { CareerEntry } from "../molecules/CareerEntry";

const groups = ["experience", "education", "certificates"] as const;

function ToggleIcon() {
  return (
    <span className="inline-flex min-h-target min-w-target shrink-0 items-center justify-center text-text">
      <Plus aria-hidden focusable="false" className="ui-icon group-open:hidden" />
      <X aria-hidden focusable="false" className="ui-icon hidden group-open:block" />
    </span>
  );
}

export function Career({ career }: { career?: CareerData }) {
  const { t } = useUi();
  const experienceOpened = useRef(false);
  const titles = {
    experience: t("career.experience"),
    education: t("career.education"),
    certificates: t("career.certificates"),
  };
  const visible = groups
    .map((id) => ({
      id,
      title: titles[id],
      items: career?.[id] ?? [],
    }))
    .filter((group) => group.items.length > 0);

  if (visible.length === 0) return null;

  return (
    <div className="mt-8 overflow-hidden rounded-card border border-border bg-surface">
      {visible.map((group) => {
        const titleId = `titulo-carrera-${group.id}`;
        return (
          <details
            key={group.id}
            className="group border-b border-border last:border-b-0"
            ref={
              group.id === "experience"
                ? (el) => {
                    if (el && !experienceOpened.current) {
                      el.open = true;
                      experienceOpened.current = true;
                    }
                  }
                : undefined
            }
          >
            <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-4 [&::-webkit-details-marker]:hidden sm:px-6">
              <Heading level={3} id={titleId} className="min-w-0 flex-1">
                {group.title}
              </Heading>
              <ToggleIcon />
            </summary>
            <ul aria-labelledby={titleId} className="px-4 pb-4 sm:px-6">
              {group.items.map((entry) => (
                <CareerEntry
                  key={`${group.id}-${entry.title}-${entry.from}`}
                  entry={entry}
                  kind={group.id}
                  presentLabel={t("career.present")}
                  currentLabel={t("career.current")}
                  toolsLabel={t("career.tools", { title: entry.title })}
                  skillsLabel={t("career.skills", { title: entry.title })}
                  skillsMoreLabel={(count) => t("career.skillsMore", { count })}
                  credentialLabel={t("career.credential", { title: entry.title })}
                />
              ))}
            </ul>
          </details>
        );
      })}
    </div>
  );
}
