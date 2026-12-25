import { useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../../context/AuthContext";
import Field from "../../components/Field";
import Logo from "../../components/Logo";

export default function Signup() {
  const { authenticate } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const { confirm, ...body } = form;
    if (body.password.length < 8) return setError("Password must be at least 8 characters");
    if (body.password !== confirm) return setError("Passwords do not match");
    setError("");
    setBusy(true);
    try {
      await authenticate("/auth/signup", body);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-navy grid place-items-center p-4">
      <main className="w-full max-w-md rounded-2xl border border-gold/25 bg-white p-8 text-center shadow-2xl">
        <div className="flex justify-center"><Logo /></div>
        <h1 className="mt-6 text-2xl font-bold text-navy">Create your account</h1>
        <p className="mt-2 text-sm">
          Already have an account? <Link to="/login" className="font-semibold text-navy underline decoration-gold">Log in</Link>
        </p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <Field label="Name" name="name" value={form.name} onChange={change} />
          <Field label="Email" type="email" name="email" value={form.email} onChange={change} />
          <Field label="Password" type="password" name="password" value={form.password} onChange={change} />
          <Field label="Confirm password" type="password" name="confirm" value={form.confirm} onChange={change} />
          <button disabled={busy} className="w-full rounded-lg bg-navy hover:bg-navy-dark py-2.5 text-sm font-semibold text-white disabled:opacity-60">
            {busy ? "Creating..." : "Sign up"}
          </button>
        </form>
      </main>
    </div>
  );
}