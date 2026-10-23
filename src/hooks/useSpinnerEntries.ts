/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import { useEffect, useRef, useState } from "react";
import type { Entry } from "@/components/spinner/types";
import { DEFAULT_TITLE } from "@/components/spinner/constants";

interface Options {
  storageKeys: { entries: string; title: string };
  maxEntries?: number;
  /** Called once with the entries restored from localStorage */
  onLoad?: (entries: Entry[]) => void;
}

/**
 * Entry list + title for a spinner, persisted to localStorage.
 */
export function useSpinnerEntries({ storageKeys, maxEntries, onLoad }: Options) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [title, setTitle] = useState(DEFAULT_TITLE);
  const [isLoaded, setIsLoaded] = useState(false);
  const onLoadRef = useRef(onLoad);

  // Load once on mount (localStorage isn't available during SSR)
  useEffect(() => {
    const savedTitle = localStorage.getItem(storageKeys.title);
    if (savedTitle) setTitle(savedTitle);

    const saved = localStorage.getItem(storageKeys.entries);
    if (saved) {
      try {
        const parsed: Entry[] = JSON.parse(saved);
        setEntries(parsed);
        onLoadRef.current?.(parsed);
      } catch (e) {
        console.error(e);
      }
    }
    setIsLoaded(true);
  }, [storageKeys.entries, storageKeys.title]);

  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem(storageKeys.entries, JSON.stringify(entries));
    localStorage.setItem(storageKeys.title, title);
  }, [entries, title, isLoaded, storageKeys.entries, storageKeys.title]);

  /** Returns the new list, or null if the entry was rejected */
  const addEntry = (name: string): Entry[] | null => {
    const val = name.trim();
    if (!val || entries.some((e) => e.name === val)) return null;
    if (maxEntries !== undefined && entries.length >= maxEntries) return null;
    const next = [...entries, { name: val, subItems: [] }];
    setEntries(next);
    return next;
  };

  /** Returns the new list */
  const removeEntry = (index: number): Entry[] => {
    const next = entries.filter((_, i) => i !== index);
    setEntries(next);
    return next;
  };

  const addSubItem = (index: number, value: string) => {
    const val = value.trim();
    if (!val) return false;
    setEntries(
      entries.map((e, i) =>
        i === index ? { ...e, subItems: [...e.subItems, val] } : e,
      ),
    );
    return true;
  };

  const removeSubItem = (index: number, subIndex: number) => {
    setEntries(
      entries.map((e, i) =>
        i === index
          ? { ...e, subItems: e.subItems.filter((_, si) => si !== subIndex) }
          : e,
      ),
    );
  };

  return {
    entries,
    title,
    setTitle,
    addEntry,
    removeEntry,
    addSubItem,
    removeSubItem,
  };
}
