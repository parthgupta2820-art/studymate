import { useEffect, useState } from "react";
import { api } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import GoldArt from "../../components/GoldArt";
import Toast from "../../components/Toast";
import StudentLayout from "./StudentLayout";

export default function Profile() {
  const { user } = useAuth();
  const [name, setName] = useState(user.name);
  const [badges, setBadges] = useState(null);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api("/users/me/badges").then(setBadges).catch((e) => setError(e.message));
  }, []);

  const save = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api("/users/me", { method: "PATCH", body: { name } });
      setSuccess("Profile updated. Refresh to see it in the sidebar.");
    } catch (err) { setError(err.message); }
  };

  return (
    <StudentLayout>
      <Toast text={success} onClose={() => setSuccess("")} />
      <header className="relative overflow-hidden rounded-3xl bg-navy p-6 text-cream md:p-8">
        <GoldArt />
        <div className="relative z-10">
          <h1 className="text-3xl font-bold">{user.name}</h1>
          <p className="text-sm">{user.email}</p>
        </div>
      </header>

      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

      <form onSubmit={save} className="flex flex-wrap items-end gap-3 rounded-2xl border border-gold/25 bg-white p-5">
        <label className="flex flex-1 flex-col gap-1 text-xs font-semibold">
          Name
          <input required value={name} onChange={(e) => setName(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal" />
        </label>
        <button className="rounded-lg bg-navy px-5 py-2 text-sm font-semibold text-white">Save</button>
      </form>

      <h2 className="text-lg font-bold text-navy">
        Badges {badges && `(${badges.filter((b) => b.earned).length} of ${badges.length})`}
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {badges?.map((b) => (
          <div key={b.name} className={`rounded-2xl border p-5 text-center ${b.earned ? "border-gold bg-white" : "border-dashed border-gold/50 opacity-60"}`}>
            <span className={`mx-auto grid h-14 w-14 place-items-center rounded-full text-2xl ${b.earned ? "bg-linear-to-br from-gold-light to-gold text-navy-deep" : "bg-cream text-gold"}`}>★</span>
            <p className="mt-3 font-bold text-navy">{b.name}</p>
            <p className="mt-1 text-xs">{b.how}</p>
            <p className="mt-2 text-xs font-semibold">{b.earned ? "Earned" : "Locked"}</p>
          </div>
        ))}
      </div>
    </StudentLayout>
  );
}