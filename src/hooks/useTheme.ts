import { useEffect as useThemeEffect } from "react";
import { useLocalStorage as useThemeLocalStorage } from "./useLocalStorage";

export function useTheme() {
  const [dark, setDark] = useThemeLocalStorage("af-theme-dark", true);
  useThemeEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  return { dark, setDark };
}