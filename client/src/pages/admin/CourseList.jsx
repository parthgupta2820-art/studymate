import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { api } from "../../api/client";
import AdminLayout from "./AdminLayout";

const input = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm";

export default function CourseList() {
  const [courses, setCourses] = useState(null);
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const fail = (e) => setError(e.message);
  const load = () => api("/admin/courses").then(setCourses).catch(fail);
  useEffect(() => { load(); }, []);

  const create = async (e) => {
    e.preventDefault();
    try {
      const course = await api("/admin/courses", { method: "POST", body: form });
      navigate(`/admin/courses/${course.id}`, { state: { success: "Course created successfully" } });
    } catch (err) { fail(err); }
  };

  const remove = async (c) => {
    if (!window.confirm(`Delete "${c.title}" and everything in it?`)) return;
    await api(`/admin/courses/${c.id}`, { method: "DELETE" }).then(load).catch(fail);
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-navy">Courses</h1>
        <button onClick={() => setForm(form ? null : { title: "", description: "" })} className="rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white">
          {form ? "Cancel" : "Create course"}
        </button>
      </div>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      {form && (
        <form onSubmit={create} className="space-y-3 rounded-2xl border border-gold/25 bg-white p-5">
          <input className={input} placeholder="Course title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <textarea className={input} placeholder="Description" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <button className="rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white">Save</button>
        </form>
      )}
      <div className="overflow-x-auto rounded-2xl border border-gold/25 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="text-navy"><tr><th className="p-4">Course title</th><th className="p-4">Chapters</th><th className="p-4 text-right">Actions</th></tr></thead>
          <tbody>
            {courses?.map((c) => (
              <tr key={c.id} className="border-t border-gold/20">
                <td className="p-4 font-semibold">{c.title}</td>
                <td className="p-4">{c._count.chapters}</td>
                <td className="whitespace-nowrap p-4 text-right">
                  <Link to={`/admin/courses/${c.id}`} className="mr-4 font-semibold text-navy">Edit</Link>
                  <button onClick={() => remove(c)} className="font-semibold text-red-700">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {courses?.length === 0 && <p className="p-8 text-center text-sm">No courses yet.</p>}
      </div>
    </AdminLayout>
  );
}