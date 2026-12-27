import { useEffect, useState } from "react";
import { Link } from "react-router";
import { api } from "../../api/client";
import GoldArt from "../../components/GoldArt";
import Toast from "../../components/Toast";
import StudentLayout from "./StudentLayout";

const filters = {
  All: () => true,
  Enrolled: (c) => c.enrolled,
  Available: (c) => !c.enrolled,
};

export default function Courses() {
  const [courses, setCourses] = useState(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(null);
  const fail = (e) => setError(e.message);

  useEffect(() => { api("/courses").then(setCourses).catch(fail); }, []);

  const enrol = async (course) => {
    setBusy(course.id);
    setError("");
    try {
      await api(`/courses/${course.id}/enroll`, { method: "POST" });
      setCourses((list) => list.map((c) => (c.id === course.id ? { ...c, enrolled: true } : c)));
      setSuccess(`Enrolled in ${course.title}`);
    } catch (e) { fail(e); }
    setBusy(null);
  };

  const q = query.trim().toLowerCase();
  const shown = courses?.filter((c) => filters[filter](c) && `${c.title} ${c.description}`.toLowerCase().includes(q));

  return (
    <StudentLayout>
      <Toast text={success} onClose={() => setSuccess("")} />
      <section className="relative overflow-hidden rounded-3xl bg-navy p-6 text-cream md:p-10">
        <GoldArt />
        <div className="relative z-10 max-w-md">
          <h1 className="text-3xl font-bold">Find your next course</h1>
          <p className="mt-2 text-sm">Enrol, finish chapters and earn Study Points.</p>
          {courses && (
            <p className="mt-4 inline-block rounded-full border border-gold/40 bg-navy-deep px-4 py-1.5 text-xs font-semibold text-gold-light">
              {courses.filter((c) => c.enrolled).length} enrolled · {courses.length} published
            </p>
          )}
        </div>
      </section>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input type="search" aria-label="Search courses" placeholder="Search courses..." value={query} onChange={(e) => setQuery(e.target.value)}
          className="flex-1 rounded-xl border border-gold/35 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy/20" />
        <div className="flex gap-1 self-start rounded-xl border border-gold/25 bg-white p-1">
          {Object.keys(filters).map((f) => (
            <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
              className={`rounded-lg px-4 py-1.5 text-xs font-semibold ${filter === f ? "bg-navy text-white" : "text-navy"}`}>{f}</button>
          ))}
        </div>
      </div>

      {error && <p role="alert" className="text-sm font-semibold text-red-700">{error}</p>}
      {!courses && !error && <p className="text-sm">Loading courses...</p>}
      {shown?.length === 0 && <p className="rounded-2xl bg-white p-10 text-center text-sm">No courses found.</p>}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {shown?.map((c) => (
          <article key={c.id} className="flex flex-col overflow-hidden rounded-2xl border border-gold/25 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none">
            <div className="flex h-24 items-end justify-between bg-linear-to-br from-navy to-navy-deep p-4">
              <span className="text-4xl font-bold text-gold">{c.title[0].toUpperCase()}</span>
              {c.enrolled && <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold text-navy-deep">Enrolled</span>}
            </div>
            <div className="flex flex-1 flex-col gap-3 p-5">
              <h2 className="font-bold text-navy">{c.title}</h2>
              <p className="line-clamp-3 text-sm">{c.description}</p>
              <p className="mt-auto text-xs font-semibold">{c._count.chapters} {c._count.chapters === 1 ? "chapter" : "chapters"}</p>
              {c.enrolled ? (
                <Link to={`/courses/${c.id}`} className="rounded-lg bg-navy py-2.5 text-center text-sm font-semibold text-white hover:bg-navy-dark">Open course</Link>
              ) : (
                <button onClick={() => enrol(c)} disabled={busy === c.id} className="rounded-lg border border-navy py-2.5 text-sm font-semibold text-navy hover:bg-navy hover:text-white disabled:opacity-60">
                  {busy === c.id ? "Enrolling..." : "Enrol"}
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </StudentLayout>
  );
}
