const TAJWEED_COLORS: Record<string, string> = {
  h: "#8b5cf6",
  n: "#16a34a",
  g: "#16a34a",
  p: "#f59e0b",
  q: "#ef4444",
  m: "#3b82f6",
  l: "#ec4899",
  c: "#06b6d4",
  f: "#22c55e",
  i: "#eab308",
  o: "#f97316",
  d: "#6366f1",
};

export function parseTajweed(text: string): string {
  if (!text) return "";

  let clean = text;

  clean = clean.replace(
    /([a-z]):?\d*\[([^\]]+)\]/gi,
    (_, rule, content) => {
      const color = TAJWEED_COLORS[rule];
      if (!color) return content; // no forced color

      return `<span style="color:${color}">${content}</span>`;
    }
  );

  // Remove leftover brackets
  clean = clean.replace(/\[/g, "").replace(/\]/g, "");

  return clean;
}