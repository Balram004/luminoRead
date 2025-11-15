import React from "react";
import QuoteCard from "../components/QuoteCard";
export default function Dashboard({ books }) {
  const total = books.length;
  const wishlist = books.filter((b) => b.status === "Wishlist").length;
  const completed = books.filter((b) => b.status === "Completed").length;
  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 rounded-md glass-card">
          <div className="text-sm opacity-70">Total Books</div>
          <div className="text-2xl font-bold">{total}</div>
        </div>
        <div className="p-4 rounded-md glass-card">
          <div className="text-sm opacity-70">Wishlist</div>
          <div className="text-2xl font-bold">{wishlist}</div>
        </div>
        <div className="p-4 rounded-md glass-card">
          <div className="text-sm opacity-70">Completed</div>
          <div className="text-2xl font-bold">{completed}</div>
        </div>
      </div>
      <div className="max-w-2xl">
        <QuoteCard />
      </div>
    </div>
  );
}
