import Link from 'next/link';
import { posts } from '../../data/posts';

export default function BlogList() {
  return (
    <section className="space-y-8">
      {/* Header */}
      <div className="rounded-3xl border bg-white p-8 shadow-sm">
        <p className="text-sm font-medium text-blue-600">Blog</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
          Artikel terbaru untuk belajar Next.js
        </h1>
        <p className="mt-3 text-gray-600 max-w-2xl">
          Kumpulan artikel singkat dengan contoh nyata App Router, dynamic routes, dan struktur folder yang rapi.
        </p>
      </div>

      {/* Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.id}
            className="group rounded-3xl border bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-center gap-2 text-xs">
              <span className="rounded-full bg-gray-100 px-3 py-1 text-gray-700">
                {post.author}
              </span>
              <span className="text-gray-400">•</span>
              <time className="text-gray-500">{post.date}</time>
            </div>

            <h2 className="mt-4 text-xl font-bold leading-snug group-hover:text-blue-600 transition">
              {post.title}
            </h2>

            <p className="mt-2 text-gray-600 line-clamp-3">
              {post.content}
            </p>

            <div className="mt-5">
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:underline"
              >
                Baca selengkapnya
                <span aria-hidden className="transition group-hover:translate-x-0.5">→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
