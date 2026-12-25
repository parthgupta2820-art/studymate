import { useState } from "react";

export default function Field({ label, type = "text", ...props }) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <label className="block text-left">
      <span className="text-xs font-semibold uppercase tracking-wide">{label}</span>
      <div className="relative mt-1.5">
        <input
          {...props}
          required
          type={isPassword && show ? "text" : type}
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 pr-14 text-sm focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20"
        />
        {isPassword && (
          <button type="button" onClick={() => setShow(!show)}
            className="absolute inset-y-0 right-0 px-3 text-xs font-semibold text-navy">
            {show ? "Hide" : "Show"}
          </button>
        )}
      </div>
    </label>
  );
}