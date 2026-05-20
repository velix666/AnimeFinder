import type { ContentTitle as ServiceContentTitle } from "../types/content";
import { seedTitles } from "../data/titles";
import { dedupeContent } from "../utils/dedupe";
import { getJikanAnimeDetails, getTopJikanAnime, searchJikanAnime } from "./jikan";
import { getTmdbDetails, getTrendingTmdb, searchTmdb } from "./tmdb";

export async function getHomeContent(): Promise<ServiceContentTitle[]> {
  const [tmdb, anime] = await Promise.allSettled([getTrendingTmdb(), getTopJikanAnime()]);
  return dedupeContent([
    ...(tmdb.status === "fulfilled" ? tmdb.value : []),
    ...(anime.status === "fulfilled" ? anime.value : []),
    ...seedTitles,
  ]).slice(0, 40);
}

export async function searchContent(query: string): Promise<ServiceContentTitle[]> {
  if (!query.trim()) return seedTitles;
  const [tmdb, anime] = await Promise.allSettled([searchTmdb(query), searchJikanAnime(query)]);
  return dedupeContent([
    ...(anime.status === "fulfilled" ? anime.value : []),
    ...(tmdb.status === "fulfilled" ? tmdb.value : []),
    ...seedTitles.filter((x) => [x.title, x.originalTitle].join(" ").toLowerCase().includes(query.toLowerCase())),
  ]);
}

export async function getContentByUid(uid: string): Promise<ServiceContentTitle | null> {
  const seed = seedTitles.find((x) => x.uid === uid);
  if (seed) return seed;
  const [source, mediaOrId, maybeId] = uid.split(":");
  if (source === "jikan") return getJikanAnimeDetails(mediaOrId);
  if (source === "tmdb") return getTmdbDetails(mediaOrId as "movie" | "tv", maybeId);
  return null;
}
