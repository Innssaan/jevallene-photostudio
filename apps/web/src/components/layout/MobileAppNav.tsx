"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Camera,
  FolderOpen,
  Home,
  LayoutGrid,
  Sparkles,
  User,
} from "lucide-react";

interface MobileAppNavProps {
  locale: string;
}

export function MobileAppNav({ locale }: MobileAppNavProps) {
  const pathname = usePathname();
  const isId = locale === "id";

  const items = [
    { href: "/", icon: Home, label: isId ? "Beranda" : "Home" },
    { href: "/templates", icon: LayoutGrid, label: "Template" },
    { href: "/photobox", icon: Camera, label: "Photobox" },
    { href: "/editor", icon: Sparkles, label: "Editor" },
    { href: "/gallery", icon: FolderOpen, label: "Album" },
    { href: "/settings", icon: User, label: isId ? "Profil" : "Profile" },
  ];

  return (
    <nav
      aria-label="App Navigation"
      className="fixed left-3 right-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-30 mx-auto max-w-md rounded-full border border-brand-border bg-brand-surface/85 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.25)] p-1.5 grid grid-cols-6"
    >
      {items.map(({ href, icon: Icon, label }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`h-12 min-w-0 flex flex-col items-center justify-center gap-0.5 rounded-[24px] transition-all duration-200 active:scale-90 ${
              active ? "bg-brand-accentSoft text-brand-accent font-extrabold" : "text-brand-textMuted hover:text-brand-text font-semibold"
            }`}
          >
            <Icon className="w-5 h-5" strokeWidth={active ? 2.5 : 2} />
            <span className="text-[10px] leading-none">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
