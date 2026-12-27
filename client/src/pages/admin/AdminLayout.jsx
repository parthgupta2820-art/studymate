import { Link } from "react-router";
import { useAuth } from "../../context/AuthContext";
import Logo from "../../components/Logo";

export default function AdminLayout({ children }) {
  const { logout } = useAuth();
  return (
    <div className="min-h-screen md:flex">
      <aside className="flex items-center justify-between gap-6 border-b border-gold/25 bg-white p-4 md:w-60 md:flex-col md:items-stretch md:justify-start md:border-r">
        <Logo />
        <Link to="/admin" className="rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white">Courses</Link>
        <button onClick={logout} className="text-sm font-semibold text-navy md:mt-auto">Log out</button>
      </aside>
      <main className="mx-auto w-full max-w-5xl space-y-6 p-4 md:p-8">{children}</main>
    </div>
  );
}