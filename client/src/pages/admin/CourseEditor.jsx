import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router";
import { api } from "../../api/client";
import AdminLayout from "./AdminLayout";
import Toast from "../../components/Toast";

const input = "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm";
const button = "rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white";
const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const localTime = (iso) => {
  const d = new Date(iso);
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};

const tabs = {
  chapters: {
    empty: { title: "", position: "" },
    fields: [["title", "text", "Chapter title"], ["position", "number", "Position"]],
    label: (x) => `${x.position}. ${x.title}`,
    toBody: (f) => ({ title: f.title, position: Number(f.position) }),
    toForm: (x) => ({ title: x.title, position: x.position }),
  },
  assignments: {
    empty: { title: "", deadline: "" },
    fields: [["title", "text", "Assignment title"], ["deadline", "datetime-local", "Deadline"]],
    label: (x) => `${x.title} (due ${new Date(x.deadline).toLocaleString()})`,
    toBody: (f) => ({ title: f.title, deadline: new Date(f.deadline).toISOString() }),
    toForm: (x) => ({ title: x.title, deadline: localTime(x.deadline) }),
  },
  timings: {
    empty: { day: "1", startTime: "", endTime: "" },
    fields: [["day", "day", "Day"], ["startTime", "time", "Start"], ["endTime", "time", "End"]],
    label: (x) => `${days[x.day - 1]}, ${x.startTime} to ${x.endTime}`,
    toBody: (f) => ({ ...f, day: Number(f.day) }),
    toForm: (x) => ({ day: String(x.day), startTime: x.startTime, endTime: x.endTime }),
  },
};

function Items({ name, courseId, items, reload, fail }) {
  const tab = tabs[name];
  const [form, setForm] = useState(tab.empty);
  const [editId, setEditId] = useState(null);
  const reset = () => { setForm(tab.empty); setEditId(null); };

  const save = async (e) => {
    e.preventDefault();
    try {
      await api(editId ? `/admin/${name}/${editId}` : `/admin/courses/${courseId}/${name}`, {
        method: editId ? "PATCH" : "POST",
        body: tab.toBody(form),
      });
      reset();
      reload();
    } catch (err) { fail(err); }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this item?")) return;
    await api(`/admin/${name}/${id}`, { method: "DELETE" }).then(() => { reset(); reload(); }).catch(fail);
  };

  return (
    <div className="space-y-4">
      <form onSubmit={save} className="flex flex-wrap items-end gap-3 rounded-2xl border border-gold/25 bg-white p-4">
        {tab.fields.map(([key, type, label]) => {
          const props = { className: input, required: true, value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) };
          return (
            <label key={key} className="flex flex-col gap-1 text-xs font-semibold">
              {label}
              {type === "day" ? (
                <select {...props}>{days.map((d, i) => <option key={d} value={i + 1}>{d}</option>)}</select>
              ) : (
                <input {...props} type={type} min={type === "number" ? 1 : undefined} />
              )}
            </label>
          );
        })}
        <button className={button}>{editId ? "Update" : "Add"}</button>
        {editId && <button type="button" onClick={reset} className="text-sm">Cancel</button>}
      </form>
      <ul className="divide-y divide-gold/20 rounded-2xl border border-gold/25 bg-white">
        {items.map((x) => (
          <li key={x.id} className="flex items-center justify-between gap-3 p-4 text-sm">
            <span>{tab.label(x)}</span>
            <span className="whitespace-nowrap">
              <button onClick={() => { setEditId(x.id); setForm(tab.toForm(x)); }} className="mr-4 font-semibold text-navy">Edit</button>
              <button onClick={() => remove(x.id)} className="font-semibold text-red-700">Delete</button>
            </span>
          </li>
        ))}
        {items.length === 0 && <li className="p-6 text-center text-sm">Nothing added yet.</li>}
      </ul>
    </div>
  );
}

export default function CourseEditor() {
  const { id } = useParams();
  const location = useLocation();
  const [success, setSuccess] = useState(location.state?.success || "");
  const [course, setCourse] = useState(null);
  const [details, setDetails] = useState({ title: "", description: "" });
  const [tab, setTab] = useState("chapters");
  const [message, setMessage] = useState("");
  const fail = (e) => setMessage(e.message);

  const load = () =>
    api(`/admin/courses/${id}`)
      .then((c) => { setCourse(c); setMessage(""); setSuccess("Course updated"); })
      .catch(fail);

  useEffect(() => {
    api(`/admin/courses/${id}`)
      .then((c) => { setCourse(c); setDetails({ title: c.title, description: c.description }); })
      .catch(fail);
  }, [id]);

  const saveDetails = async (e) => {
    e.preventDefault();
    await api(`/admin/courses/${id}`, { method: "PATCH", body: details })
      .then(() => { setMessage(""); setSuccess("Changes saved"); })
      .catch(fail);
  };

  return (
    <AdminLayout>
      <Toast text={success} onClose={() => setSuccess("")} />
      <Link to="/admin" className="inline-block text-sm font-semibold text-navy">← Back to courses</Link>
      {message && <p role="alert" className="text-sm font-semibold text-red-700">{message}</p>}
      {course && (
        <>
          <form onSubmit={saveDetails} className="space-y-3 rounded-2xl border border-gold/25 bg-white p-5">
            <input className={`${input} w-full text-lg font-bold`} required value={details.title} onChange={(e) => setDetails({ ...details, title: e.target.value })} />
            <textarea className={`${input} w-full`} required value={details.description} onChange={(e) => setDetails({ ...details, description: e.target.value })} />
            <button className={button}>Save details</button>
          </form>
          <div className="flex gap-2">
            {Object.keys(tabs).map((name) => (
              <button key={name} onClick={() => setTab(name)} className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize ${tab === name ? "bg-navy text-white" : "bg-white text-navy"}`}>
                {name}
              </button>
            ))}
          </div>
          <Items key={tab} name={tab} courseId={id} reload={load} fail={fail}
            items={tab === "chapters" ? course.chapters : course[tab]} />
        </>
      )}
    </AdminLayout>
  );
}