"use client";

import { useEffect, useState } from "react";
import { loadQuran } from "@/lib/quranLoader";
import Link from "next/link";

export default function SurahPage() {
  const [surahs, setSurahs] = useState<any[]>([]);

  useEffect(() => {
    async function init() {
      const quran = await loadQuran();
      setSurahs(quran.surahs);
    }

    init();
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6">
      <h1 className="text-2xl mb-6">Choose Surah</h1>

      <div className="space-y-3">
        {surahs.map((surah) => (
          <Link
            key={surah.number}
            href={`/surah/${surah.number}`}
            className="block bg-slate-800 p-4 rounded-lg"
          >
            <div className="text-lg">
              {surah.englishName}
            </div>
            <div className="text-sm opacity-70">
              {surah.name}
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}