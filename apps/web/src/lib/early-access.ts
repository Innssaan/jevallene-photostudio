"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "jevallene.earlyAccessCode";
const CHANGE_EVENT = "jevallene:early-access";
// shortcut: the code ships in the client bundle; it only opens date-locked templates early.
// Move the check to the server if it ever gates something paid.
const VALID_CODES = ["DOOMSTARK"];

export function hasEarlyAccess(): boolean {
  try {
    return VALID_CODES.includes(window.localStorage.getItem(STORAGE_KEY) ?? "");
  } catch {
    return false;
  }
}

/** Saves the code when it is valid; returns whether it was accepted. */
export function redeemEarlyAccessCode(input: string): boolean {
  const code = input.trim().toUpperCase();
  if (!VALID_CODES.includes(code)) return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, code);
  } catch {
    // Private mode without storage: still unlock for this page view.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
  return true;
}

/** False during SSR and the first render, so the server and client markup match. */
export function useEarlyAccess(): boolean {
  const [unlocked, setUnlocked] = useState(false);
  useEffect(() => {
    let sessionUnlocked = false;
    const sync = () => setUnlocked(sessionUnlocked || hasEarlyAccess());
    const onRedeem = () => {
      sessionUnlocked = true;
      sync();
    };
    sync();
    window.addEventListener(CHANGE_EVENT, onRedeem);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, onRedeem);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return unlocked;
}
