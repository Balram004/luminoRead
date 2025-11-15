import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  const [books, setBooks] = useState([]);

  useEffect(() => {
    if (!user) return;

    // LOAD USER SPECIFIC BOOKS
    const storageKey = `bv_books_${user.email}`;
    const raw = localStorage.getItem(storageKey);
    setBooks(raw ? JSON.parse(raw) : []);
  }, [user]);

  if (!user) return <div className="p-6">Please login.</div>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="flex items-center gap-4">
        <img
          src={user.avatar || "https://i.ibb.co/8j6J2Vx/user.png"}
          className="w-20 h-20 rounded-full border shadow"
        />
        <div>
          <h2 className="text-2xl font-bold">{user.name}</h2>
          <p className="text-gray-500">{user.email}</p>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-2">Your Books ({books.length})</h3>
        {books.length === 0 ? (
          <p className="text-gray-400">No books added yet.</p>
        ) : (
          <ul className="grid grid-cols-2 gap-4">
            {books.map((book) => (
              <li key={book.id} className="p-4 bg-gray-100 rounded-lg shadow">
                <img
                  src={book.cover}
                  className="w-full h-44 object-cover rounded"
                />
                <h4 className="mt-2 font-bold">{book.title}</h4>
                <p className="text-sm text-gray-600">{book.author}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
