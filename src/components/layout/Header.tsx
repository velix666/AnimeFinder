import { Clapperboard, LogIn, Menu, Moon, Sun, X } from "lucide-react";
import { NavLink, Link } from "react-router-dom";
import { classNames } from "../../utils/classNames";

export function Header({ dark, setDark, openAuth, mobileOpen, setMobileOpen }: { dark: boolean; setDark: (v: boolean) => void; openAuth: () => void; mobileOpen: boolean; setMobileOpen: (v: boolean) => void }) {
  const links = [["/", "Главная"], ["/search", "Каталог"], ["/profile", "Мои списки"]];
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        <Link to="/" className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-500 text-white"><Clapperboard size={22} /></div><div><p className="text-lg font-black dark:text-white">AnimeFinder</p><p className="-mt-1 text-xs text-slate-500">CinemaHub</p></div></Link>
        <nav className="hidden items-center gap-2 md:flex">{links.map(([to, label]) => <NavLink key={to} to={to} className={({ isActive }) => classNames("rounded-full px-4 py-2 text-sm font-semibold", isActive ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10")}>{label}</NavLink>)}</nav>
        <div className="hidden items-center gap-2 md:flex"><button className="rounded-full p-2" onClick={() => setDark(!dark)}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button><button onClick={openAuth} className="rounded-full bg-violet-600 px-4 py-2 font-bold text-white"><LogIn className="mr-2 inline" size={17} />Войти</button></div>
        <button className="rounded-xl p-2 md:hidden" onClick={() => setMobileOpen(true)}><Menu /></button>
      </div>
      {mobileOpen && <div className="fixed inset-0 z-50 bg-slate-950/70 md:hidden" onClick={() => setMobileOpen(false)}><aside className="ml-auto h-full w-80 bg-white p-5 dark:bg-slate-950" onClick={(e) => e.stopPropagation()}><div className="mb-6 flex justify-between"><b>Меню</b><button onClick={() => setMobileOpen(false)}><X /></button></div><div className="grid gap-2">{links.map(([to, label]) => <NavLink key={to} to={to} onClick={() => setMobileOpen(false)} className="rounded-2xl bg-slate-100 px-4 py-3 font-semibold dark:bg-white/10">{label}</NavLink>)}</div></aside></div>}
    </header>
  );
}