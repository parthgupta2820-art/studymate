import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { api } from "../../api/client";
import GoldArt from "../../components/GoldArt";
import Toast from "../../components/Toast";
import StudentLayout from "./StudentLayout";

const card = "flex items-center gap-4 rounded-2xl border border-gold/25 bg-white p-4 shadow-sm transition flex-wrap hover:-translate-y-0.5 hover:shadow-md motion-reduce:transform-none";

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

  const [progress, setProgress] = useState(null); // null until loaded, or if not enrolled
  const [success, setSuccess] = useState("");
  const [open, setOpen] = useState(null);
  const [content, setContent] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api(`/courses/${id}`).then(setCourse).catch((e) => setError(e.message));
    api(`/courses/${id}/progress`).then(setProgress).catch((e) => setError(e.message));
  }, [id]);

  const send = async (path, body, message) => {
    setBusy(true);
    setError("");
    try {
      await api(path, { method: "POST", body });
      window.dispatchEvent(new Event("points-changed"));
      setProgress(await api(`/courses/${id}/progress`));
      setSuccess(message);
      setOpen(null);
      setContent("");
    } catch (e) { setError(e.message); }
    setBusy(false);
  };

  const done = progress?.completedChapterIds ?? [];
  const percent = course?.chapters.length ? Math.round((done.length / course.chapters.length) * 100) : 0;

  const items = course ? course[tab] : [];

  return (
    <StudentLayout>
      <Toast text={success} onClose={() => setSuccess("")} />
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

          {progress && (
            <div className="rounded-2xl border border-gold/25 bg-white p-4">
              <p className="flex justify-between text-sm font-semibold text-navy">
                <span>{done.length} of {course.chapters.length} chapters completed</span><span>{percent}%</span>
              </p>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-cream">
                <div className="h-full rounded-full bg-gold transition-all duration-500" style={{ width: `${percent}%` }} />
              </div>
            </div>
          )}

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
                    <span className="flex-1 font-semibold text-navy">{x.title}</span>
                    {progress && (done.includes(x.id) ? (
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">✓ Completed</span>
                    ) : (
                      <button disabled={busy} onClick={() => send(`/chapters/${x.id}/complete`, undefined, "Chapter completed")}
                        className="rounded-lg bg-navy px-4 py-2 text-xs font-semibold text-white disabled:opacity-60">Mark complete</button>
                    ))}
                  </li>
                );
              const due = new Date(x.deadline);
              const [label, color] = dueLabel(x.deadline);
              const sent = progress?.submissions.find((s) => s.assignmentId === x.id);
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
                  {sent ? (
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${sent.isLate ? "bg-red-50 text-red-700" : "bg-green-100 text-green-800"}`}>
                      {sent.isLate ? "Submitted late" : "Submitted on time"}
                    </span>
                  ) : (
                    <>
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${color}`}>{label}</span>
                      {progress && (
                        <button onClick={() => { setOpen(open === x.id ? null : x.id); setContent(""); }}
                          className="rounded-lg bg-navy px-4 py-2 text-xs font-semibold text-white">{open === x.id ? "Cancel" : "Submit"}</button>
                      )}
                    </>
                  )}
                  {open === x.id && !sent && (
                    <form className="flex w-full gap-2" onSubmit={(e) => { e.preventDefault(); send(`/assignments/${x.id}/submit`, { content }, "Assignment submitted"); }}>
                      <input required maxLength={2000} value={content} onChange={(e) => setContent(e.target.value)}
                        aria-label="Submission link or text" placeholder="Paste a GitHub or Drive link, or write a short answer"
                        className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                      <button disabled={busy} className="rounded-lg bg-gold px-4 text-sm font-semibold text-navy-deep disabled:opacity-60">Send</button>
                    </form>
                  )}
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
