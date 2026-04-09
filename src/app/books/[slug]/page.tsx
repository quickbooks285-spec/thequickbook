import { notFound } from "next/navigation";
import Link from "next/link";
import { getBookBySlug, getAllBooks } from "@/lib/books";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllBooks().map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) return {};
  return {
    title: `${book.title} Summary — TheQuickBook`,
    description: book.summary.slice(0, 160),
  };
}

export default async function BookPage({ params }: Props) {
  const { slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) notFound();

  const all = getAllBooks();
  const related = all
    .filter((b) => b.slug !== book.slug && b.category === book.category)
    .slice(0, 3);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-400 mb-8">
        <Link href="/" className="hover:text-amber-600 transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/books" className="hover:text-amber-600 transition-colors">
          Books
        </Link>
        <span>/</span>
        <span className="text-slate-600 font-medium truncate">{book.title}</span>
      </nav>

      {/* Book header */}
      <div className="flex gap-6 mb-10">
        {/* Cover */}
        <div
          className="w-24 sm:w-32 shrink-0 rounded-xl shadow-lg flex items-end justify-center pb-3"
          style={{ backgroundColor: book.coverColor, minHeight: "9rem" }}
        >
          <span className="text-white/50 text-xs font-semibold text-center leading-tight px-2">
            {book.title}
          </span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="inline-block px-2.5 py-0.5 text-xs font-semibold bg-amber-100 text-amber-700 rounded-full mb-2">
            {book.category}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight mb-1">
            {book.title}
          </h1>
          <p className="text-slate-500 mb-3">by {book.author}</p>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="flex items-center gap-1 text-amber-600 font-semibold">
              <span>★</span> {book.rating}
            </span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-500">{book.readTime} read</span>
          </div>
          <p className="mt-3 text-slate-600 italic">&ldquo;{book.tagline}&rdquo;</p>
        </div>
      </div>

      {/* Summary */}
      <section className="mb-10">
        <h2 className="text-lg font-bold text-slate-900 mb-3">Overview</h2>
        <p className="text-slate-700 leading-relaxed text-base">{book.summary}</p>
      </section>

      {/* Key Ideas */}
      <section className="mb-10">
        <h2 className="text-lg font-bold text-slate-900 mb-4">Key Ideas</h2>
        <div className="space-y-3">
          {book.keyIdeas.map((idea, i) => (
            <div
              key={i}
              className="flex gap-3 p-4 bg-amber-50 border border-amber-100 rounded-xl"
            >
              <div className="w-6 h-6 shrink-0 rounded-full bg-amber-500 text-white text-xs font-bold flex items-center justify-center mt-0.5">
                {i + 1}
              </div>
              <p className="text-slate-700 text-sm leading-relaxed">{idea}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Chapter summaries */}
      <section className="mb-10">
        <h2 className="text-lg font-bold text-slate-900 mb-4">Chapter Summaries</h2>
        <div className="space-y-4">
          {book.chapters.map((ch, i) => (
            <div
              key={i}
              className="p-5 bg-white border border-slate-100 rounded-2xl shadow-sm"
            >
              <div className="flex items-start gap-3 mb-2">
                <span className="text-xs font-bold text-amber-500 uppercase tracking-wide pt-0.5">
                  Chapter {i + 1}
                </span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">{ch.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{ch.content}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Read the full book CTA */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 mb-12 flex flex-col sm:flex-row items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold mb-1">Want to go deeper?</p>
          <p className="text-slate-400 text-sm">
            This summary captures the core ideas — the full book has much more nuance and detail.
          </p>
        </div>
        <Link
          href="/books"
          className="shrink-0 px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-white font-semibold rounded-xl transition-colors text-sm"
        >
          Browse more summaries
        </Link>
      </div>

      {/* Related books */}
      {related.length > 0 && (
        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-4">
            More in {book.category}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/books/${r.slug}`}
                className="group flex gap-3 p-3.5 bg-white border border-slate-100 rounded-xl shadow-sm hover:border-amber-200 hover:shadow-md transition-all"
              >
                <div
                  className="w-10 h-12 shrink-0 rounded-md"
                  style={{ backgroundColor: r.coverColor }}
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 group-hover:text-amber-600 transition-colors leading-snug line-clamp-2">
                    {r.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{r.author}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
