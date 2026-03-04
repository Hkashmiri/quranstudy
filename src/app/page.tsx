"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-6">
        Quran Study
      </h1>

      <Link
        href="/surah"
        className="bg-emerald-600 px-6 py-3 rounded-lg"
      >
        Start Memorizing
      </Link>
    </main>
  );
}