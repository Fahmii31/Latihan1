import Link from "next/link";

export default function Profile() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 font-sans p-6">
      <div className="text-center max-w-lg bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-4xl font-extrabold text-blue-700 mb-6">My Profile</h1>

        <div className="text-left space-y-3 text-gray-700">
          <p><span className="font-semibold text-blue-600">Nama:</span> Fahmi Ahmad Fardani</p>
          <p><span className="font-semibold text-blue-600">NIM:</span> 3312401017</p>
          <p><span className="font-semibold text-blue-600">Jurusan:</span> Teknik Informatika</p>
        </div>

        <div className="mt-8">
          <Link
            href="/"
            className="px-6 py-2 rounded-xl bg-blue-600 text-white font-medium shadow-md hover:bg-blue-700 hover:shadow-lg transition"
          >
            ⬅ Kembali ke Home
          </Link>
        </div>
      </div>
    </main>
  );
}
