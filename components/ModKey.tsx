"use client";
import { useOS } from "@/lib/useOS";

/** First key of the app's shortcut: Ctrl on Windows, Cmd otherwise. */
export default function ModKey() {
  return useOS() === "windows" ? "Ctrl" : "Cmd";
}
