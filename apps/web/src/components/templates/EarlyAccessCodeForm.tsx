"use client";

import React, { useState } from "react";
import { KeyRound, Unlock } from "lucide-react";
import { redeemEarlyAccessCode, useEarlyAccess } from "@/lib/early-access";
import { useI18n } from "@/lib/i18n";

/** Lets anyone open the date-locked Doomsday collection early with a promo code. */
export function EarlyAccessCodeForm() {
  const { locale } = useI18n();
  const unlocked = useEarlyAccess();
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);
  const isId = locale === "id";

  if (unlocked) {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-[#22C55E]/60 bg-[#052E16] px-3 py-2 text-[12px] font-semibold text-[#4ADE80]">
        <Unlock className="w-4 h-4 shrink-0" />
        {isId ? "Kode diterima. Koleksi Doomsday sudah terbuka!" : "Code accepted. The Doomsday collection is unlocked!"}
      </div>
    );
  }

  return (
    <form
      className="flex flex-col gap-1.5"
      onSubmit={(e) => {
        e.preventDefault();
        setError(!redeemEarlyAccessCode(code));
      }}
    >
      <label htmlFor="early-access-code" className="text-[11px] font-semibold text-brand-textMuted">
        {isId ? "Punya kode akses awal? Buka sebelum 16 Des." : "Have an early-access code? Unlock before Dec 16."}
      </label>
      <div className="flex gap-2">
        <div className="relative flex-1">
          <KeyRound className="w-4 h-4 text-brand-textMuted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="early-access-code"
            type="text"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
              setError(false);
            }}
            placeholder={isId ? "Masukkan kode" : "Enter code"}
            aria-invalid={error}
            aria-describedby={error ? "early-access-error" : undefined}
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-brand-border bg-brand-bg text-sm font-mono uppercase tracking-wider focus:outline-none focus:border-[#22C55E]"
          />
        </div>
        <button
          type="submit"
          disabled={!code.trim()}
          className="shrink-0 px-4 py-2 rounded-xl bg-[#16A34A] text-white text-sm font-bold disabled:opacity-50"
        >
          {isId ? "Buka" : "Unlock"}
        </button>
      </div>
      {error && (
        <p id="early-access-error" role="alert" className="text-[11px] font-semibold text-[#F87171]">
          {isId ? "Kode tidak valid." : "Invalid code."}
        </p>
      )}
    </form>
  );
}
