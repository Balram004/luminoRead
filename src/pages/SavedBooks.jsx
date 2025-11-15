import React, { useState } from "react";
import { motion } from "framer-motion";

export default function SavedBooks({ books, setBooks }) {
  const [noteOpen, setNoteOpen] = useState(null);
  const [noteText, setNoteText] = useState("");

  // ---------------- OPEN NOTES MODAL ----------------
  function openNotes(book) {
    setNoteOpen(book);
    setNoteText(book.notes ? book.notes.join("\n") : "");
  }

  // ---------------- SAVE NOTES ----------------
  function saveNotes() {
    const updated = books.map((s) =>
      s.id === noteOpen.id
        ? { ...s, notes: noteText.split("\n").filter(Boolean) }
        : s
    );

    setBooks(updated); // real-time update
    setNoteOpen(null);
  }

  // ---------------- TOGGLE FAVORITE ----------------
  function toggleFavorite(book) {
    const updated = books.map((s) =>
      s.id === book.id ? { ...s, favorited: !s.favorited } : s
    );

    setBooks(updated);
  }

  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Saved Books</h2>

        {books.length === 0 ? (
          <div className="p-6 rounded-lg border border-dashed text-center opacity-80">
            No saved books yet — add something!
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {books.map((b) => (
              <motion.div
                key={b.id}
                whileHover={{ scale: 1.03 }}
                className="rounded-xl overflow-hidden shadow-md bg-white"
              >
                <img
                  src={b.cover}
                  alt={b.title}
                  className="w-full h-48 object-cover"
                />

                <div className="p-4">
                  <div className="font-semibold">{b.title}</div>
                  <div className="text-sm opacity-70">{b.author}</div>
                  <div className="mt-2 text-xs opacity-60">
                    {b.genre} • {b.status}
                  </div>

                  <div className="mt-3 flex gap-2">
                    {/* NOTES BUTTON */}
                    <button
                      onClick={() => openNotes(b)}
                      className="px-3 py-2 rounded bg-gradient-to-r from-purple-500 to-indigo-600 text-white"
                    >
                      📝 Notes
                    </button>

                    {/* FAVORITE BUTTON */}
                    <button
                      onClick={() => toggleFavorite(b)}
                      className={`px-3 py-2 rounded ${
                        b.favorited ? "bg-yellow-300" : "border"
                      }`}
                    >
                      {b.favorited ? "★ Favorited" : "☆ Favorite"}
                    </button>

                    {/* INSPIRATION BUTTON */}
                    <button
                      onClick={() => {
                        fetch(
                          "https://api.quotable.io/random?tags=wisdom|inspirational"
                        )
                          .then((r) => r.json())
                          .then((j) =>
                            alert(`${j.content} — ${j.author}`)
                          )
                          .catch(() =>
                            alert("Keep reading — find your spark ✨")
                          );
                      }}
                      className="px-3 py-2 rounded border"
                    >
                      ✨ Inspire Me
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* NOTES MODAL */}
      {noteOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 shadow-2xl w-[90%] md:w-[600px]">
            <h3 className="text-lg font-semibold mb-2">
              Notes for {noteOpen.title}
            </h3>

            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              className="w-full h-40 p-3 border rounded mb-3"
              placeholder="Write your notes or favorite quotes, each on new line"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setNoteOpen(null)}
                className="px-4 py-2 rounded-lg border"
              >
                Close
              </button>

              <button
                onClick={saveNotes}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white"
              >
                Save Notes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
