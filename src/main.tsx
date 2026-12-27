import { CommonTopics } from "./CommonTopicsView";
import { Guides } from "./GuidesView";
import { progress } from "./progress";
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { useLiveQuery } from "dexie-react-hooks";
import {
  Activity,
  CalendarDays,
  ListChecks,
  NotebookText,
  BookOpen,
  Check,
  Plus,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
} from "lucide-react";
import { tasks, cloud, sync } from "./data";
import "./style.css";

const sections = [
  { id: "agenda", title: "Agenda", icon: CalendarDays },
  { id: "test", title: "Test de temario común", icon: ListChecks },
  { id: "resumenes", title: "Resúmenes de temario común", icon: NotebookText },
  { id: "guias", title: "Guías", icon: BookOpen },
];
function App() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const change = () => setHash(location.hash);
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  const current =
    sections.find((section) => hash === "#/" + section.id) ?? sections[0];
  const Icon = current.icon;

  const [date, setDate] = useState(new Date());
  const [owner, setOwner] = useState("local");
  const email = "isma.tejeiro@gmail.com";
  const [loginMessage, setLoginMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const day = date.toLocaleDateString("sv-SE");
  const list =
    useLiveQuery(
      () =>
        tasks
          .where({ owner })
          .filter((t) => t.day === day)
          .sortBy("title"),
      [owner, day],
    ) ?? [];
  const done = list.filter((t) => t.done).length;
  useEffect(() => {
    cloud?.then((client) =>
      client.auth.onAuthStateChange((_, session) => {
        setOwner(
          session?.user.email?.toLowerCase() === email
            ? session.user.id
            : "local",
        );
      }),
    );
  }, []);
  async function refresh() {
    if (owner === "local") return;
    try {
      setStatus("Sincronizando…");
      await tasks.where({ owner: "local" }).modify({ owner });
      await sync(owner);
      setStatus("Sincronizado");
    } catch {
      setStatus("Sincronización pendiente");
    }
  }
  useEffect(() => {
    setStatus("");
    void refresh();
    if (owner === "local") return;
    const visibleRefresh = () => {
      if (!document.hidden) void refresh();
    };
    const timer = window.setInterval(visibleRefresh, 30000);
    document.addEventListener("visibilitychange", visibleRefresh);
    window.addEventListener("online", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", visibleRefresh);
      window.removeEventListener("online", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, [owner]);
  return (
    <main className="mx-auto max-w-3xl px-5 py-8">
      <header className="flex items-center gap-3 mb-8">
        <Activity size={34} color="#087e74" />
        <strong>OPE 2027</strong> · Medicina Intensiva
      </header>
      <nav
        aria-label="Menú principal"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6"
      >
        {sections.map(({ id, title, icon: ItemIcon }) => (
          <a
            key={id}
            href={"#/" + id}
            aria-current={current.id === id ? "page" : undefined}
            className="flex flex-col items-center justify-center text-center rounded-2xl border border-[#dce5e3] bg-white hover:border-teal-700 aria-[current=page]:bg-teal-700 aria-[current=page]:text-white focus-visible:outline-2 focus-visible:outline-offset-2 gap-2 py-3 px-2 text-sm font-medium"
          >
            <ItemIcon aria-hidden="true" size={22} />
            {title}
          </a>
        ))}
      </nav>
      {current.id === "guias" ? (
        <Guides />
      ) : current.id === "resumenes" ? (
        <CommonTopics />
      ) : (
        current.id !== "agenda" && (
          <section
            aria-live="polite"
            className="rounded-3xl bg-white text-center px-5 py-12"
          >
            <Icon
              aria-hidden="true"
              size={42}
              className="mx-auto text-teal-700"
            />
            <h1 className="text-2xl font-semibold mt-5">{current.title}</h1>
            <p className="mt-2 text-slate-600">
              Todavía no hay contenido en este apartado.
            </p>
          </section>
        )
      )}
      <div hidden={current.id !== "agenda"}>
        <section className="bg-[#103c40] text-white rounded-3xl p-7 flex justify-between items-center">
          <div>
            <p className="text-teal-200 text-sm">PLAN DE ESTUDIO</p>
            <h1 className="text-3xl font-semibold my-2">Mi jornada</h1>
            <p>
              {done} de {list.length} actividades completadas
            </p>
          </div>
          <div
            className="rounded-full p-2"
            style={{
              background:
                "conic-gradient(#84efd2 " +
                progress(done, list.length) +
                "%,#31565a 0)",
            }}
          >
            <b className="grid place-items-center rounded-full bg-[#103c40] size-16">
              {progress(done, list.length)}%
            </b>
          </div>
        </section>
        <div className="flex items-center justify-between my-6">
          <button
            aria-label="Anterior"
            onClick={() =>
              setDate(
                new Date(
                  date.getFullYear(),
                  date.getMonth(),
                  date.getDate() - 1,
                ),
              )
            }
          >
            <ChevronLeft />
          </button>
          <input
            aria-label="Fecha"
            type="date"
            value={day}
            onChange={(e) =>
              e.target.value && setDate(new Date(e.target.value + "T12:00"))
            }
          />
          <button
            aria-label="Siguiente"
            onClick={() =>
              setDate(
                new Date(
                  date.getFullYear(),
                  date.getMonth(),
                  date.getDate() + 1,
                ),
              )
            }
          >
            <ChevronRight />
          </button>
        </div>
        <form
          className="flex flex-wrap gap-2"
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const title = form.activity.value.trim();
            if (!title) return;
            await tasks.add({
              owner,
              id: crypto.randomUUID(),
              title,
              day,
              kind: form.kind.value,
              done: false,
              updated: Date.now(),
            });
            form.reset();
            void refresh();
          }}
        >
          <input
            className="grow w-full sm:w-auto"
            name="activity"
            placeholder="¿Qué vas a estudiar?"
            required
          />
          <select className="grow" name="kind">
            {[
              "Tema",
              "Repaso",
              "Simulacro",
              "Guía clínica",
              "Entrenamiento",
            ].map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
          <button className="add">
            <Plus /> Añadir
          </button>
        </form>
        {list.length === 0 && (
          <div className="text-center py-14 text-slate-500">
            <ClipboardList className="mx-auto mb-3" />
            Sin actividades para este día
          </div>
        )}
        {list.map((t) => (
          <button
            key={t.id}
            aria-pressed={t.done}
            className="w-full mt-3 text-left"
            onClick={async () => {
              await tasks.update(t.id, { done: !t.done, updated: Date.now() });
              void refresh();
            }}
          >
            <span className="size-6 border rounded-full shrink-0">
              {t.done && <Check size={20} />}
            </span>
            <span className={t.done ? "line-through" : ""}>{t.title}</span>
            <small className="ml-auto">{t.kind}</small>
          </button>
        ))}
      </div>
      <footer className="mt-8 text-sm text-slate-600">
        {owner === "local" ? "Datos guardados solo en este navegador" : status}
        {owner !== "local" && (
          <div>
            <p>{email}</p>
            <button className="block mt-3 underline" onClick={refresh}>
              Sincronizar ahora
            </button>
          </div>
        )}
        {cloud && (
          <button
            className="block mt-3 underline"
            onClick={async () => {
              const client = await cloud;
              if (owner !== "local") {
                setLoginMessage("");
                await client?.auth.signOut({ scope: "local" });
                return;
              }
              setSending(true);
              try {
                const result = await client?.auth.signInWithOtp({
                  email,
                  options: { emailRedirectTo: location.origin + "/ope/" },
                });
                setLoginMessage(
                  result?.error?.message ??
                    "Abre el enlace de tu correo en este navegador para activar la sincronización.",
                );
              } finally {
                setSending(false);
              }
            }}
            disabled={sending}
          >
            {owner === "local"
              ? sending
                ? "Enviando…"
                : "Enviar enlace a mi correo"
              : "Cerrar sesión en este dispositivo"}
          </button>
        )}
        {owner === "local" && (
          <p aria-live="polite">
            {loginMessage ||
              "Al verificar tu cuenta se sincronizarán también las actividades locales."}
          </p>
        )}
      </footer>
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
