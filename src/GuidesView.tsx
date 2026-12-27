import { useState } from "react";
import { ArrowUpRight, ChevronDown, Search } from "lucide-react";
import { blocks } from "./guides";

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[-–]/g, " ");
export function Guides() {
  const [query, setQuery] = useState("");
  const terms = normalize(query.trim()).split(/\s+/);
  const searching = Boolean(query.trim());
  const results = blocks
    .map((block) => ({
      ...block,
      entries: block.entries.filter((entry) => {
        const haystack = normalize(
          [block.name, block.topics, entry.title, entry.source].join(" "),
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
          placeholder="Buscar por tema, sigla o sociedad"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <p role="status" className="font-semibold">
        {count} {count === 1 ? "referencia" : "referencias"} · {results.length}{" "}
        {results.length === 1 ? "bloque" : "bloques"}
      </p>
      <p className="my-2 text-sm text-slate-600">
        Revisión de diciembre de 2026. Selección de estudio independiente del
        SAS. Los enlaces abren la fuente o su ficha bibliográfica en otra
        pestaña y requieren conexión. Algunos textos son de pago.
      </p>
      {searching && (
        <button className="my-3" onClick={() => setQuery("")}>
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
              </li>
            ))}
          </ul>
        </details>
      ))}
    </section>
  );
}
