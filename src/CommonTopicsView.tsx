import { useState } from "react";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { specificTopics } from "./specificTopics";
import { topics as commonTopics, syllabus } from "./commonTopics";

const clean = (value: string) =>
  value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
export function TopicSummaries({ specific = false }: { specific?: boolean }) {
  const topics: Array<
    (typeof specificTopics)[number] | (typeof commonTopics)[number]
  > = specific ? specificTopics : commonTopics;
  const [query, setQuery] = useState("");
  const term = clean(query.trim());
  const number = term.match(/^(?:tema\s*)?(\d{1,3})$/);
  const results = topics.filter((t) => {
    if (number) return t.number === Number(number[1]);
    const text = clean(
      [
        t.title,
        ...t.parts.flat(),
        ...("question" in t
          ? [t.question, t.answer, ...t.links.map((l) => l.label)]
          : []),
      ].join(" "),
    );
    return term.split(/\s+/).every((word) => text.includes(word));
  });
  return (
    <section>
      <div className="rounded-3xl bg-[#103c40] text-white p-6">
        <p className="text-teal-200 text-sm">MEDICINA INTENSIVA · SAS</p>
        <h1 className="text-3xl font-semibold my-2">
          {specific
            ? "Resumen temario específico"
            : "Resúmenes de temario común"}
        </h1>
        <a
          href={
            specific
              ? "https://www.juntadeandalucia.es/boja/2024/156/24"
              : syllabus.url
          }
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4"
        >
          Temas {specific ? "11 a 105 del anexo XXIII" : "1 a 10"} del programa
          oficial ↗
        </a>
      </div>
      {specific && (
        <p className="mt-4 text-sm text-slate-600">
          Fichas de estudio con títulos abreviados. Para ampliar los contenidos
          clínicos, consulta las{" "}
          <a className="underline" href="#/guias">
            guías por bloque
          </a>
          .
        </p>
      )}
      <input
        type="search"
        aria-label={
          specific
            ? "Buscar en el temario específico"
            : "Buscar en el temario común"
        }
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={
          specific ? "Tema, patología o técnica" : "Tema, ley o concepto"
        }
        className="w-full my-4"
      />
      <div className="flex items-center justify-between">
        <p role="status">
          {results.length} de {topics.length} temas
        </p>
        {term && <button onClick={() => setQuery("")}>Ver todos</button>}
      </div>
      {!results.length && (
        <p className="mt-4">
          {specific
            ? "Prueba con «tema 78», «shock» o «ECMO»."
            : "Prueba con «tema 8», «Diraya» o «consentimiento»."}
        </p>
      )}
      {results.map((t) => (
        <details
          key={t.number + ":" + !!term}
          open={!!term}
          className="rounded-2xl bg-white border border-slate-200 my-3"
        >
          <summary className="flex items-center cursor-pointer gap-3 p-4 list-none">
            <span className="rounded-xl bg-teal-50 text-teal-800 p-2 font-semibold">
              {String(t.number).padStart(2, "0")}
            </span>
            <h2 className="grow font-semibold">{t.title}</h2>
            <ChevronDown size={18} aria-hidden="true" className="shrink-0" />
          </summary>
          <div className="px-5 pb-5 leading-relaxed">
            {t.parts.map(([title, body]) => (
              <div key={title} className="mb-5">
                <h3 className="font-semibold text-teal-800 mb-1">{title}</h3>
                <p>{body}</p>
              </div>
            ))}
            {"question" in t && (
              <>
                {" "}
                <div className="bg-teal-50 p-4 rounded-xl">
                  <p className="text-xs tracking-wide font-bold text-teal-800 mb-2">
                    PREGUNTA DE REPASO
                  </p>
                  <p>{t.question}</p>
                  <details className="mt-2">
                    <summary className="cursor-pointer font-semibold text-teal-800">
                      <span className="show-label">Ver respuesta</span>
                      <span className="hide-label">Ocultar respuesta</span>
                    </summary>
                    <p className="mt-2">{t.answer}</p>
                  </details>
                </div>
                <h3 className="mt-5 font-semibold">Fuentes oficiales</h3>
                {t.links.map((l) => (
                  <a
                    key={l.url}
                    className="flex items-center justify-between py-2 gap-2 text-teal-800 underline underline-offset-4"
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {l.label}
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                  </a>
                ))}
              </>
            )}
          </div>
        </details>
      ))}
      <p className="text-sm text-slate-600 mt-5">
        Material de estudio independiente. Comprueba la versión de cada norma
        aplicable a tu convocatoria. Las fuentes externas requieren conexión.
      </p>
    </section>
  );
}
