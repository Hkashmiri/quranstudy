// src/lib/db.ts

export function getDB() {
  // Prevent SSR crash
  if (typeof window === "undefined") {
    return null;
  }

  return window.localStorage;
}