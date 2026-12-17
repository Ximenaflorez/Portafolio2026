import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router";
import { publicUrl } from "~/lib/public-url";
import { Heading } from "../atoms/Heading";

export type WorkSlide = {
  to: string;
  title: string;
  description: string;
  tags: string[];
  image?: { src: string; alt: string };
};

type Props = {
  items: WorkSlide[];
  labels: { prev: string; next: string; view: string; carousel: string; list: string };
};

const genericImage = { src: "/casos/generica.svg", alt: "" };
const chip = "chip inline-flex items-center self-start rounded-chip px-1 py-0.5 text-sm";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

/** Distancia con vuelta: el primero muestra el último a la izquierda, y al revés. */
function offset(index: number, position: number, total: number) {
  let side = position - index;
  if (side > total / 2) side -= total;
  if (side < -total / 2) side += total;
  return side;
}

// Carrusel de Trabajos. En el celular el CSS los lista hacia abajo; aquí solo se
// decide cuál está activo para que el lector de pantalla no anuncie un carrusel en el teléfono.
export function WorkSlider({ items, labels }: Props) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [stacked, setStacked] = useState(false);
  const total = items.length;
  const loop = total > 1;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof ResizeObserver === "undefined") return;
    const controls = stage.querySelector(".work-controls");
    if (!controls) return;
    const read = () => setStacked(getComputedStyle(controls).display === "none");
    read();
    const observer = new ResizeObserver(read);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [loop]);

  return (
    <div ref={stageRef} className="mt-6">
      <ul
        className="work-slider"
        aria-label={labels.list}
        aria-roledescription={stacked ? undefined : labels.carousel}
      >
        {items.map((item, position) => {
          const side = offset(index, position, total);
          const active = side === 0;
          const away = Math.abs(side);
          const hide = loop && !stacked && !active;
          const image = item.image ?? genericImage;
          return (
            <li
              key={item.to}
              className="work-slide"
              data-active={active ? "true" : "false"}
              data-away={away === 0 ? "here" : away === 1 ? "near" : "far"}
              style={{ "--side": side } as CSSProperties}
              aria-hidden={hide || undefined}
              inert={hide || undefined}
            >
              <article className="card-lift overflow-hidden rounded-card bg-surface">
                <div className="card-media">
                  <img
                    src={publicUrl(image.src)}
                    alt={image.alt}
                    className="aspect-video w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  {item.tags.length > 0 ? (
                    <div className="flex flex-wrap gap-1">
                      {item.tags.map((tag) => (
                        <p key={tag} className={chip}>
                          {tag}
                        </p>
                      ))}
                    </div>
                  ) : null}
                  <Heading level={3} className="mt-2">
                    <Link to={item.to} className="card-hit" tabIndex={hide ? -1 : undefined}>
                      {item.title}
                    </Link>
                  </Heading>
                  <p className="mt-2 text-text-muted">{item.description}</p>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <p className="work-count text-sm text-text-muted tabular-nums">
                      {pad(position + 1)} / {pad(total)}
                    </p>
                    <p className="font-semibold text-primary underline decoration-1 underline-offset-2">
                      {labels.view}
                    </p>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
      {loop ? (
        <div className="work-controls">
          <button
            type="button"
            className="work-nav inline-flex items-center justify-center"
            aria-label={labels.prev}
            onClick={() => setIndex((current) => (current - 1 + total) % total)}
          >
            <ChevronLeft aria-hidden focusable="false" className="ui-icon" />
          </button>
          <button
            type="button"
            className="work-nav inline-flex items-center justify-center"
            aria-label={labels.next}
            onClick={() => setIndex((current) => (current + 1) % total)}
          >
            <ChevronRight aria-hidden focusable="false" className="ui-icon" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
