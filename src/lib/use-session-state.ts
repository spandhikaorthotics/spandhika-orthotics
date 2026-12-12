"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * useState that is remembered for this browser tab (sessionStorage), so a
 * section comes back in the same state (selected tab, open item, filter…)
 * when the visitor returns with Back.
 *
 * The first render always uses `initial`, so server and client markup match;
 * the saved value is applied right after mount.
 */
export function useSessionState<T>(key: string, initial: T) {
  const storageKey = `so:state:${key}`;
  const [value, setValue] = useState<T>(initial);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const raw = window.sessionStorage.getItem(storageKey);
        if (raw !== null) setValue(JSON.parse(raw) as T);
      } catch {
        /* storage blocked or bad value: keep the default */
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, [storageKey]);

  const set = useCallback(
    (next: T) => {
      setValue(next);
      try {
        window.sessionStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        /* ignore */
      }
    },
    [storageKey],
  );

  return [value, set] as const;
}
