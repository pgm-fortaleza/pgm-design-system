import { useId } from "react";

export function useStableId(id?: string) {
  const generated = useId().replace(/:/g, "");
  return id ?? `pgm-${generated}`;
}
