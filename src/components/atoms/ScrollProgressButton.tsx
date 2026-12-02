import { ArrowUp } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";

type Props = {
  /** Píxeles de scroll antes de mostrar el botón. */
  threshold?: number;
  /** Diámetro del botón, en píxeles. */
  size?: number;
  /** Grosor del anillo, en píxeles. */
  strokeWidth?: number;
  /** Nombre accesible. */
  ariaLabel?: string;
};

const defaultThreshold = 120;
const defaultSize = 48;
const defaultStroke = 3;

function readingProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollable <= 0) return 0;
  return Math.min(1, Math.max(0, window.scrollY / scrollable));
}

function prefersReducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
}

// Botón flotante: el anillo marca cuánto de la página ya se leyó y el clic vuelve al inicio.
export function ScrollProgressButton({
  threshold = defaultThreshold,
  size = defaultSize,
  strokeWidth = defaultStroke,
  ariaLabel = "Volver arriba",
}: Props) {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const radius = (size - strokeWidth) / 2;

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY >= threshold);
      setProgress(readingProgress());
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [threshold]);

  const style = {
    ...(size === defaultSize ? {} : { "--scroll-progress-size": `${size}px` }),
    ...(strokeWidth === defaultStroke ? {} : { "--scroll-progress-stroke": `${strokeWidth}px` }),
  } as CSSProperties;

  return (
    <button
      type="button"
      className={visible ? "scroll-progress is-visible" : "scroll-progress"}
      style={style}
      aria-label={ariaLabel}
      aria-hidden={visible ? undefined : true}
      tabIndex={visible ? undefined : -1}
      onClick={() =>
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" })
      }
    >
      <svg
        className="scroll-progress-ring"
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden
        focusable="false"
      >
        <circle className="scroll-progress-track" cx={size / 2} cy={size / 2} r={radius} />
        <circle
          className="scroll-progress-value"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - progress}
        />
      </svg>
      <ArrowUp aria-hidden focusable="false" className="ui-icon" />
    </button>
  );
}
