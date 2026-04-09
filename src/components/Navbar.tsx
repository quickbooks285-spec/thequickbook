import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-[#faf9f6]/90 backdrop-blur-sm border-b border-amber-100">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">Q</span>
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900">
            TheQuickBook
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/books"
            className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-amber-600 transition-colors"
          >
            Browse
          </Link>
          <Link
            href="/books"
            className="ml-2 px-4 py-2 text-sm font-semibold bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition-colors"
          >
            Start Reading
          </Link>
        </div>
      </nav>
    </header>
  );
}
