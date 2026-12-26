"use client";
import { useSyncExternalStore } from "react";

export type OS = "mac" | "windows" | "other";

function detect(): OS {
  const ua = navigator.userAgent;
  if (/Windows NT/.test(ua)) return "windows";
  // iPads say they are Macs, but no Mac has a touchscreen.
  if (/Macintosh/.test(ua) && navigator.maxTouchPoints < 2) return "mac";
  return "other";
}

const never = () => () => {};

/** The visitor's system. null in the server HTML and while hydrating, so the two always match. */
export const useOS = (): OS | null => useSyncExternalStore(never, detect, () => null);
