// src/lib/bookmarks.ts

const STORAGE_KEY = "quran_bookmarks";

export interface Bookmark {
  surah: number;
  ayah: number;
}

export function getBookmarks(): Bookmark[] {
  if (typeof window === "undefined") return [];

  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function saveBookmark(bookmark: Bookmark) {
  const bookmarks = getBookmarks();

  const exists = bookmarks.find(
    (b) =>
      b.surah === bookmark.surah &&
      b.ayah === bookmark.ayah
  );

  if (!exists) {
    bookmarks.push(bookmark);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(bookmarks)
    );
  }
}

export function removeBookmark(bookmark: Bookmark) {
  const bookmarks = getBookmarks().filter(
    (b) =>
      !(b.surah === bookmark.surah &&
        b.ayah === bookmark.ayah)
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(bookmarks)
  );
}

export function isBookmarked(bookmark: Bookmark) {
  return getBookmarks().some(
    (b) =>
      b.surah === bookmark.surah &&
      b.ayah === bookmark.ayah
  );
}