import { Bookmark, Star } from "lucide-react";
import { Link } from "react-router-dom";
import type { ContentTitle as CardContentTitle, UserLists as CardUserLists } from "../../types/content";

export function TitleCard({ item, lists, onAdd }: { item: CardContentTitle; lists: CardUserLists; onAdd: (item: CardContentTitle, status: "planned") => void }) {
  const inAnyList = Object.values(lists).some((list) => list.some((x) => x.uid === item.uid));
  return (
    <article className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200/80 transition hover:-translate-y-1 hover:shadow-2xl dark:bg-slate-900 dark:ring-white/10">
      <Link to={`/details/${encodeURIComponent(item.uid)}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden">
          <img src={item.poster || "https://picsum.photos/seed/fallback/600/900"} alt={item.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
          <div className="absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1 text-xs font-bold text-white backdrop-blur">{item.type}</div>
          <div className="absolute bottom-3 left-3 right-3">
            <div className="mb-2 flex items-center gap-1 text-amber-300"><Star size={16} fill="currentColor" /><span className="text-sm font-black text-white">{item.rating || "—"}</span></div>
            <h3 className="line-clamp-2 text-lg font-black leading-tight text-white">{item.title}</h3>
            <p className="mt-1 text-xs text-slate-200">{item.year || "—"} · {item.status}</p>
          </div>
        </div>
      </Link>
      <div className="p-4">
        <div className="mb-3 flex flex-wrap gap-1.5">
          {item.genres.slice(0, 3).map((genre) => <span key={genre} className="rounded-full bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-500/15 dark:text-violet-200">{genre}</span>)}
        </div>
        <div className="flex gap-2">
          <Link to={`/details/${encodeURIComponent(item.uid)}`} className="flex-1 rounded-2xl bg-slate-950 px-4 py-2 text-center font-bold text-white dark:bg-white dark:text-slate-950">Подробнее</Link>
          <button onClick={() => onAdd(item, "planned")} className={inAnyList ? "rounded-2xl border border-violet-400 px-4 text-violet-600" : "rounded-2xl border px-4"}><Bookmark size={17} /></button>
        </div>
      </div>
    </article>
  );
}
