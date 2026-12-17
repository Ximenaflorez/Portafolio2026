import { useId, useState, type ReactNode } from "react";
import type { Language } from "~/lib/i18n";
import "./design-system-demos.css";

type Product = "b2b" | "b2c";
type Theme = "light" | "dark";

const copy = {
  es: {
    phases: [
      {
        title: "Base",
        done: "Hecho",
        body: "Botón, campo, icono y aviso. Van primero porque casi todas las demás piezas se apoyan en estas. Aquí están los 13 construidos.",
      },
      {
        title: "Composición",
        body: "Columna, fila, texto y contenido simple. Van después, para armar pantallas con piezas que ya existen.",
      },
      {
        title: "Compuestos",
        body: "Listas, ventanas y menús. Van aquí porque combinan foco o capas, y se arman con lo de las fases anteriores.",
      },
      {
        title: "Página",
        body: "Fecha, tabla y navegación. Van al final porque necesitan la rejilla y las piezas de abajo.",
      },
    ],
    builtTitle: "Cómo se construye",
    builtBody:
      "Botón, campo, icono, aviso. Cada uno vive en su carpeta y puede usar a otro. No hay una carpeta de átomos ni de moléculas. Si la pieza crece, no se muda.",
    shownTitle: "Cómo se ve en Storybook",
    shownBody:
      "El menú agrupa por uso. Select aparece en Formularios, no en una capa. Quien busca piensa «elegir un país» o «avisar un error».",
    buttonTitle: "Botón",
    switchTitle: "Switch",
    hint: "Cambia la línea y el tema, y pasa el cursor o usa Tab. El texto de abajo dice qué está pasando.",
    switchHint: "Cambia la línea y el tema, y enciende o apaga. El texto de abajo dice qué está pasando.",
    lineTheme: "Línea y tema",
    switchLineTheme: "Línea y tema del interruptor",
    light: "Claro",
    dark: "Oscuro",
    idle: "Pasa el cursor, o llega con Tab y pulsa Enter o Espacio.",
    save: "Guardar cambios",
    saving: "Guardando",
    saveNote:
      "Guardar cambios es la acción principal. Solo este color cambia con la línea y con el tema. Cancelar y Eliminar se quedan iguales.",
    savingNote:
      "Clic, Enter o Espacio la activan una sola vez. Ahora dice Guardando y no se dispara de nuevo.",
    alreadySaving:
      "Ya está guardando. Un segundo clic, Enter o Espacio no dispara la acción otra vez.",
    cancel: "Cancelar",
    cancelNote:
      "Cancelar es la alternativa. Lleva borde propio: el gris que compartían los controles casi no se veía.",
    details: "Ver detalles",
    detailsNote:
      "Ver detalles pesa menos. En B2C no usa el color del enlace, porque ese color no se leía. Usa un violeta más oscuro.",
    danger: "Eliminar proyecto",
    dangerNote:
      "Eliminar proyecto no se puede deshacer. El rojo es el mismo en B2B y en B2C. En oscuro se aclara para que el texto se lea.",
    edit: "Editar",
    editNote: "El icono no es el nombre. Quien usa un lector oye «Editar», no el dibujo.",
    more: "Más opciones",
    moreNote:
      "El botón solo con icono también es un botón de verdad. Tab lo enfoca y Enter lo activa. El nombre accesible es «Más opciones».",
    add: "Agregar",
    addNote: "Agregar usa el color de la acción principal. El nombre para el lector es «Agregar», no el signo más.",
    remove: "Eliminar",
    removeNote: "Eliminar con icono sigue siendo la acción de peligro. El lector oye «Eliminar».",
    notifications: "Notificaciones",
    notificationsNote:
      "Notificaciones enciende al instante. No es una casilla: no existe un interruptor nativo, así que es un botón con ese rol. Enter y Espacio lo cambian. El color encendido es el de la acción.",
    viewMode: "Modo oscuro de la vista",
    viewModeNote:
      "Apagado, la perilla queda al inicio. Encendido, al final, con el mismo aire en claro y en oscuro. No tiene estado a medias.",
    switchedOn: "Quedó encendido. El cambio es al instante y la pista usa el color de la acción.",
    switchedOff: "Quedó apagado. La perilla volvió al inicio.",
  },
  en: {
    phases: [
      {
        title: "Base",
        done: "Done",
        body: "Button, field, icon, and alert. They come first because almost every other piece rests on them. The 13 built ones are here.",
      },
      {
        title: "Composition",
        body: "Column, row, text, and simple content. They come next, to assemble screens with pieces that already exist.",
      },
      {
        title: "Composites",
        body: "Lists, windows, and menus. They belong here because they combine focus or layers, and they are built from the earlier phases.",
      },
      {
        title: "Page",
        body: "Date, table, and navigation. They come last because they need the grid and the pieces underneath.",
      },
    ],
    builtTitle: "How it is built",
    builtBody:
      "Button, field, icon, alert. Each one lives in its own folder and can use another. There is no atoms folder and no molecules folder. If the piece grows, it does not move.",
    shownTitle: "How it looks in Storybook",
    shownBody:
      "The menu groups by use. Select appears in Forms, not in a layer. The person searching thinks “choose a country” or “report an error.”",
    buttonTitle: "Button",
    switchTitle: "Switch",
    hint: "Change the line and the theme, then hover or use Tab. The text below says what is happening.",
    switchHint: "Change the line and the theme, then turn it on or off. The text below says what is happening.",
    lineTheme: "Line and theme",
    switchLineTheme: "Line and theme of the switch",
    light: "Light",
    dark: "Dark",
    idle: "Hover, or reach it with Tab and press Enter or Space.",
    save: "Save changes",
    saving: "Saving",
    saveNote:
      "Save changes is the primary action. Only this color changes with the line and the theme. Cancel and Delete stay the same.",
    savingNote:
      "Click, Enter, or Space fires it once. It now says Saving and does not fire again.",
    alreadySaving: "It is already saving. A second click, Enter, or Space does not fire the action again.",
    cancel: "Cancel",
    cancelNote:
      "Cancel is the alternative. It has its own border: the gray the controls shared was almost invisible.",
    details: "View details",
    detailsNote:
      "View details weighs less. In B2C it does not use the link color, because that color could not be read. It uses a darker violet.",
    danger: "Delete project",
    dangerNote:
      "Delete project cannot be undone. The red is the same in B2B and B2C. In dark it lightens so the text can be read.",
    edit: "Edit",
    editNote: "The icon is not the name. A reader hears “Edit”, not the drawing.",
    more: "More options",
    moreNote:
      "An icon-only button is still a real button. Tab focuses it and Enter activates it. The accessible name is “More options”.",
    add: "Add",
    addNote: "Add uses the primary action color. The name for the reader is “Add”, not the plus sign.",
    remove: "Delete",
    removeNote: "Delete with an icon is still the danger action. The reader hears “Delete”.",
    notifications: "Notifications",
    notificationsNote:
      "Notifications turns on at once. It is not a checkbox: there is no native switch, so it is a button with that role. Enter and Space change it. The on color is the action color.",
    viewMode: "Dark mode for the view",
    viewModeNote:
      "Off, the knob sits at the start. On, it sits at the end, with the same air in light and in dark. It has no in-between state.",
    switchedOn: "It is on. The change is immediate and the track uses the action color.",
    switchedOff: "It is off. The knob went back to the start.",
  },
} as const;

function LineThemeBar({
  language,
  label,
  product,
  theme,
  onProduct,
  onTheme,
}: {
  language: Language;
  label: string;
  product: Product;
  theme: Theme;
  onProduct: (value: Product) => void;
  onTheme: (value: Theme) => void;
}) {
  const text = copy[language];
  return (
    <div className="ds-bar" role="group" aria-label={label}>
      <button type="button" aria-pressed={product === "b2b"} onClick={() => onProduct("b2b")}>
        B2B
      </button>
      <button type="button" aria-pressed={product === "b2c"} onClick={() => onProduct("b2c")}>
        B2C
      </button>
      <button type="button" aria-pressed={theme === "light"} onClick={() => onTheme("light")}>
        {text.light}
      </button>
      <button type="button" aria-pressed={theme === "dark"} onClick={() => onTheme("dark")}>
        {text.dark}
      </button>
    </div>
  );
}

export function DesignSystemPair({ language }: { language: Language }) {
  const text = copy[language];
  return (
    <div className="ds-pair">
      <div>
        <h4>{text.builtTitle}</h4>
        <p>{text.builtBody}</p>
      </div>
      <div>
        <h4>{text.shownTitle}</h4>
        <p>{text.shownBody}</p>
      </div>
    </div>
  );
}

export function DesignSystemPhases({ language }: { language: Language }) {
  return (
    <ol className="ds-phases">
      {copy[language].phases.map((phase, index) => (
        <li key={phase.title} className={"done" in phase ? "is-done" : undefined}>
          <span className="ds-n">{index + 1}</span>
          <div>
            <div className="ds-phase-title">
              <h4>{phase.title}</h4>
              {"done" in phase ? <span className="ds-done">{phase.done}</span> : null}
            </div>
            <p>{phase.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function DesignSystemButtonDemo({ language }: { language: Language }) {
  const text = copy[language];
  const [product, setProduct] = useState<Product>("b2b");
  const [theme, setTheme] = useState<Theme>("light");
  const [status, setStatus] = useState(text.idle);
  const [saving, setSaving] = useState(false);

  const resetSaving = () => setSaving(false);

  const save = () => {
    if (saving) {
      setStatus(text.alreadySaving);
      return;
    }
    setSaving(true);
    setStatus(text.savingNote);
  };

  return (
    <div className="ds-piece">
      <h4>{text.buttonTitle}</h4>
      <p className="ds-lead">{text.hint}</p>
      <LineThemeBar
        language={language}
        label={text.lineTheme}
        product={product}
        theme={theme}
        onProduct={(value) => {
          setProduct(value);
          resetSaving();
        }}
        onTheme={(value) => {
          setTheme(value);
          resetSaving();
        }}
      />
      <div className="ds-stage" data-theme={theme} data-product={product}>
        <div className="ds-row">
          <button
            type="button"
            className="ds-act is-primary"
            aria-busy={saving}
            onMouseEnter={() => setStatus(text.saveNote)}
            onFocus={() => setStatus(text.saveNote)}
            onClick={save}
          >
            {saving ? text.saving : text.save}
          </button>
          <button
            type="button"
            className="ds-act is-secondary"
            onMouseEnter={() => setStatus(text.cancelNote)}
            onFocus={() => setStatus(text.cancelNote)}
            onClick={() => setStatus(text.cancelNote)}
          >
            {text.cancel}
          </button>
          <button
            type="button"
            className="ds-act is-tertiary"
            onMouseEnter={() => setStatus(text.detailsNote)}
            onFocus={() => setStatus(text.detailsNote)}
            onClick={() => setStatus(text.detailsNote)}
          >
            {text.details}
          </button>
          <button
            type="button"
            className="ds-act is-danger"
            onMouseEnter={() => setStatus(text.dangerNote)}
            onFocus={() => setStatus(text.dangerNote)}
            onClick={() => setStatus(text.dangerNote)}
          >
            {text.danger}
          </button>
        </div>
        <div className="ds-row">
          <IconButton label={text.edit} note={text.editNote} kind="is-tertiary" onShow={setStatus}>
            <EditIcon />
          </IconButton>
          <IconButton label={text.more} note={text.moreNote} kind="is-secondary" onShow={setStatus}>
            <MoreIcon />
          </IconButton>
          <IconButton label={text.add} note={text.addNote} kind="is-primary" onShow={setStatus}>
            <AddIcon />
          </IconButton>
          <IconButton label={text.remove} note={text.removeNote} kind="is-danger" onShow={setStatus}>
            <RemoveIcon />
          </IconButton>
        </div>
      </div>
      <p className="ds-status" aria-live="polite">
        {status}
      </p>
    </div>
  );
}

function IconButton({
  label,
  note,
  kind,
  onShow,
  children,
}: {
  label: string;
  note: string;
  kind: string;
  onShow: (note: string) => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={`ds-act is-icon ${kind}`}
      aria-label={label}
      onMouseEnter={() => onShow(note)}
      onFocus={() => onShow(note)}
      onClick={() => onShow(note)}
    >
      {children}
    </button>
  );
}

export function DesignSystemSwitchDemo({ language }: { language: Language }) {
  const text = copy[language];
  const notesId = useId();
  const modeId = useId();
  const [product, setProduct] = useState<Product>("b2b");
  const [theme, setTheme] = useState<Theme>("light");
  const [status, setStatus] = useState(text.idle);
  const [notifications, setNotifications] = useState(true);
  const [viewDark, setViewDark] = useState(false);

  const flip = (on: boolean, setOn: (value: boolean) => void) => {
    const next = !on;
    setOn(next);
    setStatus(next ? text.switchedOn : text.switchedOff);
  };

  return (
    <div className="ds-piece">
      <h4>{text.switchTitle}</h4>
      <p className="ds-lead">{text.switchHint}</p>
      <LineThemeBar
        language={language}
        label={text.switchLineTheme}
        product={product}
        theme={theme}
        onProduct={setProduct}
        onTheme={setTheme}
      />
      <div className="ds-stage" data-theme={theme} data-product={product}>
        <div className="ds-switches">
          <div className="ds-switch-row">
            <button
              type="button"
              className="ds-switch"
              role="switch"
              aria-checked={notifications}
              aria-labelledby={notesId}
              onMouseEnter={() => setStatus(text.notificationsNote)}
              onFocus={() => setStatus(text.notificationsNote)}
              onClick={() => flip(notifications, setNotifications)}
            >
              <span className="ds-knob" />
            </button>
            <button type="button" className="ds-switch-label" id={notesId} onClick={() => flip(notifications, setNotifications)}>
              {text.notifications}
            </button>
          </div>
          <div className="ds-switch-row">
            <button
              type="button"
              className="ds-switch"
              role="switch"
              aria-checked={viewDark}
              aria-labelledby={modeId}
              onMouseEnter={() => setStatus(text.viewModeNote)}
              onFocus={() => setStatus(text.viewModeNote)}
              onClick={() => flip(viewDark, setViewDark)}
            >
              <span className="ds-knob" />
            </button>
            <button type="button" className="ds-switch-label" id={modeId} onClick={() => flip(viewDark, setViewDark)}>
              {text.viewMode}
            </button>
          </div>
        </div>
      </div>
      <p className="ds-status" aria-live="polite">
        {status}
      </p>
    </div>
  );
}

function EditIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="6" cy="12" r="1.6" />
      <circle cx="12" cy="12" r="1.6" />
      <circle cx="18" cy="12" r="1.6" />
    </svg>
  );
}

function AddIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function RemoveIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />
    </svg>
  );
}
