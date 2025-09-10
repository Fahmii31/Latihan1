import Link from "next/link";
import Image from "next/image";

export default function About() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 to-indigo-100 font-sans p-6">
      <div className="max-w-3xl w-full bg-white shadow-lg rounded-2xl p-10">
        {/* Foto Profil */}
        <div className="flex flex-col items-center mb-8">
         <Image
  src="/Fahmi.png" // letakkan foto di folder /public
  alt="Foto Fahmi Ahmad Fardani"
  width={300}
  height={300} // harus sama biar bulat
  className="rounded-full border-4 border-indigo-600 shadow-lg object-cover"
/>



          <h1 className="text-4xl font-extrabold text-indigo-700 mt-4">
            Fahmi Ahmad Fardani
          </h1>
          <p className="text-gray-600 text-lg">Mahasiswa Teknik Informatika</p>
        </div>

        {/* Perkenalan */}
        <section className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">👋 Perkenalan</h2>
          <p className="text-gray-700 leading-relaxed">
            Halo, saya <span className="font-semibold text-indigo-600">Fahmi Ahmad Fardani</span>, 
            seorang mahasiswa <span className="font-semibold">Teknik Informatika</span> yang 
            memiliki minat dalam <span className="font-semibold">Web Development</span>, 
            khususnya menggunakan <span className="font-semibold text-blue-600">Next.js</span> 
            dan <span className="font-semibold text-indigo-600">Tailwind CSS</span>.
          </p>
        </section>

        {/* Pendidikan */}
        <section className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">🎓 Pendidikan</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Universitas Politeknik Negeri Batam – Teknik Informatika (2024 - sekarang)</li>
            <li>MAN BATAM (2019 - 2022)</li>
          </ul>
        </section>

        {/* Skill */}
        <section className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">🛠️ Skill</h2>
          <div className="flex flex-wrap gap-2">
            <span className="px-4 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
              HTML & CSS
            </span>
            <span className="px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
              JavaScript
            </span>
            <span className="px-4 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
              React / Next.js
            </span>
            <span className="px-4 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
              Tailwind CSS
            </span>
            <span className="px-4 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">
              Laravel
            </span>
          </div>
        </section>

        {/* Proyek / Portofolio */}
        <section className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">💼 Proyek</h2>
          <ul className="space-y-3 text-gray-700">
            <li>
              <span className="font-semibold">E-Commerce Website</span> – Jual Beli Pakaian SD Negeri (Merah Putih).
            </li>
            <li>
              <span className="font-semibold">E-commerce Website</span> – Peralatan Elektronik Rumah.
            </li>
            <li>
              <span className="font-semibold">Sistem MyInternship</span> – Pengembangan Web MyInternship.
            </li>
          </ul>
        </section>

        {/* Tombol kembali */}
        <div className="text-center mt-8">
          <Link
            href="/"
            className="px-6 py-2 rounded-xl bg-indigo-600 text-white font-medium shadow-md hover:bg-indigo-700 hover:shadow-lg transition"
          >
            ⬅ Kembali ke Home
          </Link>
        </div>
      </div>
    </main>
  );
}
