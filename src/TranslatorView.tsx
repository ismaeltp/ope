import { useEffect, useRef, useState } from "react";
import { Languages } from "lucide-react";

type Article = {
  title: string;
  authors: string[];
  credit: string;
  parts: ["p" | "title", string][];
  es: string[];
};
const files = import.meta.glob<Article>("./reading/*.json", {
  import: "default",
});
export function translationFor(url: string) {
  const id = url.match(/PMC\d+/)?.[0];
  return id ? files["./reading/" + id + ".json"] : undefined;
}
export function TranslatorView({
  url,
  translation,
  pdf,
}: {
  url: string;
  translation: string;
  pdf: boolean;
}) {
  const load = translationFor(url);
  const [active, setActive] = useState(false);
  if (!load)
    return pdf ? (
      <p className="text-slate-600">
        PDF original sin traducción integrada disponible.
      </p>
    ) : (
      <div>
        <a
          href={translation}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 p-3 border rounded-xl font-semibold text-teal-800"
        >
          <Languages size={18} aria-hidden="true" />
          Con traductor
          <span className="sr-only"> · Traducir página al castellano</span>
        </a>
        <p className="mt-2 text-slate-600">
          Google Traductor externo. Solo puede traducir la página accesible, que
          puede ser una ficha o requerir suscripción. Verifica los datos en el
          original.
        </p>
      </div>
    );
  return (
    <details
      onToggle={(e) => setActive(e.currentTarget.open)}
      className="w-full min-w-0 border border-teal-700 rounded-xl"
    >
      <summary className="flex items-center gap-2 cursor-pointer p-3 list-none text-teal-800 font-semibold">
        <Languages size={18} aria-hidden="true" />
        Con traductor <span className="ml-auto text-xs">Lectura en la app</span>
      </summary>
      {active && <Reader load={load} url={url} />}
    </details>
  );
}
function Reader({ load, url }: { load: () => Promise<Article>; url: string }) {
  const [article, setArticle] = useState<Article>();
  const [error, setError] = useState(false);
  const [both, setBoth] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  useEffect(() => {
    load()
      .then(setArticle)
      .catch(() => setError(true));
  }, [load]);
  if (!article)
    return (
      <p className="p-3" role="status">
        {error
          ? "No se pudo cargar el texto. Vuelve a abrir la ficha con conexión."
          : "Cargando lectura…"}
      </p>
    );
  const nc = article.credit.includes("by-nc/");
  return (
    <div className="px-3 pb-3 space-y-3">
      <p className="bg-amber-50 rounded-xl p-3 text-amber-950">
        Traducción automática sin revisión clínica. Comprueba cifras, siglas y
        recomendaciones en el original. Se incluye el texto principal, sin
        tablas, figuras ni anexos.
      </p>
      <select
        aria-label="Ir a un apartado"
        className="w-full"
        defaultValue=""
        onChange={(e) => {
          const box = viewport.current;
          const target = box?.children[Number(e.target.value)] as
            HTMLElement | undefined;
          if (box && target) box.scrollTop = target.offsetTop;
        }}
      >
        <option value="">Inicio de la lectura</option>
        {article.parts.map(
          ([type], i) =>
            type === "title" && (
              <option key={i} value={i}>
                {article.es[i]}
              </option>
            ),
        )}
      </select>
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={both}
          onChange={(e) => setBoth(e.target.checked)}
        />
        Comparar con el original en inglés
      </label>
      <div
        ref={viewport}
        role="region"
        aria-label="Texto traducido"
        tabIndex={0}
        className="relative max-h-[65vh] overflow-y-auto space-y-4 p-3 text-base leading-relaxed break-words"
      >
        {article.parts.map(([type, en], i) => (
          <div key={i}>
            {type === "title" ? (
              <h4 className="font-bold text-teal-800">{article.es[i]}</h4>
            ) : (
              <p>{article.es[i]}</p>
            )}
            {both && (
              <p
                lang="en"
                className="mt-2 border-l-2 border-teal-600 pl-3 text-slate-600"
              >
                {en}
              </p>
            )}
          </div>
        ))}
      </div>
      <details>
        <summary className="cursor-pointer">Autoría y licencia</summary>
        <p>
          {article.title} · {article.authors.join(", ")} ·{" "}
          <a href={url} target="_blank" rel="noreferrer" className="underline">
            Original
          </a>{" "}
          ·{" "}
          <a
            href={
              "https://creativecommons.org/licenses/" +
              (nc ? "by-nc" : "by") +
              "/4.0/"
            }
            target="_blank"
            rel="noreferrer"
            className="underline"
          >
            {nc ? "CC BY-NC 4.0" : "CC BY 4.0"}
          </a>
          . Texto adaptado y traducido con Argos Translate.{" "}
          <span lang="en">{article.credit}</span>
        </p>
      </details>
    </div>
  );
}
