import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 bg-amber-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">Q</span>
              </div>
              <span className="font-bold text-white">TheQuickBook</span>
            </div>
            <p className="text-sm leading-relaxed">
              The world&apos;s best book ideas, distilled into quick reads you can finish in minutes.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">Browse</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/books" className="hover:text-amber-400 transition-colors">All Summaries</Link></li>
              <li><Link href="/books?category=Self-Help" className="hover:text-amber-400 transition-colors">Self-Help</Link></li>
              <li><Link href="/books?category=Business" className="hover:text-amber-400 transition-colors">Business</Link></li>
              <li><Link href="/books?category=Psychology" className="hover:text-amber-400 transition-colors">Psychology</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">More</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/books?category=Philosophy" className="hover:text-amber-400 transition-colors">Philosophy</Link></li>
              <li><Link href="/books?category=Science" className="hover:text-amber-400 transition-colors">Science</Link></li>
              <li><Link href="/books?category=Finance" className="hover:text-amber-400 transition-colors">Finance</Link></li>
              <li><Link href="/books?category=Leadership" className="hover:text-amber-400 transition-colors">Leadership</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-xs">
          <p>© {new Date().getFullYear()} TheQuickBook. All summaries are original works.</p>
        </div>
      </div>
    </footer>
  );
}
