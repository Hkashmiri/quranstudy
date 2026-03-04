"use client";

import { useEffect, useState } from "react";
import { getSettings, saveSettings } from "@/lib/settings";
import { SUPPORTED_LANGUAGES } from "@/lib/languages";
import Link from "next/link";

export default function SettingsPage() {
  const [language, setLanguage] = useState("en");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const settings = await getSettings();
        setLanguage(settings.language || "en");
      } catch (error) {
        console.error("Failed to load settings:", error);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  async function handleSave() {
    try {
      await saveSettings({
        language,
        showTranslation: true,
      });

      alert("Settings saved successfully.");
    } catch (error) {
      console.error("Failed to save settings:", error);
      alert("Error saving settings.");
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 text-white p-6">
        <p>Loading settings...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl">Settings</h1>
        <Link href="/" className="text-emerald-400 text-sm">
          ← Home
        </Link>
      </div>

      <label className="block mb-3 font-medium">
        Translation Language
      </label>

      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="bg-slate-800 p-2 rounded mb-6 w-full max-w-sm"
      >
        {SUPPORTED_LANGUAGES.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.name}
          </option>
        ))}
      </select>

      <button
        onClick={handleSave}
        className="bg-emerald-600 hover:bg-emerald-700 transition px-4 py-2 rounded"
      >
        Save Changes
      </button>
    </main>
  );
}