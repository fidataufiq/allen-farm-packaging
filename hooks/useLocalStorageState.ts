import { useCallback, useMemo, useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
const memory = new Map<string, string>(); // cadangan bila localStorage tidak tersedia

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);

  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function readRaw(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return memory.get(key) ?? null;
  }
}

function writeRaw(key: string, value: string) {
  memory.set(key, value);

  try {
    localStorage.setItem(key, value);
  } catch {
    // tetap berjalan memakai cadangan di memori
  }

  listeners.forEach((listener) => listener());
}

function parse<T>(raw: string | null, fallback: T): T {
  if (raw === null) return fallback;

  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

// `fallback` harus konstanta di luar komponen supaya identitasnya stabil
export function useLocalStorageState<T>(key: string, fallback: T) {
  const raw = useSyncExternalStore(
    subscribe,
    () => readRaw(key),
    () => null,
  );

  const value = useMemo(() => parse(raw, fallback), [raw, fallback]);

  const setValue = useCallback(
    (update: (current: T) => T) => {
      writeRaw(key, JSON.stringify(update(parse(readRaw(key), fallback))));
    },
    [key, fallback],
  );

  return [value, setValue] as const;
}
