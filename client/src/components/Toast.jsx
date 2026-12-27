import { useEffect } from "react";

export default function Toast({ text, onClose }) {
  useEffect(() => {
    if (!text) return;
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [text]);

  if (!text) return null;
  return (
    <div role="status" className="fixed right-4 top-4 z-50 rounded-lg bg-green-600 px-4 py-3 text-sm font-semibold text-white shadow-lg">
      {text}
    </div>
  );
}