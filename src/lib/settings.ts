// src/lib/settings.ts

import { getDB } from "./db";

export interface AppSettings {
  language: string;
  showTranslation: boolean;
}

const DEFAULT_SETTINGS: AppSettings = {
  language: "en",
  showTranslation: true,
};

const STORAGE_KEY = "user_settings";

export async function getSettings(): Promise<AppSettings> {
  const db = getDB();
  if (!db) return DEFAULT_SETTINGS;

  const stored = db.getItem(STORAGE_KEY);
  if (!stored) return DEFAULT_SETTINGS;

  try {
    return JSON.parse(stored);
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function saveSettings(settings: AppSettings) {
  const db = getDB();
  if (!db) return;

  db.setItem(STORAGE_KEY, JSON.stringify(settings));
}