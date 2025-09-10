import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 font-sans p-6">
      {/* Hero Section */}
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl font-extrabold text-blue-700 drop-shadow-sm">
          Welcome 🚀
        </h1>
        <p className="mt-4 text-lg text-gray-700">
          Selamat datang di halaman utama dengan{" "}
          <span className="font-semibold text-blue-600">Next.js</span> &{" "}
          <span className="font-semibold text-indigo-600">Tailwind CSS</span>.
        </p>

        {/* Tombol Navigasi */}
        <nav className="mt-8 flex justify-center space-x-6">
          <Link
            href="/about"
            className="px-5 py-2 rounded-xl bg-blue-600 text-white font-medium shadow-md hover:bg-blue-700 hover:shadow-lg transition"
          >
            About
          </Link>
          <Link
            href="/profile"
            className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-medium shadow-md hover:bg-indigo-700 hover:shadow-lg transition"
          >
            Profile
          </Link>
        </nav>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-4 text-gray-500 text-sm">
        © {new Date().getFullYear()} My Website. All rights reserved.
      </footer>
    </main>
  );
}
