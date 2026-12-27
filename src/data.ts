import Dexie, { type Table } from "dexie";
export type Task = {
  id: string;
  title: string;
  day: string;
  kind: string;
  done: boolean;
  updated: number;
  owner: string;
};
const db = new Dexie("ope-2027");
db.version(1).stores({ tasks: "id,owner" });
export const tasks: Table<Task, string> = db.table("tasks");
const { VITE_SUPABASE_URL: url, VITE_SUPABASE_PUBLISHABLE_KEY: key } =
  import.meta.env;
export const cloud =
  url && key
    ? import("@supabase/supabase-js").then(({ createClient }) =>
        createClient(url, key),
      )
    : null;

export async function sync(owner: string) {
  const client = await cloud;
  if (!client || owner === "local") return;
  const { data, error } = await client
    .from("tasks")
    .select("*")
    .eq("owner", owner)
    .order("id");
  if (error) throw error;
  await db.transaction("rw", tasks, async () => {
    for (const remote of data) {
      const here = await tasks.get(remote.id);
      if (!here || here.updated < remote.updated) await tasks.put(remote);
    }
  });
  const rows = await tasks.where({ owner }).toArray();
  if (rows.length) {
    const { error } = await client.from("tasks").upsert(rows);
    if (error) throw error;
  }
}
