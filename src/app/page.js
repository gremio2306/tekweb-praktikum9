import Link from 'next/link';
import { posts } from '../data/posts';

export default function HomePage() {
  const latest = posts.slice(0, 3);

  return (
    <section className="mx-auto max-w-6xl space-y-10">
      {/* HERO */}
      <div className="rounded-3xl border bg-white/90 p-10 shadow-sm overflow-hidden relative">
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-blue-100 blur-2xl opacity-70" />
        <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-indigo-100 blur-2xl opacity-70" />

        <p className="text-sm font-medium text-blue-600">NextBlog</p>
        <h1 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight">
          Belajar Next.js App Router dengan UI yang rapi dan modern
        </h1>
        <p className="mt-4 text-gray-600 max-w-2xl leading-relaxed">
          Project ini membantu kamu memahami <b>file-based routing</b>, <b>layout</b>,
          <b> navigasi Link</b>, dan <b>dynamic routes</b> melalui studi kasus blog sederhana.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/blog"
            className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-2.5 text-white font-semibold hover:bg-blue-700 transition shadow"
          >
            Jelajahi Blog →
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-2.5 text-gray-800 font-semibold hover:bg-gray-50 transition border"
          >
            Tentang Project
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            App Router
          </span>
          <span className="rounded-full bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700">
            Dynamic Routes
          </span>
          <span className="rounded-full bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700">
            Tailwind CSS
          </span>
        </div>
      </div>

      {/* FEATURE GRID */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-3xl border bg-white/90 p-7 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Routing</p>
          <h2 className="mt-2 text-xl font-bold">Folder = URL</h2>
          <p className="mt-2 text-gray-600">
            Tidak perlu konfigurasi route manual. Struktur folder otomatis jadi halaman.
          </p>
        </div>

        <div className="rounded-3xl border bg-white/90 p-7 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Layout</p>
          <h2 className="mt-2 text-xl font-bold">Navbar Persisten</h2>
          <p className="mt-2 text-gray-600">
            Navigasi tetap hidup saat pindah halaman, lebih konsisten dan profesional.
          </p>
        </div>

        <div className="rounded-3xl border bg-white/90 p-7 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Performance</p>
          <h2 className="mt-2 text-xl font-bold">Link Prefetch</h2>
          <p className="mt-2 text-gray-600">
            Perpindahan halaman terasa cepat karena Next.js menyiapkan halaman tujuan.
          </p>
        </div>
      </div>

      {/* LATEST POSTS */}
      <div className="rounded-3xl border bg-white/90 p-8 shadow-sm">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <p className="text-sm font-medium text-blue-600">Terbaru</p>
            <h2 className="mt-2 text-2xl font-bold">Artikel yang bisa kamu baca</h2>
            <p className="mt-2 text-gray-600">
              Contoh dynamic route: klik artikel untuk masuk ke <b>/blog/[slug]</b>.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:underline"
          >
            Lihat semua
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((post) => (
            <article
              key={post.id}
              className="group rounded-2xl border bg-white p-5 transition hover:shadow-md"
            >
              <div className="flex items-center gap-2 text-xs">
                <span className="rounded-full bg-gray-100 px-3 py-1 text-gray-700">
                  {post.author}
                </span>
                <span className="text-gray-400">•</span>
                <time className="text-gray-500">{post.date}</time>
              </div>

              <h3 className="mt-3 font-bold text-lg group-hover:text-blue-600 transition">
                {post.title}
              </h3>

              <p className="mt-2 text-gray-600 line-clamp-2">
                {post.content}
              </p>

              <div className="mt-4">
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-blue-600 font-semibold hover:underline"
                >
                  Baca →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* FINAL CTA */}
      <div className="rounded-3xl border bg-gradient-to-r from-slate-900 to-slate-700 p-10 text-white shadow-sm">
        <h2 className="text-2xl font-bold">Ingin lanjut upgrade project?</h2>
        <p className="mt-2 text-white/80 max-w-2xl">
          Setelah dummy data, kamu bisa tambah API Route, database, dan SEO metadata agar jadi blog “real”.
        </p>
        <Link
          href="/about"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-white px-6 py-2.5 font-semibold text-slate-900 hover:bg-white/90 transition"
        >
          Lihat roadmap →
        </Link>
      </div>
    </section>
  );
}
