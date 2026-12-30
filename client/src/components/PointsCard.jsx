import { useEffect, useState } from "react";
import { api } from "../api/client";

export default function PointsCard() {
  const [points, setPoints] = useState(null);

  useEffect(() => {
    const load = () => api("/users/me/points").then(setPoints).catch(() => {});
    load();
    window.addEventListener("points-changed", load);
    return () => window.removeEventListener("points-changed", load);
  }, []);

  if (!points) return null;
  const progress = 100 - points.toNextLevel;

  return (
    <div className="relative rounded-2xl border border-gold/40 bg-white/5 p-3 text-cream">
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-bold text-gold-light">Level {points.level}</span>
        <span className="text-xs">{points.total} points</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-navy-deep">
        <div className="h-full rounded-full bg-linear-to-r from-gold to-gold-light transition-all duration-700" style={{ width: `${progress}%` }} />
      </div>
      <p className="mt-1.5 text-xs">{points.toNextLevel} points to level {points.level + 1}</p>
    </div>
  );
}