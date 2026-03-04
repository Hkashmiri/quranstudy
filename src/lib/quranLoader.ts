// src/lib/quranLoader.ts

export type Language = {
  code: string;
  name: string;
  nativeName: string;
  direction: "rtl" | "ltr";
};

const TRANSLATION_MAP: Record<string, string> = {
  en: "en.sahih",
  fr: "fr.hamidullah",
  de: "de.aburida",
  hi: "hi.farooq",
  es: "es.asad",
  bn: "bn.bengali",
  pt: "pt.elhayek",
  ru: "ru.kuliev",
  ur: "ur.jalandhry",
  fa: "fa.makarem",
  zh: "zh.jian",
};

export async function loadQuran() {
  const res = await fetch(
    "https://api.alquran.cloud/v1/quran/quran-uthmani"
  );

  if (!res.ok) throw new Error("Failed to load Quran");

  const data = await res.json();
  return data.data;
}

export async function fetchSurahWithTranslation(
  surahNumber: number,
  languageCode: string
) {
  try {
    const edition =
      TRANSLATION_MAP[languageCode] || TRANSLATION_MAP["en"];

    const res = await fetch(
      `https://api.alquran.cloud/v1/surah/${surahNumber}/editions/quran-tajweed,${edition},ar.alafasy`
    );

    if (!res.ok) throw new Error("Failed to fetch surah");

    const data = await res.json();

    const tajweed = data.data[0];
    const translation = data.data[1];
    const audioEdition = data.data[2];

    const mergedAyahs = tajweed.ayahs.map(
      (ayah: any, index: number) => ({
        number: ayah.number,
        text: ayah.text, // Tajweed HTML
        translation: translation.ayahs[index]?.text || "",
        audio: audioEdition.ayahs[index]?.audio || "",
      })
    );

    return {
      number: tajweed.number,
      englishName: tajweed.englishName,
      name: tajweed.name,
      ayahs: mergedAyahs,
    };
  } catch (error) {
    console.error("Surah fetch error:", error);
    throw error;
  }
}