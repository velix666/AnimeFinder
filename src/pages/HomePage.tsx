import { useEffect as useHomeEffect, useState as useHomeState } from "react";
import { Link as HomeLink } from "react-router-dom";
import { Search as HomeSearch, Sparkles } from "lucide-react";
import type { ContentTitle as HomeContentTitle, UserLists as HomeUserLists } from "../types/content";
import { getHomeContent } from "../services/contentService";
import { seedTitles as homeSeedTitles } from "../data/titles";
import { TitleCard as HomeTitleCard } from "../components/content/TitleCard";

export function HomePage({ lists, onAdd }: { lists: HomeUserLists; onAdd: (item: HomeContentTitle, status: "planned") => void }) {
  const [items, setItems] = useHomeState<HomeContentTitle[]>(homeSeedTitles);
  useHomeEffect(() => { getHomeContent().then(setItems); }, []);
  const popular = [...items].sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 6);
  const newest = [...items].sort((a, b) => (b.year || 0) - (a.year || 0)).slice(0, 6);
  const hero = popular[0] || homeSeedTitles[0];
  return <main><section className="relative overflow-hidden"><div className="absolute inset-0"><img src={hero.backdrop || hero.poster} className="h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/20" /></div><div className="relative mx-auto min-h-[560px] max-w-7xl px-4 py-24 md:px-6"><div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-violet-100"><Sparkles size={17} /> TMDB + Jikan + fallback</div><h1 className="max-w-4xl text-5xl font-black tracking-tight text-white md:text-7xl">Найди, что посмотреть сегодня вечером</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">Проект разделён по файлам, использует React Router, services и uid.</p><HomeLink to="/search" className="mt-8 inline-flex rounded-2xl bg-violet-600 px-7 py-3 font-bold text-white"><HomeSearch className="mr-2" size={19} /> Перейти к поиску</HomeLink></div></section><section className="mx-auto max-w-7xl px-4 py-10 md:px-6"><h2 className="mb-6 text-3xl font-black dark:text-white">Популярное сейчас</h2><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">{popular.map((item) => <HomeTitleCard key={item.uid} item={item} lists={lists} onAdd={onAdd} />)}</div></section><section className="mx-auto max-w-7xl px-4 py-10 md:px-6"><h2 className="mb-6 text-3xl font-black dark:text-white">Новинки</h2><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">{newest.map((item) => <HomeTitleCard key={item.uid} item={item} lists={lists} onAdd={onAdd} />)}</div></section></main>;
}
