import React, { useState } from "react";
export default function QuoteCard() {
  const [q, setQ] = useState(null);
  const [l, setL] = useState(false);
  async function getQ() {
    setL(true);
    try {
      const r = await fetch(
        "https://api.quotable.io/random?tags=wisdom|inspirational"
      );
      const j = await r.json();
      setQ(j.content + " — " + j.author);
    } catch (e) {
      setQ("Keep reading — find your spark ✨");
    } finally {
      setL(false);
    }
  }
  return (
    <div className="p-3 rounded-md bg-white/90 shadow-sm">
      <div className="text-sm opacity-80 mb-2">Inspire Me</div>
      <div className="text-sm mb-2">{q || "Click to fetch a quote"}</div>
      <button
        onClick={getQ}
        className="px-3 py-2 rounded bg-gradient-to-r from-purple-500 to-indigo-600 text-white"
      >
        {l ? "..." : "✨ Inspire Me"}
      </button>
    </div>
  );
}
