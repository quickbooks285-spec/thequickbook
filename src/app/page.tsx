import Link from "next/link";
import BookCard from "@/components/BookCard";
import { getFeaturedBooks, categories } from "@/lib/books";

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

const stats = [
  { value: "8+", label: "Book Summaries" },
  { value: "7–11", label: "Minutes per Read" },
  { value: "100%", label: "Free to Read" },
];

export default function HomePage() {
  const featured = getFeaturedBooks();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-amber-900 text-white">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 60%, #f59e0b 0%, transparent 60%), radial-gradient(circle at 75% 20%, #d97706 0%, transparent 50%)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-24 sm:py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-300 text-xs font-semibold mb-6 tracking-wide uppercase">
              <span className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
              Read smarter, not longer
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-6">
              The world&apos;s best books.{" "}
              <span className="text-amber-400">In minutes.</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-8 max-w-xl">
              Get the key ideas from bestselling books distilled into clear,
              actionable summaries. Learn what matters — fast.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/books"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-amber-500 hover:bg-amber-400 text-white font-semibold rounded-xl transition-colors text-base"
              >
                Browse All Summaries
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="/books/atomic-habits"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-colors text-base border border-white/20"
              >
                Start with Atomic Habits
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/10">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-bold text-amber-400">{s.value}</div>
                  <div className="text-sm text-slate-400">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Decorative book spines */}
        <div className="absolute right-0 top-0 bottom-0 hidden lg:flex items-center pr-12 gap-3 pointer-events-none">
          {(["#1e3a5f", "#2d4a22", "#3b1f2b", "#4a1a00"] as string[]).map(
            (color, i) => (
              <div
                key={i}
                className="rounded-md opacity-30"
                style={{
                  width: 32 + i * 4,
                  height: 160 + i * 20,
                  backgroundColor: color,
                  transform: `rotate(${i % 2 === 0 ? -2 : 2}deg)`,
                }}
              />
            )
          )}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            {
              icon: "1",
              title: "Pick a book",
              desc: "Browse our growing library of summaries across 8 categories.",
            },
            {
              icon: "2",
              title: "Read in minutes",
              desc: "Each summary covers key ideas, main chapters, and core takeaways.",
            },
            {
              icon: "3",
              title: "Apply the ideas",
              desc: "Walk away with actionable insights you can use immediately.",
            },
          ].map((step) => (
            <div
              key={step.icon}
              className="flex gap-4 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm"
            >
              <div className="w-10 h-10 shrink-0 rounded-xl bg-amber-100 text-amber-600 font-bold text-base flex items-center justify-center">
                {step.icon}
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">{step.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured summaries */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="flex items-baseline justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Featured Summaries
            </h2>
            <p className="text-slate-500 mt-1">Hand-picked reads to get you started</p>
          </div>
          <Link
            href="/books"
            className="text-sm font-semibold text-amber-600 hover:text-amber-700 transition-colors"
          >
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((book) => (
            <BookCard key={book.slug} book={book} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-slate-50 border-t border-slate-100 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
              Browse by Category
            </h2>
            <p className="text-slate-500">
              Find summaries in topics that matter to you
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {categories.map((cat) => (
              <Link
                key={cat}
                href={`/books?category=${encodeURIComponent(cat)}`}
                className="group flex items-center gap-3 p-4 bg-white rounded-xl border border-slate-100 shadow-sm hover:border-amber-300 hover:shadow-md transition-all duration-200"
              >
                <span className="text-amber-500 text-lg leading-none">
                  {categoryIcons[cat] ?? "◆"}
                </span>
                <span className="text-sm font-semibold text-slate-700 group-hover:text-amber-700 transition-colors">
                  {cat}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-3xl p-8 sm:p-12 text-center text-white">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">
            Start reading in 30 seconds
          </h2>
          <p className="text-amber-100 mb-6 max-w-md mx-auto">
            No sign-up required. Just pick a book and start learning.
          </p>
          <Link
            href="/books"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-amber-700 font-bold rounded-xl hover:bg-amber-50 transition-colors text-base"
          >
            Explore the Library →
          </Link>
        </div>
      </section>
    </>
  );
}
