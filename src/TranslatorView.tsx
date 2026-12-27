import { useState } from "react";
import Dexie, { type Table } from "dexie";
import { useLiveQuery } from "dexie-react-hooks";
import { Languages } from "lucide-react";

type Part = ["p" | "title", string];
type Article = {
  title: string;
  authors: string[];
  credit: string;
  parts: Part[];
};
type DeviceTranslator = {
  translate: (s: string) => Promise<string>;
  destroy: () => void;
};
type TranslatorApi = {
  create: (options: {
    sourceLanguage: string;
    targetLanguage: string;
  }) => Promise<DeviceTranslator>;
};
const files = import.meta.glob<Article>("./reading/*.json", {
  import: "default",
});
const db = new Dexie("ope-translations");
db.version(1).stores({ readings: "url" });
const readings: Table<{ url: string; parts: Part[] }, string> =
  db.table("readings");

export function TranslatorView({
  url,
  translation,
  pdf,
}: {
  url: string;
  translation: string;
  pdf: boolean;
}) {
  const [active, setActive] = useState(false);
  return (
    <details
      onToggle={(e) => setActive(e.currentTarget.open)}
      className="w-full rounded-xl border border-teal-700"
    >
      <summary className="cursor-pointer p-3 flex gap-2 items-center font-semibold text-teal-800 list-none">
        <Languages size={18} aria-hidden="true" />
        Con traductor
      </summary>
      {active && <Reader url={url} pdf={pdf} translation={translation} />}
    </details>
  );
}
function Reader({
  url,
  translation,
  pdf,
}: {
  url: string;
  translation: string;
  pdf: boolean;
}) {
  const id = url.match(/PMC\d+/)?.[0];
  const load = id ? files["./reading/" + id + ".json"] : undefined;
  const api = (window as Window & { Translator?: TranslatorApi }).Translator;
  const [input, setInput] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [article, setArticle] = useState<Article>();
  const saved = useLiveQuery(() => readings.get(url), [url]);
  async function translate() {
    let translator: DeviceTranslator | undefined;
    if (!api) return;
    setBusy(true);
    setStatus("Preparando el traductor del navegador…");
    try {
      translator = await api.create({
        sourceLanguage: "en",
        targetLanguage: "es",
      });
      const source = load ? await load() : undefined;
      setArticle(source);
      const parts: Part[] =
        source?.parts ??
        input
          .split(/\n+/)
          .filter((p) => p.trim())
          .map((p) => ["p", p]);
      const output: Part[] = [];
      for (const [type, original] of parts) {
        setStatus("Traduciendo " + (output.length + 1) + " de " + parts.length);
        const chunks = original.match(/.{1,1800}(?:\s|$)|.{1,1800}/gu) ?? [
          original,
        ];
        const result = [];
        for (const chunk of chunks)
          result.push(await translator.translate(chunk));
        output.push([type, result.join(" ")]);
      }
      await readings.put({ url, parts: output });
      setInput("");
      setStatus("");
    } catch {
      setStatus(
        "No se pudo completar la traducción local. Comprueba el idioma y la conexión o utiliza la opción externa.",
      );
    } finally {
      translator?.destroy();
      setBusy(false);
    }
  }
  return (
    <div className="px-3 pb-3 space-y-3">
      {load && (
        <p>
          Texto principal en inglés disponible para traducir. Consulta tablas,
          figuras y anexos en el original.
        </p>
      )}
      {saved && (
        <>
          <h4 className="font-semibold">
            Traducción automática guardada en este navegador
          </h4>
          <div
            tabIndex={0}
            className="max-h-[65vh] overflow-y-auto bg-white p-3 rounded-xl text-base leading-relaxed space-y-3 break-words"
          >
            {saved.parts.map(([type, line], i) =>
              type === "title" ? (
                <h4 className="font-bold" key={i}>
                  {line}
                </h4>
              ) : (
                <p key={i}>{line}</p>
              ),
            )}
          </div>
          <button
            onClick={() => {
              if (
                confirm(
                  "¿Borrar la traducción de esta publicación del navegador?",
                )
              )
                void readings.delete(url);
            }}
          >
            Borrar traducción
          </button>
        </>
      )}
      {!saved && api && (
        <>
          {!load && (
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Texto en inglés"
              className="p-3 w-full rounded-lg border"
              rows={5}
              placeholder="Pega el texto en inglés que tengas permiso para traducir. No incluyas datos personales."
            />
          )}
          <p>
            La traducción se guarda solo en este navegador. La primera vez puede
            necesitar descargar el idioma.
          </p>
          <button
            className="add disabled:opacity-50"
            disabled={busy || (!load && !input.trim())}
            onClick={translate}
          >
            {load ? "Traducir texto principal" : "Traducir texto pegado"}
          </button>
        </>
      )}
      {!api && !saved && (
        <p>
          Este navegador no ofrece traducción local. Puedes usar Chrome de
          escritorio compatible o el traductor externo.
        </p>
      )}
      {status && <p role="status">{status}</p>}
      {load && (
        <details
          onToggle={(e) => {
            if (e.currentTarget.open && !article) void load().then(setArticle);
          }}
        >
          <summary className="cursor-pointer">Autoría y licencia</summary>
          {article && (
            <p>
              {article.title} · {article.authors.join(", ")} ·{" "}
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                Original
              </a>{" "}
              ·{" "}
              <a
                href="https://creativecommons.org/licenses/by/4.0/"
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                CC BY 4.0
              </a>
              . Texto adaptado y traducido automáticamente. {article.credit}
            </p>
          )}
        </details>
      )}
      <a
        className="underline text-teal-800 block"
        href={translation}
        target="_blank"
        rel="noopener noreferrer"
      >
        {pdf ? "Traducir documento" : "Traducir página al castellano"} · Google
      </a>
      {pdf && (
        <p>
          Descarga el PDF y, si tienes permiso, ábrelo en Google Traductor desde
          un ordenador.
        </p>
      )}
      <p>
        Verifica cifras, dosis y recomendaciones en la fuente. La traducción
        externa solo cubre el contenido accesible y puede fallar en algunas
        editoriales.
      </p>
    </div>
  );
}
