import { useEffect, useState } from "react";
import { api } from "../../api/client";
import GoldArt from "../../components/GoldArt";
import StudentLayout from "./StudentLayout";

const empty = { title: "", deadline: "" };
const filters = { All: () => true, Pending: (t) => !t.isDone, Done: (t) => t.isDone };
const localTime = (iso) => {
  const d = new Date(iso);
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};

export default function Tasks() {
  const [tasks, setTasks] = useState(null);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [original, setOriginal] = useState(""); // deadline before editing
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");
  const fail = (e) => setError(e.message);
  const load = () => api("/tasks").then(setTasks).catch(fail);
  useEffect(() => { load(); }, []);

  const run = async (path, method, body) => {
    setError("");
    try {
      await api(path, { method, body });
      await load();
      return true;
    } catch (e) { fail(e); }
  };

  const reset = () => { setForm(empty); setEditId(null); setOriginal(""); };
  const changed = !editId || form.deadline !== original;
  const save = async (e) => {
    e.preventDefault();
    const body = { title: form.title };
    if (changed) body.deadline = new Date(form.deadline).toISOString();
    if (await run(editId ? `/tasks/${editId}` : "/tasks", editId ? "PATCH" : "POST", body)) reset();
  };

  const input = "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm";

  return (
    <StudentLayout>
      <header className="relative overflow-hidden rounded-3xl bg-navy p-6 text-cream md:p-8">
        <GoldArt />
        <div className="relative z-10 max-w-sm">
          <h1 className="text-3xl font-bold">My Tasks</h1>
          <p className="mt-1 text-sm">Your personal to-dos. These earn no Study Points.</p>
          {tasks && (
            <>
              <p className="mt-4 text-xs font-semibold text-gold-light">{tasks.filter((t) => t.isDone).length} of {tasks.length} done</p>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-navy-deep">
                <div className="h-full rounded-full bg-gold transition-all duration-500" style={{ width: `${tasks.length ? (tasks.filter((t) => t.isDone).length / tasks.length) * 100 : 0}%` }} />
              </div>
            </>
          )}
        </div>
      </header>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

      <form onSubmit={save} className="flex flex-wrap gap-3 rounded-2xl border border-gold/25 bg-white p-4">
        <input className={`${input} flex-1`} required aria-label="Task title" placeholder="What do you need to do?" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input className={input} required type="datetime-local" min={changed ? localTime(new Date()) : undefined} aria-label="Deadline" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} />
        <button className="rounded-lg bg-navy px-5 py-2 text-sm font-semibold text-white">{editId ? "Update" : "Add"}</button>
        {editId && <button type="button" onClick={reset} className="text-sm">Cancel</button>}
      </form>

      <div className="flex w-fit gap-1 rounded-xl border border-gold/25 bg-white p-1">
        {Object.keys(filters).map((f) => (
          <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f} className={`rounded-lg px-4 py-1.5 text-xs font-semibold ${filter === f ? "bg-navy text-white" : "text-navy"}`}>{f}</button>
        ))}
      </div>

      <ul className="space-y-3">
        {tasks?.filter(filters[filter]).map((t) => (
          <li key={t.id} className="flex items-center gap-3 rounded-2xl border border-gold/25 bg-white p-4">
            <input type="checkbox" className="h-5 w-5 accent-navy" aria-label={`Done: ${t.title}`} checked={t.isDone} onChange={() => run(`/tasks/${t.id}`, "PATCH", { isDone: !t.isDone })} />
            <span className="flex-1">
              <span className={`block font-semibold ${t.isDone ? "line-through opacity-60" : "text-navy"}`}>{t.title}</span>
              <span className={`text-xs ${!t.isDone && new Date(t.deadline) < new Date() ? "font-semibold text-red-700" : ""}`}>{new Date(t.deadline).toLocaleString()}</span>
            </span>
            <button onClick={() => { setEditId(t.id); setOriginal(localTime(t.deadline)); setForm({ title: t.title, deadline: localTime(t.deadline) }); }} className="text-sm font-semibold text-navy">Edit</button>
            <button onClick={() => window.confirm("Delete this task?") && run(`/tasks/${t.id}`, "DELETE")} className="text-sm font-semibold text-red-700">Delete</button>
          </li>
        ))}
      </ul>
      {tasks?.filter(filters[filter]).length === 0 && <p className="rounded-2xl bg-white p-8 text-center text-sm">Nothing here.</p>}
    </StudentLayout>
  );
}