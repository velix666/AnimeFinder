import { useEffect as useSearchEffect, useMemo, useState as useSearchState } from "react";
import type { ContentTitle as SearchContentTitle, UserLists as SearchUserLists } from "../types/content";
import { searchContent } from "../services/contentService";
import { seedTitles as searchSeedTitles } from "../data/titles";
import { useDebounce } from "../hooks/useDebounce";
import { TitleCard as SearchTitleCard } from "../components/content/TitleCard";

export function SearchPage({ lists, onAdd }: { lists: SearchUserLists; onAdd: (item: SearchContentTitle, status: "planned") => void }) {
  const [items, setItems] = useSearchState<SearchContentTitle[]>(searchSeedTitles);
  const [query, setQuery] = useSearchState("");
  const [type, setType] = useSearchState("Все");
  const debounced = useDebounce(query);
  useSearchEffect(() => { searchContent(debounced).then(setItems); }, [debounced]);
  const filtered = useMemo(() => items.filter((x) => type === "Все" || x.type === type), [items, type]);
  return <main className="mx-auto max-w-7xl px-4 py-10 md:px-6"><h1 className="text-4xl font-black dark:text-white">Поиск контента</h1><p className="mt-2 text-slate-500">TMDB + Jikan + fallback. Найдено: {filtered.length}</p><div className="my-8 grid gap-3 md:grid-cols-[1fr_220px]"><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Найти тайтл..." className="h-12 rounded-2xl border bg-slate-50 px-4 dark:bg-white/5 dark:text-white" /><select value={type} onChange={(e) => setType(e.target.value)} className="h-12 rounded-2xl border bg-slate-50 px-4 dark:bg-white/5 dark:text-white"><option>Все</option><option>Аниме</option><option>Сериал</option><option>Фильм</option><option>Дорама</option></select></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">{filtered.map((item) => <SearchTitleCard key={item.uid} item={item} lists={lists} onAdd={onAdd} />)}</div></main>;
}
