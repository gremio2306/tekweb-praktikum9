'use client';

import './globals.css';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function RootLayout({ children }) {
  const pathname = usePathname();

  const isActive = (path) => {
    if (path === '/') return pathname === '/';
    if (path === '/blog') return pathname === '/blog' || pathname.startsWith('/blog/');
    return pathname === path;
  };

  const navLink = (path) =>
    `px-3 py-2 rounded-full text-sm font-medium transition ${
      isActive(path)
        ? 'bg-blue-600 text-white shadow'
        : 'text-gray-700 hover:bg-gray-100'
    }`;

  return (
    <html lang="id">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        {/* HEADER */}
        <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white font-bold">
                N
              </span>
              <div className="leading-tight">
                <div className="font-bold">NextBlog</div>
                <div className="text-xs text-gray-500">App Router • Dummy Data</div>
              </div>
            </Link>

            <nav className="flex items-center gap-2">
              <Link href="/" className={navLink('/')}>Home</Link>
              <Link href="/blog" className={navLink('/blog')}>Blog</Link>
              <Link href="/about" className={navLink('/about')}>About</Link>
            </nav>
          </div>
        </header>

        {/* MAIN (biar footer tidak “naik”, ini yang penting) */}
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-10">
          {children}
        </main>

        {/* FOOTER (padding secukupnya) */}
        <footer className="border-t bg-white">
          <div className="max-w-6xl mx-auto px-4 py-4 text-sm text-gray-500 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
            <div>© {new Date().getFullYear()} NextBlog</div>
            <div>Built with Next.js App Router</div>
          </div>
        </footer>
      </body>
    </html>
  );
}
