"use client";

import { useState, useMemo } from "react";
import BookCard from "@/components/BookCard";
import { getAllBooks, categories, type Category } from "@/lib/books";

const categoryIcons: Record<string, string> = {
  "Self-Help": "✦",
  Business: "◆",
  Psychology: "◉",
  Philosophy: "◈",
  Science: "◎",
  Leadership: "◇",
  Productivity: "▲",
  Finance: "◐",
};

export default function BooksPage() {
  const allBooks = getAllBooks();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");

  const filtered = useMemo(() => {
    return allBooks.filter((b) => {
      const matchesCategory =
        activeCategory === "All" || b.category === activeCategory;
      const query = search.toLowerCase();
      const matchesSearch =
        !query ||
        b.title.toLowerCase().includes(query) ||
        b.author.toLowerCase().includes(query) ||
        b.tagline.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [allBooks, activeCategory, search]);

  return (
    <>
      {/* Page header */}
      <div className="bg-gradient-to-b from-slate-900 to-slate-800 text-white py-14 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">Book Summary Library</h1>
          <p className="text-slate-400 text-lg max-w-xl">
            {allBooks.length} summaries across {categories.length} categories.
            Find your next read.
          </p>

          {/* Search */}
          <div className="mt-6 max-w-md relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
              ⌕
            </span>
            <input
              type="text"
              placeholder="Search by title, author, or keyword…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-400 focus:bg-white/15 transition-all text-sm"
            />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setActiveCategory("All")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              activeCategory === "All"
                ? "bg-amber-500 text-white shadow-sm"
                : "bg-white border border-slate-200 text-slate-600 hover:border-amber-300 hover:text-amber-700"
            }`}
          >
            All ({allBooks.length})
          </button>
          {categories.map((cat) => {
            const count = allBooks.filter((b) => b.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  activeCategory === cat
                    ? "bg-amber-500 text-white shadow-sm"
                    : "bg-white border border-slate-200 text-slate-600 hover:border-amber-300 hover:text-amber-700"
                }`}
              >
                <span>{categoryIcons[cat]}</span>
                {cat}
                <span className="ml-0.5 text-xs opacity-70">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-slate-400">
            <div className="text-5xl mb-4">📚</div>
            <p className="font-semibold text-lg text-slate-600">No summaries found</p>
            <p className="text-sm mt-1">Try a different search or category.</p>
          </div>
        ) : (
          <>
            <p className="text-sm text-slate-500 mb-5">
              Showing {filtered.length} summar{filtered.length === 1 ? "y" : "ies"}
              {activeCategory !== "All" && (
                <span> in <strong className="text-amber-600">{activeCategory}</strong></span>
              )}
              {search && (
                <span> matching <strong className="text-amber-600">&ldquo;{search}&rdquo;</strong></span>
              )}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filtered.map((book) => (
                <BookCard key={book.slug} book={book} />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}
