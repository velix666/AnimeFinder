import type { ContentTitle as JikanContentTitle } from "../types/content";
import { normalizeJikanAnime } from "../utils/normalize";

const JIKAN_BASE = "https://api.jikan.moe/v4";

async function jikanFetch(path: string) {
  const res = await fetch(`${JIKAN_BASE}${path}`);
  if (!res.ok) throw new Error(`Jikan error: ${res.status}`);
  return res.json();
}

export async function searchJikanAnime(query: string): Promise<JikanContentTitle[]> {
  if (!query.trim()) return [];
  const data = await jikanFetch(`/anime?q=${encodeURIComponent(query)}&limit=12&sfw=true`);
  return (data?.data || []).map(normalizeJikanAnime).filter(Boolean);
}

export async function getTopJikanAnime(): Promise<JikanContentTitle[]> {
  const data = await jikanFetch("/top/anime?limit=12&sfw=true");
  return (data?.data || []).map(normalizeJikanAnime).filter(Boolean);
}

export async function getJikanAnimeDetails(id: string | number): Promise<JikanContentTitle | null> {
  const data = await jikanFetch(`/anime/${id}/full`);
  return normalizeJikanAnime(data?.data);
}
