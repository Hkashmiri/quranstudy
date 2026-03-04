import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full bg-slate-900 border-b border-slate-800 px-6 py-4 flex justify-between items-center">
      <Link href="/" className="text-lg font-semibold text-emerald-500">
        Quran Study
      </Link>

      <div className="flex gap-3">
        <Link
          href="/settings"
          className="text-sm bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-md"
        >
          Settings
        </Link>

        <Link
          href="/"
          className="text-sm bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-md"
        >
          Home
        </Link>
      </div>
    </header>
  );
}