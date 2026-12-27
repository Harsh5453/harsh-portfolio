// Leave VITE_API_URL empty for a static Vercel build.
export const base = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? "http://localhost:8080" : "")
).replace(/\/$/, "");
export const feed =
  "https://raw.githubusercontent.com/Harsh5453/portfolio-stats/main/stats.json";
export async function fetchStats() {
  for (const url of base ? [base + "/api/activity", feed] : [feed]) {
    try {
      const r = await fetch(url, {
        signal: AbortSignal.timeout(8000),
        cache: "no-store",
      });
      if (!r.ok) continue;
      const data = await r.json();
      if (validStats(data)) return data;
    } catch {
      /* Try the daily feed directly if the Java server is unavailable. */
    }
  }
  throw Error("No current data");
}
export function validStats(s) {
  const counts = s?.leetcode?.data?.submitStatsGlobal?.acSubmissionNum;
  return (
    ["github", "calendar", "leetcode"].every((k) =>
      Number.isFinite(Date.parse(s?.[k]?.updated)),
    ) &&
    Array.isArray(s.github.data) &&
    s.github.data.every(
      (x) => typeof x?.name === "string" && typeof x.pushed_at === "string",
    ) &&
    Array.isArray(s.calendar.data) &&
    s.calendar.data.length > 0 &&
    s.calendar.data.every((x) => Array.isArray(x) && x.length === 2) &&
    Array.isArray(counts) &&
    counts.some((x) => x.difficulty === "All" && x.count > 0) &&
    Number.isInteger(s.leetcode.data.userCalendar?.streak)
  );
}
