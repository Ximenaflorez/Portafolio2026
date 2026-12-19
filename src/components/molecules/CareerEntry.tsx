import { useState } from "react";
import type { CareerCertificate, CareerEducation, CareerExperience } from "~/content/schema";
import type { Language } from "~/lib/i18n";
import { useUi } from "~/lib/use-ui";
import { TextLink } from "../atoms/TextLink";

const months = {
  es: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
} as const;

function formatDate(value: string | number | Date, language: Language): string {
  const text =
    value instanceof Date
      ? `${value.getUTCFullYear()}-${String(value.getUTCMonth() + 1).padStart(2, "0")}`
      : String(value);
  const [year, month] = text.split("-");
  if (!month) return year;
  return `${months[language][Number(month) - 1]} ${year}`;
}

type Entry = CareerExperience | CareerEducation | CareerCertificate;

type Props = {
  entry: Entry;
  kind: "experience" | "education" | "certificates";
  presentLabel: string;
  currentLabel: string;
  toolsLabel: string;
  skillsLabel: string;
  skillsMoreLabel: (count: number) => string;
  credentialLabel: string;
};

function Dates({
  from,
  to,
  presentLabel,
  language,
  className,
}: {
  from: string | number | Date;
  to?: string | number | Date;
  presentLabel: string;
  language: Language;
  className?: string;
}) {
  return (
    <p className={className}>
      <time dateTime={String(from)}>{formatDate(from, language)}</time>
      {" – "}
      {to ? <time dateTime={String(to)}>{formatDate(to, language)}</time> : presentLabel}
    </p>
  );
}

function Summary({ text }: { text: string }) {
  const lines = text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
  const blocks = [];
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    if (/^(Logros|Achievements):$/.test(line)) {
      const items = [];
      while (index + 1 < lines.length && lines[index + 1].startsWith("- ")) {
        index++;
        items.push(lines[index].slice(2));
      }
      blocks.push(
        <div key={line} className="rounded-card bg-surface-tonal px-4 py-3">
          <p className="font-bold">{line}</p>
          {items.length > 0 ? (
            <ul className="mt-1 list-disc space-y-1 pl-4 font-bold">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </div>,
      );
      continue;
    }
    if (line.startsWith("- ")) {
      const items = [];
      while (index < lines.length && lines[index].startsWith("- ")) {
        items.push(lines[index].slice(2));
        index++;
      }
      index--;
      blocks.push(
        <ul key={items.join("\n")} className="list-disc space-y-1 pl-4 font-bold">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>,
      );
      continue;
    }
    if (/^(Logros|Achievements):/.test(line)) {
      blocks.push(
        <div key={line} className="rounded-card bg-surface-tonal px-4 py-3">
          <p className="font-bold">{line}</p>
        </div>,
      );
      continue;
    }
    blocks.push(<p key={line}>{line}</p>);
  }
  return <div className="mt-2 space-y-2">{blocks}</div>;
}

const chip = "chip inline-flex items-center rounded-chip px-1 py-0.5 text-sm";
const visibleSkills = 5;

function Skills({
  skills,
  label,
  moreLabel,
}: {
  skills: string[];
  label: string;
  moreLabel: (count: number) => string;
}) {
  const [open, setOpen] = useState(false);
  const hidden = Math.max(skills.length - visibleSkills, 0);
  const shown = open || hidden === 0 ? skills : skills.slice(0, visibleSkills);

  return (
    <ul className="mt-2 flex flex-wrap items-center gap-1" aria-label={label}>
      {shown.map((skill) => (
        <li key={skill} className={chip}>
          {skill}
        </li>
      ))}
      {!open && hidden > 0 ? (
        <li>
          <button
            type="button"
            className={`${chip} inline-flex min-h-target min-w-target items-center justify-center`}
            aria-expanded="false"
            aria-label={moreLabel(hidden)}
            onClick={() => setOpen(true)}
          >
            +{hidden}
          </button>
        </li>
      ) : null}
    </ul>
  );
}

function Tools({ tools, label }: { tools: string[]; label: string }) {
  return (
    <ul className="mt-2 flex flex-wrap gap-1" aria-label={label}>
      {tools.map((tool) => (
        <li key={tool} className={chip}>
          {tool}
        </li>
      ))}
    </ul>
  );
}

export function CareerEntry({
  entry,
  kind,
  presentLabel,
  currentLabel,
  toolsLabel,
  skillsLabel,
  skillsMoreLabel,
  credentialLabel,
}: Props) {
  const { language } = useUi();
  const to = "to" in entry ? entry.to : undefined;
  const tools = "tools" in entry ? entry.tools : undefined;
  const skills = "skills" in entry ? entry.skills : undefined;
  const summary = "summary" in entry ? entry.summary : undefined;
  const credentialUrl = "credentialUrl" in entry ? entry.credentialUrl : undefined;
  const current = kind === "experience" && !to;

  if (kind !== "experience") {
    return (
      <li className="border-t border-border py-3 first:border-t-0 first:pt-0">
        <div className="flex items-baseline justify-between gap-2">
          <p className="min-w-0 flex-1 text-sm">
            <span className="font-semibold text-base">{entry.title}</span>
            <span className="text-text-muted" aria-hidden="true">
              {" · "}
            </span>
            <span className="text-text-muted">{entry.organization}</span>
            {credentialUrl ? (
              <>
                <span className="text-text-muted" aria-hidden="true">
                  {" · "}
                </span>
                <TextLink variant="inline" href={credentialUrl} aria-label={credentialLabel}>
                  {credentialLabel.replace(/:[\s\S]*$/, "")}
                </TextLink>
              </>
            ) : null}
          </p>
          <p className="w-16 shrink-0 text-right text-sm text-text-muted">
            <time dateTime={String(entry.from)}>{formatDate(entry.from, language)}</time>
          </p>
        </div>
      </li>
    );
  }

  return (
    <li className="border-t border-border py-6 first:border-t-0 first:pt-0">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-2">
          <p className="font-semibold">{entry.title}</p>
          <p className="text-text-muted">
            {entry.organization}
            {current ? (
              <span className="ml-2 inline-flex items-center gap-1 text-sm">
                <span className="size-1 rounded-full bg-success" aria-hidden="true" />
                {currentLabel}
              </span>
            ) : null}
          </p>
        </div>
        <Dates
          from={entry.from}
          to={to}
          presentLabel={presentLabel}
          language={language}
          className="ml-auto text-sm text-text-muted"
        />
      </div>
      {summary ? <Summary text={summary} /> : null}
      {skills && skills.length > 0 ? (
        <Skills skills={skills} label={skillsLabel} moreLabel={skillsMoreLabel} />
      ) : null}
      {tools && tools.length > 0 ? <Tools tools={tools} label={toolsLabel} /> : null}
    </li>
  );
}
