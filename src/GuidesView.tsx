import { translationFor } from "./TranslatorView";
import { PublicationView } from "./PublicationView";
import { useState } from "react";
import { ArrowUpRight, BookOpen, ChevronDown, Search } from "lucide-react";
import { blocks } from "./guides";

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[-–]/g, " ");
export function Guides() {
  const [translatedOnly, setTranslatedOnly] = useState(false);
  const [query, setQuery] = useState("");
  const terms = normalize(query.trim()).split(/\s+/);
  const searching = Boolean(query.trim());
  const results = blocks
    .map((block) => ({
      ...block,
      entries: block.entries.filter((entry) => {
        if (
          translatedOnly &&
          !translationFor(entry.publication.href ?? entry.url)
        )
          return false;
        const haystack = normalize(
          [
            block.name,
            block.topics,
            entry.title,
            entry.source,
            entry.summary,
            entry.keyPoint,
          ].join(" "),
        );
        return terms.every((term) => haystack.includes(term));
      }),
    }))
    .filter((block) => block.entries.length);
  const count = results.reduce((total, b) => total + b.entries.length, 0);
  return (
    <section>
      <div className="rounded-3xl bg-[#103c40] text-white p-6">
        <p className="text-teal-200 text-sm">MEDICINA INTENSIVA · SAS</p>
        <h1 className="text-3xl font-semibold mt-1">Guías</h1>
        <p className="mt-3 text-sm">
          Guías, consensos y protocolos para estudiar. Los números de tema
          siguen el{" "}
          <a
            className="underline"
            href="https://www.juntadeandalucia.es/boja/2024/156/24"
            target="_blank"
            rel="noopener noreferrer"
          >
            anexo XXIII del BOJA de 2024
          </a>
          .
        </p>
      </div>
      <label className="relative block my-5">
        <Search
          aria-hidden="true"
          size={19}
          className="absolute left-4 top-4"
        />
        <input
          type="search"
          aria-label="Buscar guías"
          className="w-full !pl-11"
          placeholder="Buscar en guías y resúmenes"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <button
        className="mb-3 text-sm aria-pressed:bg-teal-700 aria-pressed:text-white"
        aria-pressed={translatedOnly}
        onClick={() => setTranslatedOnly(!translatedOnly)}
      >
        Solo traducciones integradas
      </button>
      <p role="status" className="font-semibold">
        {count} {count === 1 ? "referencia" : "referencias"} · {results.length}{" "}
        {results.length === 1 ? "bloque" : "bloques"}
      </p>
      <p className="my-2 text-sm text-slate-600">
        Revisión de diciembre de 2026. Selección de estudio independiente del
        SAS. Los resúmenes son para repasar. Consulta el documento original para
        las indicaciones, excepciones y grados de evidencia. Los enlaces abren
        la fuente o su ficha bibliográfica en otra pestaña y requieren conexión.
        Algunos textos son de pago.
      </p>
      {searching && (
        <button
          className="my-3"
          onClick={() => {
            setQuery("");
            setTranslatedOnly(false);
          }}
        >
          Ver todos los bloques
        </button>
      )}
      {results.map((block) => (
        <details
          key={block.name + searching}
          open={searching}
          className="group bg-white border border-slate-200 rounded-2xl my-3"
        >
          <summary className="cursor-pointer list-none flex gap-3 items-center p-4">
            <div className="grow">
              <h2 className="font-semibold">{block.name}</h2>
              <p className="text-xs text-slate-600 mt-1">
                SAS · {block.topics}
              </p>
            </div>
            <span className="bg-teal-50 text-teal-800 rounded-full px-3 py-1 text-sm">
              {block.entries.length}
            </span>
            <ChevronDown
              size={18}
              aria-hidden="true"
              className="shrink-0 group-open:rotate-180"
            />
          </summary>
          <ul>
            {block.entries.map((entry) => (
              <li key={entry.url} className="border-t border-slate-100">
                <a
                  className="flex items-center justify-between gap-3 p-4 hover:bg-teal-50"
                  href={entry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>
                    {entry.title}
                    <small className="block text-teal-800 mt-1">
                      {entry.source} ·{" "}
                      {new URL(entry.url).hostname.replace(/^www\./, "")}
                      {entry.url.endsWith(".pdf") ? " · PDF" : ""}
                    </small>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="shrink-0"
                    size={18}
                  />
                </a>
                <details className="mx-4 mb-3 rounded-xl bg-teal-50/70">
                  <summary className="flex items-center gap-2 cursor-pointer list-none rounded-xl px-3 py-3 text-sm text-teal-800 font-semibold">
                    <BookOpen size={17} aria-hidden="true" />
                    <span className="show-label">Ver resumen</span>
                    <span className="hide-label">Ocultar resumen</span>
                    <span className="sr-only">
                      {" "}
                      de {entry.title} · {entry.source}
                    </span>
                    <ChevronDown
                      size={16}
                      className="ml-auto"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="px-4 pb-4 leading-relaxed">
                    <p>{entry.summary}</p>
                    <p className="mt-3 border-l-2 border-teal-600 pl-3">
                      <strong>Clave de repaso. </strong>
                      {entry.keyPoint}
                    </p>
                  </div>
                </details>
                <PublicationView entry={entry} />
              </li>
            ))}
          </ul>
        </details>
      ))}
    </section>
  );
}
