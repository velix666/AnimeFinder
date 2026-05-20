import { useState as useAppState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Header } from "./components/layout/Header";
import { AuthModal } from "./components/auth/AuthModal";
import { HomePage } from "./pages/HomePage";
import { SearchPage } from "./pages/SearchPage";
import { DetailsPage } from "./pages/DetailsPage";
import { ProfilePage } from "./pages/ProfilePage";
import { useTheme } from "./hooks/useTheme";
import { useUserLists } from "./hooks/useUserLists";

export default function App() {
  const { dark, setDark } = useTheme();
  const { lists, addToList, removeFromList, rateItem } = useUserLists();
  const [authOpen, setAuthOpen] = useAppState(false);
  const [mobileOpen, setMobileOpen] = useAppState(false);

  return <BrowserRouter><div className="min-h-screen bg-slate-50 font-sans text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100"><Header dark={dark} setDark={setDark} openAuth={() => setAuthOpen(true)} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} /><Routes><Route path="/" element={<HomePage lists={lists} onAdd={addToList} />} /><Route path="/search" element={<SearchPage lists={lists} onAdd={addToList} />} /><Route path="/details/:uid" element={<DetailsPage lists={lists} onAdd={addToList} />} /><Route path="/profile" element={<ProfilePage lists={lists} removeFromList={removeFromList} rateItem={rateItem} />} /></Routes><footer className="mt-10 border-t border-slate-200 bg-white py-10 dark:border-white/10 dark:bg-slate-950"><div className="mx-auto max-w-7xl px-4 md:px-6"><p className="font-black dark:text-white">AnimeFinder / CinemaHub</p><p className="text-sm text-slate-500">React Router · TMDB · Jikan · localStorage fallback</p></div></footer><AuthModal open={authOpen} onClose={() => setAuthOpen(false)} /></div></BrowserRouter>;
}
