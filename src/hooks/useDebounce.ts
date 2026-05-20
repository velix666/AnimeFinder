import { useEffect as useDebounceEffect, useState as useDebounceState } from "react";

export function useDebounce<T>(value: T, delay = 350) {
  const [debounced, setDebounced] = useDebounceState(value);
  useDebounceEffect(() => {
    const id = window.setTimeout(() => setDebounced(value), delay);
    return () => window.clearTimeout(id);
  }, [value, delay]);
  return debounced;
}
