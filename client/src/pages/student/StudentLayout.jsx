import { NavLink } from "react-router";
import { useAuth } from "../../context/AuthContext";
import Logo from "../../components/Logo";

const links = [["/courses", "Courses"], ["/timetable", "Timetable"]];

export default function StudentLayout({ children }) {
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen md:flex">
      <aside className="flex flex-wrap items-center justify-between gap-4 border-b border-gold/25 bg-white p-4 md:sticky md:top-0 md:h-screen md:w-60 md:flex-col md:flex-nowrap md:items-stretch md:justify-start md:border-r">
        <Logo />
        <nav className="flex gap-1 md:mt-4 md:flex-col">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `rounded-xl px-4 py-2.5 text-sm font-semibold ${isActive ? "bg-navy text-white" : "text-navy hover:bg-cream"}`}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3 md:mt-auto">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-navy text-sm font-bold text-white ring-2 ring-gold/50">{user.name[0].toUpperCase()}</span>
          <button onClick={logout} className="text-sm font-semibold text-navy">Log out</button>
        </div>
      </aside>
      <main className="mx-auto w-full max-w-6xl space-y-6 p-4 md:p-8">{children}</main>
    </div>
  );
}