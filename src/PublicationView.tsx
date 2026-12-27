import { ArrowUpRight, ChevronDown, FileText } from "lucide-react";

const labels = {
  sec: "Guía en castellano · Sociedad Española de Cardiología",
  es: "Fuente en castellano",
  open: "Texto completo · PubMed Central",
  journal: "Edición de la revista · Puede requerir suscripción",
  web: "Recomendaciones en la web de la entidad",
  portal: "Portal de la entidad · Consulta los documentos disponibles",
  pdf: "Documento original en PDF",
};
export type Publication = { kind: keyof typeof labels; href?: string };
type Entry = {
  url: string;
  title: string;
  source: string;
  publication: Publication;
};
export function PublicationView({ entry }: { entry: Entry }) {
  const { kind, href = entry.url } = entry.publication;
  const spanish = kind === "sec" || kind === "es";
  const pdf = kind === "pdf";
  const translation = pdf
    ? "https://translate.google.com/?sl=auto&tl=es&op=docs"
    : "https://translate.google.com/translate?sl=auto&tl=es&u=" +
      encodeURIComponent(href);
  return (
    <details className="mx-4 mb-4 rounded-xl bg-slate-50 text-slate-800">
      <summary className="flex items-center cursor-pointer gap-2 p-3 text-sm font-semibold list-none rounded-xl">
        <FileText size={17} aria-hidden="true" />
        <span className="show-label">Ver publicación</span>
        <span className="hide-label">Ocultar publicación</span>
        <span className="sr-only">
          {" "}
          de {entry.title} · {entry.source}
        </span>
        <ChevronDown className="ml-auto" size={16} aria-hidden="true" />
      </summary>
      <div className="px-4 pb-4 text-sm leading-relaxed">
        <p>{labels[kind]}</p>
        <div className="flex flex-wrap gap-2 my-3">
          <a
            className="inline-flex items-center gap-2 rounded-xl bg-teal-700 text-white p-3 font-semibold"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {spanish
              ? "Abrir en castellano"
              : pdf
                ? "Abrir PDF"
                : kind === "portal"
                  ? "Abrir portal"
                  : "Abrir original"}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          {!spanish && (
            <a
              className="inline-flex items-center gap-2 rounded-xl border border-teal-700 text-teal-800 p-3 font-semibold"
              href={translation}
              target="_blank"
              rel="noopener noreferrer"
            >
              {pdf ? "Traducir documento" : "Traducir página al castellano"}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </div>
        {pdf && (
          <p className="mb-2">
            En un ordenador, descarga el PDF y súbelo a Google Traductor si
            tienes permiso. Límite de 10 MB y 300 páginas.
          </p>
        )}
        {!spanish && (
          <p className="text-slate-600">
            La traducción automática de Google puede contener errores. Contrasta
            dosis, cifras y recomendaciones con el original.{" "}
            {!pdf &&
              "Solo traduce el contenido accesible de la página. Si la editorial bloquea la traducción, prueba la opción de traducir del navegador en el original."}
          </p>
        )}
      </div>
    </details>
  );
}
