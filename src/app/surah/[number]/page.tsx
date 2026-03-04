"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { fetchSurahWithTranslation } from "@/lib/quranLoader";
import { getSettings } from "@/lib/settings";
import {
  saveBookmark,
  removeBookmark,
  isBookmarked,
} from "@/lib/bookmarks";
import { parseTajweed } from "@/lib/tajweed";

interface Ayah {
  number: number;
  text: string;
  translation: string;
  audio: string;
}

interface Surah {
  number: number;
  englishName: string;
  name: string;
  ayahs: Ayah[];
}

export default function SurahDetail() {
  const params = useParams();
  const number = Number(params?.number);

  const [surah, setSurah] = useState<Surah | null>(null);
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(0); // re-render bookmarks cleanly

  useEffect(() => {
    async function init() {
      try {
        const settings = await getSettings();
        const found = await fetchSurahWithTranslation(
          number,
          settings.language
        );
        setSurah(found);
      } catch (error) {
        console.error("Error loading surah:", error);
      } finally {
        setLoading(false);
      }
    }

    if (!isNaN(number)) init();
  }, [number]);

  if (loading)
    return (
      <main className="min-h-screen bg-slate-950 text-white p-6">
        Loading...
      </main>
    );

  if (!surah)
    return (
      <main className="min-h-screen bg-slate-950 text-white p-6">
        Surah not found.
      </main>
    );

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6">
      <Link href="/surah" className="text-emerald-400">
        ← Back
      </Link>

      <h1 className="text-2xl my-6 text-center">
        {surah.englishName}
      </h1>

      <div className="space-y-10">
        {surah.ayahs.map((ayah) => {
          const bookmarkData = {
            surah: surah.number,
            ayah: ayah.number,
          };

          const bookmarked = isBookmarked(bookmarkData);

          return (
            <div
              key={ayah.number}
              className="bg-slate-800 p-6 rounded-2xl shadow-lg"
            >
              {/* Tajweed Arabic */}
              <div
              className="text-right text-3xl leading-loose font-arabic text-white"
                dangerouslySetInnerHTML={{
                  __html:
                    parseTajweed(ayah.text) +
                    `
                    <span class="inline-flex items-center justify-center w-9 h-9 rounded-full border border-emerald-400 text-sm text-emerald-400 mx-3 align-middle">
                      ${ayah.number}
                    </span>
                  `,
                }}
              />

              {/* Translation */}
              <div className="mt-5 text-sm opacity-80 leading-relaxed">
                {ayah.translation}
              </div>

              {/* Audio + Bookmark */}
              <div className="mt-6 flex items-center gap-4">
                <audio controls className="w-full">
                  <source src={ayah.audio} type="audio/mpeg" />
                </audio>

                <button
                  onClick={() => {
                    if (bookmarked) {
                      removeBookmark(bookmarkData);
                    } else {
                      saveBookmark(bookmarkData);
                    }

                    // trigger rerender without reload
                    setRefresh((prev) => prev + 1);
                  }}
                  className="text-2xl"
                >
                  {bookmarked ? "🔖" : "📑"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}