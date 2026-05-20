import type { ContentTitle } from "../types/content";

const TMDB_IMAGE = "https://image.tmdb.org/t/p/w500";
const TMDB_BACKDROP = "https://image.tmdb.org/t/p/w1280";

export function getYear(date?: string): number | undefined {
  if (!date) return undefined;
  const year = Number(date.slice(0, 4));
  return Number.isFinite(year) ? year : undefined;
}

export function normalizeText(value = "") {
  return value.toLowerCase().trim().replace(/[^a-zа-яё0-9]+/gi, " ").replace(/\s+/g, " ");
}

export function normalizeTmdb(item: any): ContentTitle | null {
  if (!item || item.media_type === "person") return null;
  const isMovie = item.media_type === "movie" || Boolean(item.title);
  const mediaType = isMovie ? "movie" : "tv";
  const title = item.title || item.name || "Без названия";
  const originalTitle = item.original_title || item.original_name || title;

  return {
    uid: `tmdb:${mediaType}:${item.id}`,
    source: "tmdb",
    sourceId: item.id,
    mediaType,
    title,
    originalTitle,
    type: isMovie ? "Фильм" : "Сериал",
    year: getYear(item.release_date || item.first_air_date),
    rating: item.vote_average ? Number(item.vote_average.toFixed(1)) : undefined,
    status: isMovie ? "Вышел" : "Неизвестно",
    genres: [],
    poster: item.poster_path ? `${TMDB_IMAGE}${item.poster_path}` : undefined,
    backdrop: item.backdrop_path ? `${TMDB_BACKDROP}${item.backdrop_path}` : undefined,
    description: item.overview || "Описание пока недоступно.",
    cast: [],
  };
}

export function normalizeJikanAnime(item: any): ContentTitle | null {
  if (!item?.mal_id) return null;
  return {
    uid: `jikan:${item.mal_id}`,
    source: "jikan",
    sourceId: item.mal_id,
    mediaType: "anime",
    title: item.title_english || item.title || "Без названия",
    originalTitle: item.title_japanese || item.title,
    type: "Аниме",
    year: item.year || getYear(item.aired?.from),
    rating: item.score ? Number(item.score.toFixed(1)) : undefined,
    status: item.airing ? "Онгоинг" : "Завершён",
    genres: Array.isArray(item.genres) ? item.genres.map((g: any) => g.name) : [],
    poster: item.images?.jpg?.large_image_url || item.images?.webp?.large_image_url,
    backdrop: item.trailer?.images?.maximum_image_url || item.images?.jpg?.large_image_url,
    description: item.synopsis || "Описание пока недоступно.",
    cast: [],
    trailer: item.trailer?.embed_url,
  };
}