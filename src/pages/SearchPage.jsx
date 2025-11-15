import React, { useState } from "react";
export default function SearchPage({ onAdd }) {
  const [q, setQ] = useState("");
  const [res, setRes] = useState([]);
  const [loading, setLoading] = useState(false);
  async function search(e) {
    e && e.preventDefault();
    if (!q) return;
    setLoading(true);
    try {
      const r = await fetch(
        "https://www.googleapis.com/books/v1/volumes?q=" +
          encodeURIComponent(q) +
          "&maxResults=12"
      );
      const j = await r.json();
      const items = j.items || [];
      setRes(
        items.map((it) => ({
          id: it.id,
          title: it.volumeInfo.title,
          author: (it.volumeInfo.authors || []).join(", "),
          cover:
            (it.volumeInfo.imageLinks && it.volumeInfo.imageLinks.thumbnail) ||
            "https://via.placeholder.com/150x200?text=Book",
          desc: it.volumeInfo.description || "",
        }))
      );
    } catch (e) {
      setRes([]);
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">
        Search Books (Google Books)
      </h2>
      <form onSubmit={search} className="flex gap-2 mb-4">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search title or author"
          className="flex-1 p-2 border rounded"
        />
        <button className="px-4 py-2 bg-indigo-600 text-white rounded">
          Search
        </button>
      </form>
      {loading ? (
        "Searching..."
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {res.map((r) => (
            <div key={r.id} className="p-3 rounded shadow book-card bg-white">
              <img src={r.cover} className="w-full h-44 object-cover rounded" />
              <div className="mt-2">
                <div className="font-semibold">{r.title}</div>
                <div className="text-xs opacity-70">{r.author}</div>
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={() => onAdd({ ...r, id: Date.now(), notes: [] })}
                    className="px-3 py-2 rounded bg-gradient-to-r from-purple-500 to-indigo-600 text-white"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
