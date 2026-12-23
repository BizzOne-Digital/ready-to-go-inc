"use client";

import { useSyncExternalStore } from "react";
import { MAX_BASKET } from "@/lib/constants";

const KEY = "rtg-quote-basket";
const EMPTY: string[] = [];
const listeners = new Set<() => void>();
let snapshot: string[] | null = null;

function read(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string").slice(0, MAX_BASKET) : EMPTY;
  } catch {
    return EMPTY;
  }
}

const getSnapshot = () => (snapshot ??= read());

function write(next: string[]) {
  snapshot = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage can be blocked; the basket still works until the page is closed.
  }
  listeners.forEach((notify) => notify());
}

function onStorage(event: StorageEvent) {
  if (event.key !== KEY && event.key !== null) return;
  snapshot = null;
  listeners.forEach((notify) => notify());
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

const add = (slug: string) => {
  const current = getSnapshot();
  if (!current.includes(slug) && current.length < MAX_BASKET) write([...current, slug]);
};
const remove = (slug: string) => write(getSnapshot().filter((s) => s !== slug));
const clear = () => write([]);

export function useQuoteBasket() {
  const slugs = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
  return { slugs, isFull: slugs.length >= MAX_BASKET, add, remove, clear };
}
