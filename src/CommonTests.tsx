import { useEffect, useRef, useState } from "react";
import { specificExam } from "./specificExam";
import { cloud } from "./data";
import { exam, score, type Question } from "./questions";

type Result = { exam: number; correct: number; wrong: number; updated: number };
type Results = Record<number, Result>;
function summary({ correct, wrong }: Pick<Result, "correct" | "wrong">) {
  return (
    correct +
    " " +
    (correct === 1 ? "acierto" : "aciertos") +
    " · " +
    wrong +
    " " +
    (wrong === 1 ? "fallo" : "fallos")
  );
}
export function CommonTests({ specific = false }: { specific?: boolean }) {
  const key = specific ? "ope-specific-scores-v1" : "ope-common-scores-v1";
  const table = specific ? "specific_exam_scores" : "common_exam_scores";
  const total = specific ? 20 : 50;
  const size = specific ? 50 : 20;
  const [retrying, setRetrying] = useState(false);
  const [original, setOriginal] = useState<Question[]>([]);
  const grade = (correct: number) =>
    ((10 * correct) / size).toLocaleString("es-ES") + " / 10";
  const title = (id: number) => (id ? "Examen " + id : "Examen aleatorio");
  function read(): Results {
    try {
      return JSON.parse(localStorage.getItem(key) || "{}") ?? {};
    } catch {
      return {};
    }
  }

  const [results, setResults] = useState(read);
  const [status, setStatus] = useState("");
  const [onlyPending, setPending] = useState(false);
  const [id, setId] = useState(0);
  const [items, setItems] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [finished, setFinished] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const top = useRef<HTMLElement>(null);
  const running = useRef(false);
  const dirty = useRef(false);
  async function refresh() {
    if (running.current) {
      dirty.current = true;
      return;
    }
    running.current = true;
    try {
      setStatus("Sincronizando…");
      const client = await cloud;
      if (!client) throw Error();
      const { data, error } = await client.from(table).select("*");
      if (error) throw error;
      const local = read();
      const remote: Results = Object.fromEntries(
        data.map((row) => [row.exam, row]),
      );
      for (const row of Object.values(remote)) {
        if (!local[row.exam] || row.updated > local[row.exam].updated)
          local[row.exam] = row;
      }
      localStorage.setItem(key, JSON.stringify(local));
      setResults(local);
      const changes = Object.values(local).filter(
        (row) => row.updated > (remote[row.exam]?.updated ?? 0),
      );
      if (changes.length) {
        const { error } = await client.from(table).upsert(changes);
        if (error) throw error;
      }
      setStatus("Notas sincronizadas");
    } catch {
      setStatus("Sin sincronizar · Se reintentará al recuperar la conexión");
    } finally {
      running.current = false;
      if (dirty.current) {
        dirty.current = false;
        void refresh();
      }
    }
  }
  useEffect(() => {
    void refresh();
    const retry = () => void refresh();
    window.addEventListener("online", retry);
    window.addEventListener("focus", retry);
    return () => {
      window.removeEventListener("online", retry);
      window.removeEventListener("focus", retry);
    };
  }, []);
  function reset(number?: number) {
    setId(number ?? 0);
    const list =
      number === undefined
        ? []
        : (specific ? specificExam : exam)(number ? number - 1 : null);
    setOriginal(list);
    setRetrying(false);
    setItems(list);
    setAnswers({});
    setFinished(false);
    setConfirm(false);
    top.current?.scrollIntoView();
  }
  const { correct, wrong, blank } = score(items, answers);
  function finish() {
    if (blank && !confirm) {
      setConfirm(true);
      return;
    }
    if (retrying) {
      setFinished(true);
      top.current?.scrollIntoView();
      return;
    }
    const updated = {
      ...read(),
      [id]: { exam: id, correct, wrong, updated: Date.now() },
    };
    setResults(updated);
    setFinished(true);
    top.current?.scrollIntoView();
    try {
      localStorage.setItem(key, JSON.stringify(updated));
      void refresh();
    } catch {
      setStatus("No se pudo guardar la nota en este dispositivo");
    }
  }
  const ids = Array.from({ length: total }, (_, i) => i + 1);
  const count = ids.filter((n) => results[n]).length;
  return (
    <section ref={top} className="space-y-4">
      <header className="rounded-3xl bg-[#103c40] text-white p-6">
        <p className="text-teal-200 text-sm">MEDICINA INTENSIVA · SAS</p>
        <h1 className="text-2xl font-semibold my-2">
          {items.length
            ? retrying
              ? "Repaso de fallos"
              : title(id)
            : specific
              ? "Test de temario específico"
              : "Test de temario común"}
        </h1>
        {finished ? (
          <div role="status">
            <p className="text-3xl font-semibold">
              {retrying
                ? ((10 * correct) / items.length).toLocaleString("es-ES", {
                    maximumFractionDigits: 2,
                  }) + " / 10"
                : grade(correct)}
            </p>
            <p>
              {summary({ correct, wrong })} · {blank} en blanco
            </p>
          </div>
        ) : items.length ? (
          <p>
            {items.length} {items.length === 1 ? "pregunta" : "preguntas"} · Una
            respuesta por pregunta
          </p>
        ) : (
          <>
            <p>
              1.000 preguntas · {size} por examen{!specific && " · 2 por tema"}
            </p>
            <progress
              className="w-full accent-teal-300 mt-4"
              value={count}
              max={total}
            />
            <p>
              {count} de {total} exámenes completados
            </p>
          </>
        )}
      </header>
      {(!items.length || (finished && !retrying)) && (
        <p className="text-sm">
          Progreso compartido sin cuenta. Se guarda la última nota de cada
          examen. Cada acierto suma {specific ? "0,2" : "0,5"} puntos. Los
          errores y las preguntas en blanco no restan.
          <span className="block text-teal-800 mt-1">{status}</span>
        </p>
      )}
      {!items.length ? (
        <>
          <div className="flex flex-wrap gap-2">
            <button className="add" onClick={() => reset(0)}>
              Examen aleatorio
            </button>
            <button
              aria-pressed={onlyPending}
              onClick={() => setPending(!onlyPending)}
            >
              {onlyPending ? "Ver todos" : "Solo pendientes"}
            </button>
          </div>
          {results[0] && <p>Último aleatorio · {grade(results[0].correct)}</p>}
          {onlyPending && count === total && (
            <p>Has completado todos los exámenes.</p>
          )}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {ids
              .filter((n) => !onlyPending || !results[n])
              .map((n) => (
                <button
                  key={n}
                  className="flex-col items-start! gap-1! text-left"
                  onClick={() => reset(n)}
                >
                  <strong>{title(n)}</strong>
                  {results[n] ? (
                    <>
                      <span className="text-teal-700 text-sm">
                        ✓ Hecho · {grade(results[n].correct)}
                      </span>
                      <small>{summary(results[n])}</small>
                    </>
                  ) : (
                    <span className="text-slate-500 text-sm">Pendiente</span>
                  )}
                </button>
              ))}
          </div>
          {specific ? (
            <p className="text-sm">
              Simulacros de práctica independientes. Cada examen combina 40
              preguntas de casos y 10 de cálculo. Los casos se retoman cada
              cuatro exámenes con un objetivo distinto. El repaso de fallos no
              cambia la nota.
            </p>
          ) : (
            <p className="text-sm">
              Simulacros de práctica independientes. Algunos conceptos se
              repasan en ambos sentidos. Consulta las fuentes de los{" "}
              <a className="underline" href="#/resumenes">
                resúmenes
              </a>{" "}
              para tu convocatoria.
            </p>
          )}
        </>
      ) : (
        <>
          {finished ? (
            <div className="flex flex-wrap gap-2">
              <button className="add" onClick={() => reset()}>
                Ver exámenes
              </button>
              <button
                onClick={() => {
                  setItems(original);
                  setAnswers({});
                  setRetrying(false);
                  setFinished(false);
                  setConfirm(false);
                  top.current?.scrollIntoView();
                }}
              >
                Repetir examen
              </button>
              {specific && wrong > 0 && (
                <button
                  onClick={() => {
                    setItems(
                      items.filter(
                        (q, i) => answers[i] && answers[i] !== q.answer,
                      ),
                    );
                    setRetrying(true);
                    setAnswers({});
                    setConfirm(false);
                    setFinished(false);
                    top.current?.scrollIntoView();
                  }}
                >
                  Repasar fallos ({wrong})
                </button>
              )}
            </div>
          ) : (
            <div className="sticky top-0 bg-[#f5f7f6] py-2 flex items-center justify-between z-10">
              <span>
                {items.length - blank} de {items.length} respondidas
              </span>
              <button
                onClick={() => {
                  if (
                    blank === items.length ||
                    window.confirm("¿Salir sin guardar las respuestas?")
                  )
                    reset();
                }}
              >
                Salir
              </button>
            </div>
          )}
          {items.map((q, i) => (
            <fieldset
              key={q.prompt}
              className="bg-white rounded-2xl p-4 space-y-2"
              aria-label={"Pregunta " + (i + 1)}
            >
              <p className="text-sm text-teal-700">
                {i + 1} / {items.length} · {specific ? "" : "Tema "}
                {q.topic}
              </p>
              <p className="font-semibold">{q.prompt}</p>
              {q.options.map((option) => {
                const selected = answers[i] === option;
                const right = finished && option === q.answer;
                return (
                  <label
                    key={option}
                    className={
                      "flex items-center gap-3 rounded-xl border p-3 " +
                      (right
                        ? "bg-teal-50 border-teal-600"
                        : selected
                          ? finished
                            ? "bg-red-50 border-red-500"
                            : "bg-teal-50 border-teal-600"
                          : "border-slate-200")
                    }
                  >
                    <input
                      type="radio"
                      name={"q" + i}
                      disabled={finished}
                      checked={selected}
                      onChange={() => {
                        setConfirm(false);
                        setAnswers({ ...answers, [i]: option });
                      }}
                    />
                    <span>
                      {right && "✓ "}
                      {option}
                    </span>
                  </label>
                );
              })}
              {finished ? (
                <p className="text-sm">
                  {!answers[i]
                    ? "En blanco"
                    : answers[i] === q.answer
                      ? "Acierto"
                      : "Fallo"}{" "}
                  · Correcta: {q.answer}
                  {q.explanation && (
                    <span className="block my-2">{q.explanation}</span>
                  )}
                  {q.reference && (
                    <a
                      href={q.reference.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline text-teal-800"
                    >
                      {q.reference.source} · {q.reference.title} ↗
                    </a>
                  )}
                </p>
              ) : (
                answers[i] && (
                  <button
                    onClick={() => {
                      const next = { ...answers };
                      delete next[i];
                      setAnswers(next);
                      setConfirm(false);
                    }}
                  >
                    Dejar en blanco
                  </button>
                )
              )}
            </fieldset>
          ))}
          {finished ? (
            <button onClick={() => reset()}>Ver exámenes</button>
          ) : (
            <>
              {confirm && (
                <p>
                  {blank === 1
                    ? "Queda 1 pregunta en blanco."
                    : "Quedan " + blank + " preguntas en blanco."}{" "}
                  Puedes revisar el examen o confirmar la entrega.
                </p>
              )}
              <button className="add w-full justify-center" onClick={finish}>
                {confirm ? "Confirmar entrega" : "Finalizar examen"}
              </button>
            </>
          )}
        </>
      )}
    </section>
  );
}
