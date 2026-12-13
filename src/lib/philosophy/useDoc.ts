"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useDocRecord } from "./hooks";
import { setDoc } from "./repo2";

/**
 * Local-first JSON state for an interactive tool, persisted to IndexedDB (docs table)
 * with a short debounce so sliders stay smooth. Returns [value, setValue, loaded].
 */
export function useDoc<T>(id: string, fallback: T): [T, (next: T | ((prev: T) => T)) => void, boolean] {
  const rec = useDocRecord(id);
  const [local, setLocal] = useState<{ id: string; value: T } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pending = useRef<{ id: string; value: T } | null>(null);

  const stored = rec ? (rec.data as T) : undefined;
  const value = local && local.id === id ? local.value : (stored ?? fallback);
  const valueRef = useRef(value);
  useEffect(() => {
    valueRef.current = value;
  });

  const flush = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    const p = pending.current;
    pending.current = null;
    if (p) void setDoc(p.id, p.value);
  }, []);

  useEffect(() => flush, [flush, id]);

  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      const v = typeof next === "function" ? (next as (p: T) => T)(valueRef.current) : next;
      valueRef.current = v;
      setLocal({ id, value: v });
      pending.current = { id, value: v };
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(flush, 250);
    },
    [id, flush],
  );

  return [value, set, rec !== undefined];
}
