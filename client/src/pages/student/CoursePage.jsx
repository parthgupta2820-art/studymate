import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { api } from "../../api/client";
import GoldArt from "../../components/GoldArt";
import StudentLayout from "./StudentLayout";

const card = "flex items-center gap-4 rounded-2xl border border-gold/25 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:transform-none";

function dueLabel(deadline) {
  const left = new Date(deadline) - Date.now();
  if (left < 0) return ["Past due", "bg-red-50 text-red-700"];
  const days = Math.ceil(left / 86400000);
  return [days === 1 ? "Due within a day" : `${days} days left`, days <= 3 ? "bg-gold/25 text-navy" : "bg-cream text-navy"];
}

export default function CoursePage() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("chapters");

  useEffect(() => {
    api(`/courses/${id}`).then(setCourse).catch((e) => setError(e.message));
  }, [id]);

  const items = course ? course[tab] : [];

  return (
    <StudentLayout>
      <Link to="/courses" className="inline-block text-sm font-semibold text-navy">← Back to courses</Link>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      {!course && !error && <div className="h-48 animate-pulse rounded-3xl bg-navy/15" />}

      {course && (
        <>
          <header className="relative overflow-hidden rounded-3xl bg-navy p-6 text-cream md:p-10">
            <GoldArt />
            <div className="relative z-10 max-w-lg">
              <h1 className="text-3xl font-bold">{course.title}</h1>
              <p className="mt-2 text-sm">{course.description}</p>
              <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-gold-light">
                {[`Chapters: ${course.chapters.length}`, `Assignments: ${course.assignments.length}`].map((t) => (
                  <span key={t} className="rounded-full border border-gold/40 bg-navy-deep px-4 py-1.5">{t}</span>
                ))}
              </div>
            </div>
          </header>

          <div className="flex w-fit gap-1 rounded-xl border border-gold/25 bg-white p-1">
            {["chapters", "assignments"].map((t) => (
              <button key={t} onClick={() => setTab(t)} aria-pressed={tab === t}
                className={`rounded-lg px-5 py-2 text-sm font-semibold capitalize ${tab === t ? "bg-navy text-white" : "text-navy"}`}>{t}</button>
            ))}
          </div>

          <ul className="space-y-3">
            {items.map((x) => {
              if (tab === "chapters")
                return (
                  <li key={x.id} className={card}>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy font-bold text-gold-light">{x.position}</span>
                    <span className="font-semibold text-navy">{x.title}</span>
                  </li>
                );
              const due = new Date(x.deadline);
              const [label, color] = dueLabel(x.deadline);
              return (
                <li key={x.id} className={card}>
                  <span className="w-14 shrink-0 rounded-xl border border-gold/40 bg-cream py-1.5 text-center text-navy">
                    <span className="block text-lg font-bold">{due.getDate()}</span>
                    <span className="block text-xs">{due.toLocaleString(undefined, { month: "short" })}</span>
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold text-navy">{x.title}</span>
                    <span className="text-xs">{due.toLocaleString()}</span>
                  </span>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${color}`}>{label}</span>
                </li>
              );
            })}
          </ul>
          {items.length === 0 && <p className="rounded-2xl bg-white p-10 text-center text-sm">No {tab} yet.</p>}
        </>
      )}
    </StudentLayout>
  );
}
