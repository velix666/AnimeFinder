export type ContentSource = "seed" | "tmdb" | "jikan";
export type ContentKind = "anime" | "movie" | "series" | "drama";
export type ContentStatus = "Онгоинг" | "Завершён" | "Вышел" | "Неизвестно";
export type UserListStatus = "watching" | "planned" | "completed";

export interface ContentTitle {
  uid: string;
  source: ContentSource;
  sourceId: number | string;
  mediaType?: "movie" | "tv" | "anime" | "ova" | "ona" | "special";
  title: string;
  originalTitle?: string;
  type: "Аниме" | "Фильм" | "Сериал" | "Дорама";
  year?: number;
  rating?: number;
  status: ContentStatus;
  genres: string[];
  poster?: string;
  backdrop?: string;
  description?: string;
  cast?: string[];
  trailer?: string;
}

export interface UserListItem {
  uid: string;
  source: ContentSource;
  sourceId: number | string;
  status: UserListStatus;
  titleSnapshot: string;
  posterSnapshot?: string;
  typeSnapshot: ContentTitle["type"];
  userRating?: number;
  note?: string;
  addedAt: number;
}

export type UserLists = Record<UserListStatus, UserListItem[]>;
