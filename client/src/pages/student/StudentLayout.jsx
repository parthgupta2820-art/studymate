import { NavLink } from "react-router";
import { useAuth } from "../../context/AuthContext";
import PointsCard from "../../components/PointsCard";

// [path, label, icon]
const links = [
  ["/courses", "Courses", "M12 6v13m0-13C10 5 6 4 3 6v13c3-2 7-1 9 0m0-13c2-1 6-2 9 0v13c-3-2-7-1-9 0"],
  ["/tasks", "My Tasks", "M9 12l2 2 4-4M5 4h14v16H5z"],
  ["/timetable", "Timetable", "M8 3v4m8-4v4M4 10h16M4 5h16v15H4z"],
  ["/profile", "Profile", "M16 7a4 4 0 11-8 0 4 4 0 018 0zM5 21a7 7 0 0114 0"],
];

export default function StudentLayout({ children }) {
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen md:flex">
      <aside className="relative flex flex-wrap items-center justify-between gap-4 overflow-hidden bg-linear-to-b from-navy to-navy-deep p-4 text-cream md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0 md:flex-col md:flex-nowrap md:items-stretch md:justify-start">
        <svg aria-hidden="true" viewBox="0 0 200 200" className="pointer-events-none absolute -bottom-6 -right-6 hidden w-56 md:block">
          <g fill="none" stroke="#B89B72" opacity="0.35">
            {[60, 90, 120, 150].map((r) => <circle key={r} cx="200" cy="200" r={r} />)}
          </g>
          <path d="M80 200a120 120 0 0 1 35-85l21 21a90 90 0 0 0-26 64z" fill="#B89B72" opacity="0.25" />
        </svg>

        <div className="relative flex items-center gap-3">
          <span className="grid h-10 w-10 rotate-3 place-items-center rounded-xl bg-linear-to-br from-gold-light to-gold text-lg font-bold text-navy-deep shadow-lg">S</span>
          <span className="text-xl font-bold text-white">Study<span className="text-gold-light">Mate</span></span>
        </div>

        <nav className="relative flex flex-wrap gap-1 md:mt-8 md:flex-col md:gap-2">
          {links.map(([to, label, icon]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all md:hover:translate-x-1 ${isActive ? "bg-linear-to-r from-gold to-gold-light text-navy-deep shadow-lg" : "text-cream/80 hover:bg-white/10 hover:text-white"}`}>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 transition-transform group-hover:scale-110" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d={icon} />
              </svg>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="relative md:mt-auto"><PointsCard /></div>

        <div className="relative flex items-center gap-3 rounded-2xl border border-gold/35 bg-white/5 p-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-navy font-bold text-gold-light ring-2 ring-gold">{user.name[0].toUpperCase()}</span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{user.name}</p>
            <button onClick={logout} className="text-xs font-semibold text-gold-light hover:underline">Log out</button>
          </div>
        </div>
      </aside>
      <main className="mx-auto w-full max-w-6xl space-y-6 p-4 md:p-8">{children}</main>
    </div>
  );
}