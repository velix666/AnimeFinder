import type { ContentTitle as TmdbContentTitle } from "../types/content";
import { normalizeTmdb } from "../utils/normalize";

const TMDB_BASE = "https://api.themoviedb.org/3";
const TMDB_KEY = import.meta.env.VITE_TMDB_API_KEY as string | undefined;

async function tmdbFetch(path: string) {
  if (!TMDB_KEY) return null;
  const separator = path.includes("?") ? "&" : "?";
  const res = await fetch(`${TMDB_BASE}${path}${separator}api_key=${TMDB_KEY}&language=ru-RU&include_adult=false`);
  if (!res.ok) throw new Error(`TMDB error: ${res.status}`);
  return res.json();
}

export async function searchTmdb(query: string): Promise<TmdbContentTitle[]> {
  if (!query.trim()) return [];
  const data = await tmdbFetch(`/search/multi?query=${encodeURIComponent(query)}&page=1`);
  return (data?.results || []).map(normalizeTmdb).filter(Boolean);
}

export async function getTrendingTmdb(): Promise<TmdbContentTitle[]> {
  const data = await tmdbFetch("/trending/all/week");
  return (data?.results || []).map(normalizeTmdb).filter(Boolean);
}

export async function getTmdbDetails(mediaType: "movie" | "tv", id: string | number): Promise<TmdbContentTitle | null> {
  const data = await tmdbFetch(`/${mediaType}/${id}?append_to_response=videos,credits`);
  const normalized = normalizeTmdb({ ...data, media_type: mediaType });
  if (!normalized || !data) return normalized;
  const trailer = data.videos?.results?.find((v: any) => v.site === "YouTube" && v.type === "Trailer");
  return {
    ...normalized,
    genres: data.genres?.map((g: any) => g.name) || [],
    cast: data.credits?.cast?.slice(0, 8).map((c: any) => c.name) || [],
    trailer: trailer ? `https://www.youtube.com/embed/${trailer.key}` : undefined,
    status: mediaType === "movie" ? "Вышел" : data.status === "Ended" ? "Завершён" : "Онгоинг",
  };
}
