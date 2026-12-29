'use client';

import { useEffect, useState } from 'react';

/**
 * The current time in ms, updated every `intervalMs`. Pass `initial` (e.g. the
 * time the server rendered the page) so the first render matches the
 * server-rendered HTML.
 */
export function useNow(initial?: number, intervalMs = 1000): number {
  const [now, setNow] = useState(() => initial ?? Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}
