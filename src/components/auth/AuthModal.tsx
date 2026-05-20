import { useState as useAuthState } from "react";
import { X as AuthX } from "lucide-react";

export function AuthModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [email, setEmail] = useAuthState("");
  const [password, setPassword] = useAuthState("");
  const [error, setError] = useAuthState("");
  if (!open) return null;
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@") || !email.includes(".")) return setError("Введите корректный email.");
    if (password.length < 6) return setError("Пароль должен быть минимум 6 символов.");
    setError("");
    onClose();
  }
  return <div className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/70 p-4 backdrop-blur" onClick={onClose}><form onSubmit={submit} className="w-full max-w-md rounded-[2rem] bg-white p-6 shadow-2xl dark:bg-slate-900" onClick={(e) => e.stopPropagation()}><div className="mb-5 flex items-center justify-between"><h2 className="text-2xl font-black dark:text-white">Авторизация</h2><button type="button" onClick={onClose}><AuthX /></button></div><div className="grid gap-3"><input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="h-12 rounded-2xl border bg-slate-50 px-4 dark:bg-white/5 dark:text-white" /><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Пароль" className="h-12 rounded-2xl border bg-slate-50 px-4 dark:bg-white/5 dark:text-white" />{error && <p className="text-sm font-bold text-red-600">{error}</p>}<button type="submit" className="h-12 rounded-2xl bg-violet-600 font-bold text-white">Войти / Зарегистрироваться</button></div></form></div>;
}
