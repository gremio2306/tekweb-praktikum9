export default function AboutPage() {
  return (
    <section className="mx-auto max-w-6xl space-y-10">
      {/* HERO */}
      <div className="rounded-3xl border bg-white/90 p-10 shadow-sm">
        <p className="text-sm font-medium text-blue-600">About</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
          NextBlog — Aplikasi Blog Sederhana dengan Next.js App Router
        </h1>
        <p className="mt-4 text-gray-600 max-w-3xl leading-relaxed">
          Project ini dibuat untuk latihan konsep <b>File-system Routing</b>, <b>Layout</b>,
          <b> Navigasi Link</b>, dan <b>Dynamic Routes</b> menggunakan dummy data.
          Fokusnya adalah struktur rapi, UI nyaman dibaca, dan mudah dikembangkan.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            Next.js App Router
          </span>
          <span className="rounded-full bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700">
            Dynamic Routes
          </span>
          <span className="rounded-full bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700">
            Tailwind CSS
          </span>
        </div>
      </div>

      {/* STATS */}
      <div className="grid gap-5 sm:grid-cols-3">
        <div className="rounded-3xl border bg-white/90 p-6 shadow-sm">
          <p className="text-sm text-gray-500">Fokus</p>
          <p className="mt-2 text-2xl font-bold">Routing & Struktur</p>
          <p className="mt-2 text-gray-600">
            Folder = URL. Lebih simpel daripada konfigurasi route manual.
          </p>
        </div>

        <div className="rounded-3xl border bg-white/90 p-6 shadow-sm">
          <p className="text-sm text-gray-500">Target</p>
          <p className="mt-2 text-2xl font-bold">UI Profesional</p>
          <p className="mt-2 text-gray-600">
            Tampilan clean, konsisten, dan nyaman dilihat untuk demo & tugas.
          </p>
        </div>

        <div className="rounded-3xl border bg-white/90 p-6 shadow-sm">
          <p className="text-sm text-gray-500">Pengembangan</p>
          <p className="mt-2 text-2xl font-bold">Mudah Di-extend</p>
          <p className="mt-2 text-gray-600">
            Bisa lanjut ke API, database, auth, dan SEO.
          </p>
        </div>
      </div>

      {/* CONTENT */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border bg-white/90 p-8 shadow-sm">
          <h2 className="text-xl font-bold">Apa yang dipelajari?</h2>
          <ul className="mt-4 space-y-3 text-gray-700">
            <li className="flex gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-blue-600" />
              Membuat halaman dengan <b>page.jsx</b> berbasis folder.
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-blue-600" />
              Menggunakan <b>layout.js</b> untuk navbar yang persisten.
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-blue-600" />
              Navigasi cepat dengan <b>Link</b> (prefetch).
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-blue-600" />
              Dynamic route <b>/blog/[slug]</b> untuk detail artikel.
            </li>
          </ul>
        </div>

        <div className="rounded-3xl border bg-white/90 p-8 shadow-sm">
          <h2 className="text-xl font-bold">Rencana pengembangan</h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            Setelah tahap dummy data, kamu bisa upgrade project ini jadi blog sungguhan:
          </p>
          <div className="mt-4 grid gap-3">
            <div className="rounded-2xl bg-gray-50 p-4 border">
              <p className="font-semibold">✅ Data real</p>
              <p className="text-gray-600 text-sm">
                Ambil data dari API Route / database (MongoDB, MySQL, PostgreSQL).
              </p>
            </div>
            <div className="rounded-2xl bg-gray-50 p-4 border">
              <p className="font-semibold">✅ SEO & Metadata</p>
              <p className="text-gray-600 text-sm">
                Tambahkan metadata per artikel untuk tampil bagus di search engine.
              </p>
            </div>
            <div className="rounded-2xl bg-gray-50 p-4 border">
              <p className="font-semibold">✅ Auth Admin</p>
              <p className="text-gray-600 text-sm">
                Login untuk tambah/edit artikel (NextAuth / JWT).
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="rounded-3xl border bg-gradient-to-r from-blue-600 to-indigo-600 p-10 text-white shadow-sm">
        <h2 className="text-2xl font-bold">Siap lanjut ke halaman Blog?</h2>
        <p className="mt-2 text-white/90 max-w-2xl">
          Lihat daftar artikel dan coba buka detail artikel untuk menguji dynamic routing.
        </p>
        <a
          href="/blog"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-white px-5 py-2 font-semibold text-blue-700 hover:bg-white/90 transition"
        >
          Buka Blog →
        </a>
      </div>
    </section>
  );
}
