import { useEffect, useState } from "react";
import { api } from "../../api/client";
import GoldArt from "../../components/GoldArt";
import StudentLayout from "./StudentLayout";

const names = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const colors = ["#243B53", "#B89B72", "#2A6F76", "#7A3E48", "#4A5D23", "#5B4B8A"];
const short = (d) => d.toLocaleDateString(undefined, { day: "numeric", month: "short" });
const clock = (d) => d.toTimeString().slice(0, 5);

function getWeek(now) {
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const day = now.getDay(); // on Sunday, show the coming week
  monday.setDate(monday.getDate() + (day === 0 ? 1 : 1 - day));
  return names.map((name, i) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);
    return { name, date, number: i + 1, isToday: date.toDateString() === now.toDateString() };
  });
}

export default function Timetable() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const now = new Date();
  const week = getWeek(now);
  const [selected, setSelected] = useState(() => Math.max(0, week.findIndex((d) => d.isToday)));

  useEffect(() => {
    api("/timetable").then(setData).catch((e) => setError(e.message));
  }, []);

  const courses = data ? [...new Set([...data.classes, ...data.deadlines].map((x) => x.course))].sort() : [];
  const color = (course) => colors[courses.indexOf(course) % colors.length];
  const next = week[0].date <= now || now.getDay() === 0
    ? week.flatMap((d) => (data?.classes ?? [])
        .filter((c) => c.day === d.number && (d.date > now || (d.isToday && c.startTime > clock(now))))
        .sort((a, b) => a.startTime.localeCompare(b.startTime))
        .map((c) => ({ ...c, when: d.isToday ? "Today" : d.name })))[0]
    : null;

  return (
    <StudentLayout>
      <header className="relative overflow-hidden rounded-3xl bg-navy p-6 text-cream md:p-8">
        <GoldArt />
        <div className="relative z-10 max-w-md">
          <p className="text-xs font-semibold text-gold-light">Week of {short(week[0].date)} to {short(week[5].date)}</p>
          <h1 className="mt-1 text-3xl font-bold">Weekly Timetable</h1>
          {next && (
            <p className="mt-4 inline-block rounded-xl border border-gold/40 bg-navy-deep px-4 py-2 text-sm">
              Next class: <b>{next.course}</b>, {next.when} at {next.startTime}
            </p>
          )}
        </div>
      </header>

      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      {!data && !error && <p className="text-sm">Loading...</p>}

      {data && (
        <>
          <div className="flex flex-wrap gap-4 rounded-2xl border border-gold/25 bg-white p-4 text-xs font-semibold text-navy">
            {courses.map((c) => (
              <span key={c} className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full" style={{ background: color(c) }} />{c}
              </span>
            ))}
            {courses.length === 0 && "Enrol in a course to see its classes here."}
          </div>

          <div className="grid grid-cols-6 gap-1.5 lg:hidden">
            {week.map((d, i) => (
              <button key={d.name} onClick={() => setSelected(i)} aria-pressed={selected === i}
                className={`rounded-xl py-2 text-xs font-bold ${selected === i ? "bg-navy text-white" : "bg-white text-navy"}`}>
                {d.name.slice(0, 3)}<span className="block font-normal">{d.date.getDate()}</span>
              </button>
            ))}
          </div>

          <div className="grid gap-3 lg:grid-cols-6">
            {week.map((d, i) => {
              const classes = data.classes.filter((c) => c.day === d.number).sort((a, b) => a.startTime.localeCompare(b.startTime));
              const due = data.deadlines.filter((x) => new Date(x.deadline).toDateString() === d.date.toDateString());
              return (
                <section key={d.name} className={`${selected === i ? "" : "hidden"} overflow-hidden rounded-2xl border bg-white lg:block ${d.isToday ? "border-navy ring-2 ring-navy/20" : "border-gold/25"}`}>
                  <div className={`p-3 ${d.isToday ? "bg-navy text-white" : "bg-cream text-navy"}`}>
                    <h2 className="text-sm font-bold">{d.name}</h2>
                    <p className="text-xs">{short(d.date)}{d.isToday && " · Today"}</p>
                  </div>
                  <div className="space-y-2 p-2">
                    {due.map((x) => (
                      <div key={`a${x.id}`} className="rounded-xl bg-navy p-2.5 text-xs text-white">
                        <p className="font-bold text-gold-light">DEADLINE {clock(new Date(x.deadline))}</p>
                        <p className="mt-1 font-semibold">{x.title}</p>
                        <p className="text-cream/80">{x.course}</p>
                      </div>
                    ))}
                    {classes.map((c) => (
                      <div key={c.id} className="rounded-xl border border-l-4 border-gold/25 p-2.5 text-xs" style={{ borderLeftColor: color(c.course), background: `${color(c.course)}12` }}>
                        <p className="font-bold text-navy">{c.course}</p>
                        <p className="mt-1">{c.startTime} to {c.endTime}</p>
                      </div>
                    ))}
                    {classes.length + due.length === 0 && <p className="rounded-xl border border-dashed border-gold/40 p-3 text-center text-xs">Free day</p>}
                  </div>
                </section>
              );
            })}
          </div>

          <section className="rounded-2xl border border-gold/25 bg-white p-5">
            <h2 className="font-bold text-navy">Upcoming deadlines</h2>
            {data.deadlines.filter((x) => new Date(x.deadline) > now).map((x) => (
              <p key={x.id} className="mt-3 border-l-4 pl-3 text-sm" style={{ borderColor: color(x.course) }}>
                <b>{x.title}</b> · {x.course} · {new Date(x.deadline).toLocaleString()}
              </p>
            ))}
            {!data.deadlines.some((x) => new Date(x.deadline) > now) && <p className="mt-2 text-sm">Nothing due.</p>}
          </section>
        </>
      )}
    </StudentLayout>
  );
}
