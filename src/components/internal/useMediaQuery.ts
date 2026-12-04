import { useCallback, useSyncExternalStore } from "react";

type Listener = () => void;

function mediaList(query: string): MediaQueryList | undefined {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined;
  const list = window.matchMedia(query) as MediaQueryList | undefined;
  return list && typeof list.matches === "boolean" ? list : undefined;
}

export function useMediaQuery(query: string, fallback = false): boolean {
  const subscribe = useCallback(
    (notify: Listener) => {
      const list = mediaList(query);
      if (!list) return () => undefined;
      if (typeof list.addEventListener === "function") {
        list.addEventListener("change", notify);
        return () => list.removeEventListener("change", notify);
      }
      if (typeof list.addListener === "function") {
        list.addListener(notify);
        return () => list.removeListener(notify);
      }
      return () => undefined;
    },
    [query],
  );
  const read = () => mediaList(query)?.matches ?? fallback;
  return useSyncExternalStore(subscribe, read, () => fallback);
}
