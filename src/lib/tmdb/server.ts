const TMDB_BASE = "https://api.themoviedb.org/3";

export function getTmdbKey(): string | undefined {
  return process.env.TMDB_API_KEY;
}

export async function tmdbGet<T>(
  path: string,
  searchParams?: Record<string, string | number | undefined>,
): Promise<T> {
  const key = getTmdbKey();
  if (!key) {
    throw new Error("TMDB_API_KEY is not configured");
  }
  const url = new URL(`${TMDB_BASE}${path.startsWith("/") ? path : `/${path}`}`);
  Object.entries(searchParams ?? {}).forEach(([k, v]) => {
    if (v !== undefined && v !== "") url.searchParams.set(k, String(v));
  });
  url.searchParams.set("api_key", key);
  const res = await fetch(url.toString(), { next: { revalidate: 60 * 30 } });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`TMDB ${res.status}: ${text.slice(0, 200)}`);
  }
  return res.json() as Promise<T>;
}

export const posterUrl = (path: string | null, size: "w342" | "w500" | "original" = "w500") =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : null;

export const backdropUrl = (
  path: string | null,
  size: "w780" | "w1280" | "original" = "w1280",
) => (path ? `https://image.tmdb.org/t/p/${size}${path}` : null);
