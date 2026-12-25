import { useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../../context/AuthContext";
import Field from "../../components/Field";
import Logo from "../../components/Logo";
import GoldArt from "../../components/GoldArt";

export default function Login() {
  const { authenticate } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await authenticate("/auth/login", form);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col sm:flex-row">
      <main className="bg-white sm:w-[35%] sm:min-w-80 p-8 md:p-12">
        <Logo />
        <h1 className="mt-10 text-2xl font-bold text-navy">Log in to your account</h1>
        <p className="mt-2 text-sm">
          Don't have an account? <Link to="/signup" className="font-semibold text-navy underline decoration-gold">Sign up</Link>
        </p>
        <form onSubmit={submit} className="mt-7 space-y-5">
          {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <Field label="Email" type="email" name="email" value={form.email} onChange={change} />
          <Field label="Password" type="password" name="password" value={form.password} onChange={change} />
          <button disabled={busy} className="rounded-lg bg-navy hover:bg-navy-dark px-8 py-2.5 text-sm font-semibold text-white disabled:opacity-60">
            {busy ? "Logging in..." : "Log in"}
          </button>
        </form>
      </main>
      <aside className="relative flex-1 overflow-hidden bg-navy text-cream p-8 md:p-16 min-h-80">
        <GoldArt />
        <div className="relative z-10">
          <span className="rounded-full border border-gold/40 bg-gold/20 px-3 py-1 text-xs font-semibold text-gold-light">Gamified Academic Tracker</span>
          <h2 className="mt-6 max-w-lg text-3xl md:text-5xl font-bold">Study smarter and level up with StudyMate</h2>
          <p className="mt-4 max-w-md">Track your courses, finish chapters and assignments, earn Study Points and climb the leaderboard.</p>
        </div>
      </aside>
    </div>
  );
}