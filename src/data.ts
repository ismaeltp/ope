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
const {
  VITE_SUPABASE_URL: configuredUrl,
  VITE_SUPABASE_PUBLISHABLE_KEY: configuredKey,
} = import.meta.env;
const url = configuredUrl || "https://dvektrgbzwdaisayiede.supabase.co";
const key = configuredUrl
  ? configuredKey
  : "sb_publishable_kO9gMTgTA8bunvchGZXq3A_PRTvUwLF";
const cloud =
  url && key
    ? import("@supabase/supabase-js").then(({ createClient }) =>
        createClient(url, key, {
          auth: {
            persistSession: false,
            autoRefreshToken: false,
            detectSessionInUrl: false,
          },
        }),
      )
    : null;

export async function sync(owner: string) {
  const client = await cloud;
  if (!client) throw new Error("Falta configurar Supabase");
  const versions = new Map<string, number>();
  let cursor = "";
  while (true) {
    let query = client
      .from("shared_tasks")
      .select("*")
      .eq("owner", owner)
      .order("id")
      .limit(500);
    if (cursor) query = query.gt("id", cursor);
    const { data, error } = await query;
    if (error) throw error;
    if (!data.length) break;
    await db.transaction("rw", tasks, async () => {
      const existing = await tasks.bulkGet(data.map((row) => row.id));
      const newer = data.filter((remote, i) => {
        versions.set(remote.id, remote.updated);
        const here = existing[i];
        return !here || here.updated < remote.updated;
      });
      if (newer.length) await tasks.bulkPut(newer);
    });
    cursor = data[data.length - 1].id;
    if (data.length < 500) break;
  }
  const rows = await tasks
    .where({ owner })
    .filter((row) => row.updated > (versions.get(row.id) ?? -1))
    .toArray();
  for (let i = 0; i < rows.length; i += 500) {
    const { error } = await client
      .from("shared_tasks")
      .upsert(rows.slice(i, i + 500));
    if (error) throw error;
  }
}
