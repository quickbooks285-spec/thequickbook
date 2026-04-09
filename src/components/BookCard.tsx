import Link from "next/link";
import type { Book } from "@/lib/books";

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <Link
      href={`/books/${book.slug}`}
      className="group flex flex-col bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 overflow-hidden"
    >
      {/* Book spine cover */}
      <div
        className="h-36 flex items-end justify-between p-4 relative overflow-hidden"
        style={{ backgroundColor: book.coverColor }}
      >
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)",
          }}
        />
        <div className="relative z-10">
          <span className="inline-block px-2 py-0.5 text-xs font-medium bg-white/20 text-white rounded-full">
            {book.category}
          </span>
        </div>
        <div className="relative z-10 text-right">
          <span className="text-white/80 text-xs font-medium">{book.readTime} read</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-slate-900 text-base leading-snug group-hover:text-amber-600 transition-colors mb-1">
          {book.title}
        </h3>
        <p className="text-sm text-slate-500 mb-2">{book.author}</p>
        <p className="text-sm text-slate-600 leading-relaxed flex-1 line-clamp-2">
          {book.tagline}
        </p>
        <div className="flex items-center gap-1 mt-3 pt-3 border-t border-slate-100">
          <span className="text-amber-500 text-sm">★</span>
          <span className="text-sm font-semibold text-slate-700">{book.rating}</span>
          <span className="ml-auto text-xs text-amber-600 font-semibold group-hover:underline">
            Read summary →
          </span>
        </div>
      </div>
    </Link>
  );
}
