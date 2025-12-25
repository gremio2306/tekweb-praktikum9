import Link from 'next/link';
import { posts } from '../../../data/posts';

export default async function BlogDetail({ params }) {
  const { slug } = await params;

  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-medium text-red-600">404</p>
        <h1 className="mt-2 text-2xl font-bold">Artikel tidak ditemukan</h1>
        <p className="mt-2 text-gray-600">
          Coba kembali ke daftar artikel dan pilih artikel yang tersedia.
        </p>
        <Link
          href="/blog"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-blue-600 px-5 py-2 text-white font-semibold hover:bg-blue-700 transition"
        >
          Kembali ke Blog
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl">
      {/* Back */}
      <div className="mb-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-blue-600 transition"
        >
          <span aria-hidden>←</span> Kembali ke daftar
        </Link>
      </div>

      {/* Header */}
      <header className="rounded-3xl border bg-white p-8 shadow-sm">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700 font-semibold">
            {post.author}
          </span>
          <span className="text-gray-400">•</span>
          <time className="text-gray-500">{post.date}</time>
          <span className="text-gray-400">•</span>
          <span className="rounded-full bg-gray-100 px-3 py-1 text-gray-700">
            {post.slug}
          </span>
        </div>

        <h1 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight">
          {post.title}
        </h1>

        <p className="mt-3 text-gray-600">
          Ringkasan: {post.content}
        </p>
      </header>

      {/* Content */}
      <section className="mt-6 rounded-3xl border bg-white p-8 shadow-sm">
        <div className="prose max-w-none">
          <p>{post.content}</p>
          <p>
            Kamu bisa kembangkan bagian ini jadi konten panjang, tambah paragraf, list, atau komponen lainnya.
          </p>
        </div>
      </section>
    </article>
  );
}
