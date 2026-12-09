"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Camera, Check, Cloud, Film, FolderOpen, Heart, ImagePlus, Layers, Lock, Pencil, QrCode, Search, Sparkles } from "lucide-react";
import { BUILTIN_TEMPLATES, getSlotCount, isTemplateLocked } from "@photostudio/shared-types";
import {
  EditorSparkleIcon,
  GalleryFanIcon,
  Insta360LensIcon,
  PhotoboothFlashIcon,
  TemplatesStackIcon,
  TimelineClockIcon,
} from "@/components/icons/AnimatedStudioIcons";
import { TemplateCanvasPreview } from "@/components/templates/TemplateCanvasPreview";
import { InstallAppButton } from "@/components/layout/InstallAppButton";
import { openAuthModal, useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { useEarlyAccess } from "@/lib/early-access";
import { EarlyAccessCodeForm } from "@/components/templates/EarlyAccessCodeForm";
import { useIsNativeApp } from "@/lib/native-app";
import { getLocalProjects, type LocalProject } from "@/lib/local-store";
import { getSampleSlotImages } from "@/lib/sample-photos";

type HomeTab = "photobox" | "studio" | "galeri" | "doomsday";

const DOOMSDAY_UNLOCK_MS = Date.parse("2026-12-16T00:00:00+07:00");

function formatDoomsdayCountdown(nowMs: number | null, locale: string): string {
  if (nowMs === null) return locale === "id" ? "16 Des 2026" : "Dec 16, 2026";
  const diff = Math.max(0, DOOMSDAY_UNLOCK_MS - nowMs);
  if (diff <= 0) return locale === "id" ? "SUDAH TERBUKA!" : "NOW OPEN!";
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return locale === "id"
    ? `${days}h ${pad(hours)}j ${pad(mins)}m ${pad(secs)}d`
    : `${days}d ${pad(hours)}h ${pad(mins)}m ${pad(secs)}s`;
}

export default function HomePage() {
  const { locale, t } = useI18n();
  const { user, localProfile } = useAuth();
  const earlyAccess = useEarlyAccess();
  const router = useRouter();
  const isNativeApp = useIsNativeApp();
  const [recentProjects, setRecentProjects] = useState<LocalProject[]>([]);
  const [quickQuery, setQuickQuery] = useState("");
  const [activeTab, setActiveTab] = useState<HomeTab>("photobox");
  const [guestName, setGuestName] = useState("");
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState("");
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    setNowMs(Date.now());
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const doomCountdown = formatDoomsdayCountdown(nowMs, locale);

  useEffect(() => {
    setRecentProjects(getLocalProjects().slice(0, 8));
    try {
      const saved = localStorage.getItem("jevallene_guest_name");
      if (saved) setGuestName(saved);
    } catch {
      // ignore storage errors
    }
  }, []);

  const featuredTemplates = useMemo(
    () => BUILTIN_TEMPLATES.filter((tpl) => tpl.is_featured && !isTemplateLocked(tpl, undefined, user?.email, earlyAccess)).slice(0, 4),
    [user?.email, earlyAccess]
  );
  const photoboxTemplates = useMemo(
    () =>
      BUILTIN_TEMPLATES.filter(
        (tpl) => !isTemplateLocked(tpl, undefined, user?.email, earlyAccess) && (tpl.category === "photobox" || Boolean(tpl.document.canvas.overlayImage))
      ).slice(0, 4),
    [user?.email, earlyAccess]
  );
  const doomsdayTemplates = useMemo(
    () => BUILTIN_TEMPLATES.filter((tpl) => tpl.id.startsWith("doom-")),
    []
  );

  const quickMenu = [
    {
      href: "/templates",
      icon: TemplatesStackIcon,
      isCustom: true,
      title: t.nav.templates,
      bg: "var(--ps-tile-templates)",
      fg: "#111827",
      accent: "#FFFFFF",
    },
    {
      href: "/editor",
      icon: EditorSparkleIcon,
      isCustom: true,
      title: t.nav.editor,
      bg: "var(--ps-tile-editor)",
      fg: "#111827",
      accent: "#FFFFFF",
    },
    {
      href: "/photobox",
      icon: PhotoboothFlashIcon,
      isCustom: true,
      title: t.nav.photobox,
      bg: "var(--ps-tile-photobooth)",
      fg: "#111827",
      accent: "#FFFFFF",
    },
    {
      href: "/camera",
      icon: Camera,
      isCustom: false,
      title: locale === "id" ? "Kamera Eksternal" : "External Camera",
      bg: "#FFD3A8",
      fg: "#111827",
      accent: "#FFFFFF",
    },
    {
      href: "/editor?import=1",
      icon: Insta360LensIcon,
      isCustom: true,
      title: t.home.importPhoto,
      bg: "var(--ps-tile-insta360)",
      fg: "#111827",
      accent: "#FFFFFF",
    },
    {
      href: "/gallery",
      icon: GalleryFanIcon,
      isCustom: true,
      title: t.nav.gallery,
      bg: "var(--ps-tile-gallery)",
      fg: "#111827",
      accent: "#FFFFFF",
    },
    {
      href: "/timeline",
      icon: TimelineClockIcon,
      isCustom: true,
      title: t.nav.timeline,
      bg: "var(--ps-tile-timeline)",
      fg: "#111827",
      accent: "#FFFFFF",
    },
    {
      href: "/favorites",
      icon: Heart,
      isCustom: false,
      title: t.nav.favorites,
      bg: "var(--ps-tile-favorites)",
      fg: "#111827",
      accent: "#FFFFFF",
    },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = quickQuery.trim();
    router.push(q ? `/templates?q=${encodeURIComponent(q)}` : "/templates");
  };

  const loggedInName =
    user?.name || localProfile.name || user?.email?.split("@")[0] || guestName.trim() || null;
  const avatarSrc = user?.avatarUrl || localProfile.avatarUrl;
  const greetingText = loggedInName
    ? locale === "id"
      ? `Haii, ${loggedInName}!`
      : `Heyy, ${loggedInName}!`
    : locale === "id"
      ? "Haii Bestie!"
      : "Heyy Bestie!";

  const handleSaveGuestName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nameDraft.trim().slice(0, 24);
    setGuestName(cleaned);
    setEditingName(false);
    try {
      if (cleaned) {
        localStorage.setItem("jevallene_guest_name", cleaned);
      } else {
        localStorage.removeItem("jevallene_guest_name");
      }
    } catch {
      // ignore storage errors
    }
  };

  const tabs: {
    id: HomeTab;
    label: string;
    shortTag?: string;
    icon: React.ComponentType<{ className?: string }>;
    activeCls: string;
  }[] = [
    {
      id: "photobox",
      label: "Photobox",
      icon: Camera,
      activeCls: "bg-[#BCA7FF] text-[#111827] border-[#111827] shadow-[0_6px_18px_rgba(56,209,191,0.38)]",
    },
    {
      id: "studio",
      label: "Studio",
      icon: Sparkles,
      activeCls: "bg-[#FFB3D1] text-[#111827] border-[#111827] shadow-[0_6px_18px_rgba(210,241,89,0.38)]",
    },
    {
      id: "galeri",
      label: t.nav.gallery,
      icon: FolderOpen,
      activeCls: "bg-[#FF9EB5] text-[#111827] border-[#111827] shadow-[0_6px_18px_rgba(255,158,181,0.38)]",
    },
    {
      id: "doomsday",
      label: "Doomsday",
      shortTag: "16 Des",
      icon: Lock,
      activeCls: "bg-[#052E16] text-[#4ADE80] border-[#22C55E] shadow-[0_6px_18px_rgba(34,197,94,0.38)]",
    },
  ];

  if (isNativeApp) {
    return (
      <div className="space-y-4">
        {/* Compact Greeting + Search */}
        <section className="flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-full bg-brand-accent text-brand-onAccent flex items-center justify-center text-xs font-bold shrink-0 overflow-hidden border border-brand-borderStrong shadow-xs">
              {avatarSrc ? (
                <Image
                  src={avatarSrc}
                  alt={loggedInName || "Avatar"}
                  width={32}
                  height={32}
                  unoptimized
                  className="w-full h-full object-cover"
                />
              ) : (
                (loggedInName?.[0] || "J").toUpperCase()
              )}
            </div>
            <span className="text-sm font-extrabold text-brand-text truncate">
              {greetingText}
            </span>
          </div>

          <form onSubmit={handleSearch} className="relative w-40 shrink-0">
            <Search className="w-3.5 h-3.5 text-brand-textMuted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder={locale === "id" ? "Cari..." : "Search..."}
              className="w-full pl-8 pr-3 py-1.5 rounded-full bg-brand-surface border border-brand-border text-xs text-brand-text placeholder:text-brand-textMuted focus:outline-none focus:border-brand-accent transition-colors"
            />
          </form>
        </section>

        {/* GoPay-Style Primary Quick Action Card (Theme-Synced) */}
        <section className="rounded-2xl p-3.5 bg-gradient-to-br from-[#FFB3D1] to-[#BCA7FF] dark:from-[#1B2330] dark:to-[#141922] text-[#111827] dark:text-brand-text border border-brand-borderStrong ps-sticky-card">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-extrabold tracking-tight flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
              <span>Jevallene Studio</span>
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-white/85 dark:bg-brand-accentSoft border border-[#111827]/20 dark:border-brand-accent/40 text-[10px] font-bold text-[#111827] dark:text-brand-accent">
              {BUILTIN_TEMPLATES.length}+ Frame
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[
              { href: "/photobox", icon: Camera, label: "Photobox" },
              { href: "/editor?import=1", icon: ImagePlus, label: locale === "id" ? "Impor" : "Import" },
              { href: "/templates", icon: Layers, label: "Template" },
              { href: "/camera", icon: Sparkles, label: locale === "id" ? "Kamera" : "Camera" },
            ].map((act) => {
              const Icon = act.icon;
              return (
                <Link
                  key={act.href}
                  href={act.href}
                  className="group flex flex-col items-center gap-1.5 py-2.5 px-1 rounded-xl bg-white/90 dark:bg-brand-surfaceMuted border border-[#111827]/20 dark:border-brand-border hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
                >
                  <Icon className="w-5 h-5 text-[#111827] dark:text-brand-accent group-hover:scale-110 transition-transform" strokeWidth={2.3} />
                  <span className="text-[10px] font-extrabold text-[#111827] dark:text-brand-text leading-none">
                    {act.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* GoPay-Style 4x2 Shortcut Icons + Names Grid */}
        <section aria-label="Shortcuts" className="rounded-2xl bg-brand-surface border border-brand-border p-3.5 ps-sticky-card">
          <div className="grid grid-cols-4 gap-y-4 gap-x-2">
            {quickMenu.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col items-center text-center gap-1.5 active:scale-95 transition-transform"
              >
                <div
                  className="w-11 h-11 rounded-2xl flex items-center justify-center ps-sticky-tile group-hover:scale-105 transition-transform"
                  style={{ backgroundColor: item.bg, color: item.fg }}
                >
                  {item.isCustom ? (
                    (() => {
                      const CustomIcon = item.icon as React.ComponentType<{ className?: string; accent?: string }>;
                      return <CustomIcon className="w-5 h-5" accent={item.accent} />;
                    })()
                  ) : (
                    (() => {
                      const LucideIcon = item.icon as React.ComponentType<{ className?: string; strokeWidth?: number }>;
                      return <LucideIcon className="w-5 h-5" strokeWidth={2.2} />;
                    })()
                  )}
                </div>
                <span className="text-[10px] font-bold text-brand-text leading-tight line-clamp-1">
                  {item.title}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Compact Swipeable Ready-to-Shoot Frames */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between px-0.5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-brand-textMuted">
              {locale === "id" ? "Siap Jepret" : "Ready Frames"}
            </h2>
            <Link href="/templates" className="text-xs font-bold text-brand-accent hover:underline">
              {t.home.viewAll}
            </Link>
          </div>
          <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1.5">
            {photoboxTemplates.map((tpl) => (
              <Link
                key={tpl.id}
                href={`/photobox?template=${encodeURIComponent(tpl.id)}`}
                className="group shrink-0 w-28 rounded-2xl bg-brand-surface border border-brand-border p-2 flex flex-col gap-1.5 hover:-translate-y-0.5 active:scale-95 transition-all"
              >
                <div className="aspect-[3/4] rounded-xl bg-brand-surfaceMuted flex items-center justify-center p-1.5 overflow-hidden">
                  <TemplateCanvasPreview
                    document={tpl.document}
                    slotImages={getSampleSlotImages(getSlotCount(tpl.document))}
                    scale={0.13}
                    className="max-h-full w-auto object-contain group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
                <span className="text-[10px] font-bold text-brand-text truncate">
                  {locale === "id" ? tpl.title_id : tpl.title_en}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Native App: Avengers: Doomsday Hook & Locked Collection */}
        <section className="space-y-2.5">
          <div className="rounded-2xl bg-gradient-to-r from-[#040D08] via-[#072216] to-[#09090B] border border-[#22C55E]/60 p-3.5 text-[#F0FDF4]">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#22C55E]/20 border border-[#4ADE80]/40 text-[#86EFAC] text-[10px] font-extrabold uppercase tracking-wider">
                <Lock className="w-2.5 h-2.5" />
                {locale === "id" ? "Eksklusif 16 Des" : "Exclusive Dec 16"}
              </span>
              <Link href="/templates?q=doom" className="text-[11px] font-bold text-[#4ADE80] hover:underline">
                {t.home.viewAll}
              </Link>
            </div>
            <h2 className="text-[13px] font-extrabold mt-2 leading-snug">
              {locale === "id"
                ? "All hope lies in Doom. Siap abadikan momen nonton Avengers: Doomsday?"
                : "All hope lies in Doom. Ready for Avengers: Doomsday?"}
            </h2>
            <p className="text-[11px] text-[#BBF7D0]/80 mt-1">
              {locale === "id"
                ? "50 template IMAX Ticket, Post-Credits & Story — terbuka khusus 16 Desember."
                : "50 IMAX Ticket, Post-Credits & Story templates — unlocks Dec 16."}
            </p>
          </div>

          <div className="flex items-center justify-between px-0.5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-brand-textMuted">
              Avengers: Doomsday (16 Des)
            </h3>
            <Link href="/templates?q=doom" className="text-xs font-bold text-brand-accent hover:underline">
              {t.home.viewAll}
            </Link>
          </div>
          <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1.5">
            {doomsdayTemplates.slice(0, 6).map((tpl) => {
              const locked = isTemplateLocked(tpl, undefined, user?.email, earlyAccess);
              return (
                <Link
                  key={tpl.id}
                  href={locked ? "/templates?q=doom" : `/photobox?template=${encodeURIComponent(tpl.id)}`}
                  className="group shrink-0 w-28 rounded-2xl bg-brand-surface border border-brand-border p-2 flex flex-col gap-1.5"
                >
                  <div className="relative aspect-[3/4] rounded-xl bg-brand-surfaceMuted flex items-center justify-center p-1.5 overflow-hidden">
                    <TemplateCanvasPreview
                      document={tpl.document}
                      slotImages={getSampleSlotImages(getSlotCount(tpl.document))}
                      scale={0.13}
                      className={`max-h-full w-auto object-contain ${locked ? "blur-[2px] brightness-75" : ""}`}
                    />
                    {locked && (
                      <div className="absolute inset-0 bg-black/45 flex flex-col items-center justify-center gap-1 text-center p-1">
                        <Lock className="w-4 h-4 text-[#4ADE80]" />
                        <span className="px-1.5 py-0.5 rounded-full bg-[#052E16]/90 border border-[#22C55E]/60 text-[#DCFCE7] text-[9px] font-bold">
                          16 Des
                        </span>
                      </div>
                    )}
                  </div>
                  <span className="text-[10px] font-bold text-brand-text truncate">
                    {locale === "id" ? tpl.title_id : tpl.title_en}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Compact Recent Projects (if any) */}
        {user && recentProjects.length > 0 && (
          <section className="space-y-2.5">
            <div className="flex items-center justify-between px-0.5">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-brand-textMuted">
                {t.nav.gallery}
              </h2>
              <Link href="/gallery" className="text-xs font-bold text-brand-accent hover:underline">
                {t.home.viewAll}
              </Link>
            </div>
            <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1.5">
              {recentProjects.slice(0, 6).map((proj) => (
                <Link
                  key={proj.id}
                  href={`/editor?project=${encodeURIComponent(proj.id)}`}
                  className="group shrink-0 w-24 rounded-2xl bg-brand-surface border border-brand-border p-1.5 flex flex-col gap-1 hover:-translate-y-0.5 active:scale-95 transition-all"
                >
                  <div className="aspect-[3/4] rounded-xl bg-brand-surfaceMuted relative overflow-hidden">
                    <Image
                      src={proj.thumbnailDataUrl}
                      alt={proj.title}
                      fill
                      unoptimized
                      className="object-contain p-1 group-hover:scale-105 transition-transform duration-200"
                    />
                  </div>
                  <span className="text-[10px] font-semibold text-brand-text truncate">
                    {proj.title}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Greeting + Search Row (Clean Solid Colors) */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-[#FF9EB5] text-[#111827] flex items-center justify-center text-[13px] font-bold shrink-0 overflow-hidden ps-sticky-btn transition-transform duration-300 hover:scale-110 hover:rotate-6">
            {avatarSrc ? (
              <Image
                src={avatarSrc}
                alt={loggedInName || "Avatar"}
                width={36}
                height={36}
                unoptimized
                className="w-full h-full object-cover"
              />
            ) : loggedInName ? (
              loggedInName.charAt(0).toUpperCase()
            ) : (
              <Sparkles className="w-4 h-4 animate-pulse" />
            )}
          </div>
          <div>
            {editingName && !user ? (
              <form onSubmit={handleSaveGuestName} className="flex items-center gap-1.5">
                <input
                  type="text"
                  autoFocus
                  maxLength={24}
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  placeholder={locale === "id" ? "Nama kamu..." : "Your name..."}
                  className="h-7 px-2.5 rounded-full border border-brand-border bg-brand-surface text-[13px] font-semibold text-brand-text focus:outline-none focus:border-[#BCA7FF] w-36"
                />
                <button
                  type="submit"
                  aria-label="Save name"
                  className="w-7 h-7 rounded-full bg-[#FFB3D1] text-[#111827] flex items-center justify-center ps-sticky-btn"
                >
                  <Check className="w-3.5 h-3.5" />
                </button>
              </form>
            ) : (
              <div className="flex items-center gap-1.5">
                <h1 className="text-[16px] font-bold text-brand-text tracking-tight leading-tight">
                  {greetingText}
                </h1>
                {!user && (
                  <button
                    type="button"
                    onClick={() => {
                      setNameDraft(guestName);
                      setEditingName(true);
                    }}
                    title={locale === "id" ? "Ganti nama tanpa login" : "Set name without login"}
                    aria-label={locale === "id" ? "Ganti nama" : "Edit name"}
                    className="w-6 h-6 rounded-full bg-brand-surface text-brand-textMuted hover:text-brand-text flex items-center justify-center ps-sticky-btn"
                  >
                    <Pencil className="w-3 h-3" />
                  </button>
                )}
              </div>
            )}
            <p className="text-[12px] text-brand-textMuted">
              {locale === "id"
                ? "Siap bikin frame photobox & edit foto hari ini?"
                : "Ready to shoot photobox frames & edit photos today?"}
            </p>
          </div>
        </div>

        <form onSubmit={handleSearch} className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-brand-textMuted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={quickQuery}
            onChange={(e) => setQuickQuery(e.target.value)}
            placeholder={locale === "id" ? "Cari template..." : "Search templates..."}
            className="w-full pl-9 pr-4 py-2 rounded-full bg-brand-surface border border-brand-border text-[13px] text-brand-text placeholder:text-brand-textMuted focus:outline-none focus:border-[#BCA7FF] transition-colors"
          />
        </form>
      </section>

      {/* Hero hook: Doomsday theme — headline, two actions, tappable example frames */}
      <section
        aria-label="Mulai"
        className="rounded-3xl p-5 sm:p-7 bg-gradient-to-br from-[#030906] via-[#072617] to-[#140B09] border-2 border-[#22C55E]/70 text-[#F0FDF4] shadow-[0_14px_36px_rgba(5,46,22,0.35)] ps-sticky-card"
      >
        <p className="text-[11px] font-extrabold tracking-[0.18em] uppercase text-[#4ADE80]">
          {locale === "id"
            ? "AVENGERS: DOOMSDAY EDITION // PILIH FRAME FAVORITMU"
            : "AVENGERS: DOOMSDAY EDITION // PICK YOUR FAVORITE FRAME"}
        </p>
        <h2 className="mt-1.5 text-[22px] sm:text-[28px] font-black leading-tight tracking-tight text-white drop-shadow-[0_0_16px_rgba(74,222,128,0.35)]">
          {locale === "id" ? "Jepret. Pilih frame. Bagikan." : "Snap. Pick a frame. Share."}
        </h2>
        <p className="mt-1.5 text-[13px] sm:text-[14px] text-[#BBF7D0]/85 max-w-md">
          {locale === "id"
            ? "Tanpa ribet. Langsung jadi strip foto, tiket IMAX, atau GIF bertema Doomsday yang siap dikirim ke teman."
            : "No hassle. Get a Doomsday photo strip, IMAX ticket, or GIF ready to send to friends."}
        </p>
        <div className="mt-4 flex flex-col sm:flex-row gap-2.5">
          <Link
            href="/photobox"
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-[#22C55E] text-[#04130A] hover:bg-[#4ADE80] transition-colors text-[14px] font-extrabold ps-sticky-btn"
          >
            <Camera className="w-4 h-4" />
            {locale === "id" ? "Mulai Foto Sekarang" : "Start Shooting"}
          </Link>
          <Link
            href="/editor?import=1"
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-[#18181B]/90 text-[#F0FDF4] border border-[#4ADE80]/40 hover:bg-[#27272A] transition-colors text-[14px] font-bold ps-sticky-btn"
          >
            <Sparkles className="w-4 h-4 text-[#4ADE80]" />
            {locale === "id" ? "Edit Foto Saja" : "Just Edit a Photo"}
          </Link>
        </div>
        <p className="mt-5 text-[12px] font-bold text-[#86EFAC]">
          {locale === "id" ? "Contoh hasilnya. Ketuk yang kamu suka:" : "Examples. Tap the one you like:"}
        </p>
        <div className="mt-2 grid grid-cols-4 gap-2 sm:gap-3 max-w-xl">
          {photoboxTemplates.map((tpl, i) => (
            <Link
              key={tpl.id}
              href={`/photobox?template=${encodeURIComponent(tpl.id)}`}
              aria-label={`${locale === "id" ? "Pakai frame" : "Use frame"} ${locale === "id" ? tpl.title_id : tpl.title_en}`}
              className={`h-36 sm:h-48 rounded-2xl bg-[#09090B]/75 border border-[#22C55E]/35 p-1.5 flex items-center justify-center transition-transform hover:-translate-y-1 hover:rotate-0 active:scale-95 ${i % 2 ? "rotate-2" : "-rotate-2"}`}
            >
              <TemplateCanvasPreview
                document={tpl.document}
                slotImages={getSampleSlotImages(getSlotCount(tpl.document))}
                scale={0.2}
                className="object-contain shadow-md"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Beranda Hook Banner: Avengers: Doomsday Collection (Above Jevallene APK) */}
      <section
        aria-label="Avengers Doomsday Collection Hook"
        className="rounded-3xl bg-gradient-to-r from-[#040D08] via-[#072216] to-[#09090B] border-2 border-[#22C55E]/70 p-4 sm:p-5 text-[#F0FDF4] shadow-[0_10px_28px_rgba(5,46,22,0.28)]"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#22C55E]/20 border border-[#4ADE80]/50 text-[#86EFAC] text-[10px] font-extrabold uppercase tracking-wider">
                <Lock className="w-3 h-3" />
                {locale === "id" ? "Terbuka Khusus 16 Des" : "Unlocks Dec 16 Only"}
              </span>
              <span className="text-[11px] font-mono text-[#4ADE80]">
                AVENGERS: DOOMSDAY • 50 TEMPLATES
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#16A34A]/25 border border-[#4ADE80]/60 text-[#DCFCE7] text-[11px] font-mono font-bold">
                ⏱ {doomCountdown}
              </span>
            </div>
            <h2 className="text-[16px] sm:text-[18px] font-extrabold tracking-tight text-white">
              {locale === "id"
                ? "All hope lies in Doom. Siap abadikan momen nonton film Doomsday?"
                : "All hope lies in Doom. Ready to capture your Doomsday cinema moment?"}
            </h2>
            <p className="text-[12px] sm:text-[13px] text-[#BBF7D0]/85 max-w-2xl">
              {locale === "id"
                ? "Dari IMAX Cinema Ticket, Post-Credits Reaction, 3x2 Photobox, hingga IG & TikTok Story — eksklusif terbuka tanggal 16 Desember."
                : "From IMAX Cinema Tickets and Post-Credits Reactions to 3x2 Photobox & Stories — unlocking exclusively on December 16."}
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setActiveTab("doomsday");
                document.getElementById("home-tabs")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-[#22C55E] text-[#04130A] font-extrabold text-[12px] sm:text-[13px] hover:bg-[#4ADE80] transition-colors cursor-pointer"
            >
              <span>{locale === "id" ? "Intip Koleksi Doomsday" : "Preview Doomsday"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Dedicated Install Jevallene App Promo Banner (Below Doomsday Hook) */}
      <section aria-label="Install App Promo">
        <InstallAppButton locale={locale} variant="banner" />
      </section>

      {/* Colorful Animated 4-Tab Pill Bar */}
      <div id="home-tabs" className="w-full overflow-x-auto no-scrollbar pb-1">
        <div className="inline-flex min-w-full sm:min-w-0 items-center gap-2 p-1.5 rounded-2xl bg-brand-surface/90 border border-brand-border shadow-xs">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-[12px] sm:text-[13px] border transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${
                  isActive
                    ? `${tab.activeCls} font-extrabold`
                    : "border-transparent bg-brand-surfaceMuted/50 text-brand-textMuted hover:text-brand-text hover:bg-brand-surfaceMuted font-semibold"
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{tab.label}</span>
                {tab.shortTag && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[9px] font-extrabold ${
                      isActive ? "bg-[#111827] text-[#FDE047]" : "bg-[#FDE047]/25 text-brand-text"
                    }`}
                  >
                    {tab.shortTag}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: STUDIO — 2x2 Bento Explanation Cards + Visual Previews */}
      {activeTab === "studio" && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-brand-text">
              {locale === "id" ? "Studio & Editor Foto" : "Photo Studio & Editor"}
            </h2>
            <Link
              href="/editor"
              className="text-[13px] font-semibold text-[#D6457F] hover:underline"
            >
              {locale === "id" ? "Buka Editor" : "Open Editor"}
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Card 1: Editor & Crop */}
            <Link
              href="/editor"
              className="group rounded-2xl bg-[#FDE4CF] p-3.5 sm:p-4 flex flex-col justify-between gap-3 ps-sticky-card ps-scratch-surface"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[13px] sm:text-[14px] font-extrabold text-[#111827] leading-snug">
                    {locale === "id" ? "Editor & Crop" : "Editor & Crop"}
                  </div>
                  <p className="text-[11px] font-medium text-[#111827]/75 mt-0.5 line-clamp-2">
                    {locale === "id"
                      ? "Atur posisi tengah foto, tambah stiker & teks bebas."
                      : "Center-crop photos, add stickers & custom text."}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-xl bg-white/80 border border-[#111827] flex items-center justify-center shrink-0 text-[#111827]">
                  <ImagePlus className="w-4 h-4" />
                </div>
              </div>
              <div className="h-24 rounded-xl bg-[#18191C] p-2 flex items-center justify-center gap-2 overflow-hidden">
                <div className="w-14 h-14 rounded-lg border-2 border-[#FFB3D1] bg-white/10 grid grid-cols-3 grid-rows-3 shrink-0">
                  <div className="border-r border-b border-white/20" />
                  <div className="border-r border-b border-white/20" />
                  <div className="border-b border-white/20" />
                  <div className="border-r border-b border-white/20" />
                  <div className="border-r border-b border-white/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-[#FFB3D1]" />
                  </div>
                  <div className="border-b border-white/20" />
                </div>
                <div className="text-[10px] font-bold text-white/80 leading-tight">
                  <div>{locale === "id" ? "Geser & Zoom" : "Drag & Zoom"}</div>
                  <div className="text-[#FFB3D1] text-[9px] mt-0.5">1:1 · 3:4 · 4:5</div>
                </div>
              </div>
              <div className="flex items-center justify-between text-[11px] font-bold text-[#111827]">
                <span>{locale === "id" ? "Coba" : "Open"}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>

            {/* Card 2: 209+ Template HD */}
            <Link
              href="/templates"
              className="group rounded-2xl bg-[#E0E7FF] p-3.5 sm:p-4 flex flex-col justify-between gap-3 ps-sticky-card ps-scratch-surface"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[13px] sm:text-[14px] font-extrabold text-[#111827] leading-snug">
                    {BUILTIN_TEMPLATES.length}+ Template
                  </div>
                  <p className="text-[11px] font-medium text-[#111827]/75 mt-0.5 line-clamp-2">
                    {locale === "id"
                      ? "Korean 4-Cut, Polaroid, Spotify & frame 1:1."
                      : "Korean 4-Cut, Polaroid, Spotify & 1:1 frames."}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-xl bg-white/80 border border-[#111827] flex items-center justify-center shrink-0 text-[#111827]">
                  <Layers className="w-4 h-4" />
                </div>
              </div>
              <div className="h-24 rounded-xl bg-white/80 border border-[#111827]/15 p-1.5 flex items-center justify-center gap-2 overflow-hidden">
                <TemplateCanvasPreview
                  document={featuredTemplates[0].document}
                  slotImages={getSampleSlotImages(getSlotCount(featuredTemplates[0].document))}
                  scale={0.1}
                  className="h-20 w-auto rounded shadow-xs"
                />
                {featuredTemplates[1] && (
                  <TemplateCanvasPreview
                    document={featuredTemplates[1].document}
                    slotImages={getSampleSlotImages(getSlotCount(featuredTemplates[1].document))}
                    scale={0.1}
                    className="h-20 w-auto rounded shadow-xs hidden sm:block"
                  />
                )}
              </div>
              <div className="flex items-center justify-between text-[11px] font-bold text-[#111827]">
                <span>{locale === "id" ? "Lihat Semua" : "Browse"}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>

            {/* Card 3: Impor Banyak Foto */}
            <Link
              href="/editor?import=1"
              className="group rounded-2xl bg-[#EAE3FF] p-3.5 sm:p-4 flex flex-col justify-between gap-3 ps-sticky-card ps-scratch-surface"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[13px] sm:text-[14px] font-extrabold text-[#111827] leading-snug">
                    {locale === "id" ? "Impor Sekaligus" : "Batch Import"}
                  </div>
                  <p className="text-[11px] font-medium text-[#111827]/75 mt-0.5 line-clamp-2">
                    {locale === "id"
                      ? "Pilih banyak foto langsung isi semua slot frame."
                      : "Pick multiple photos from gallery at once."}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-xl bg-white/80 border border-[#111827] flex items-center justify-center shrink-0 text-[#111827]">
                  <Sparkles className="w-4 h-4" />
                </div>
              </div>
              <div className="h-24 rounded-xl bg-white/80 border border-[#111827]/15 p-2 grid grid-cols-2 gap-1.5">
                {[1, 2, 3, 4].map((slot) => (
                  <div
                    key={slot}
                    className="rounded-lg bg-[#BCA7FF]/25 border border-[#111827]/20 flex items-center justify-center text-[10px] font-bold text-[#111827]"
                  >
                    #{slot} ✓
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between text-[11px] font-bold text-[#111827]">
                <span>{locale === "id" ? "Impor" : "Import"}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>

            {/* Card 4: Efek Retro & Filter */}
            <Link
              href="/editor"
              className="group rounded-2xl bg-[#FFE4E6] p-3.5 sm:p-4 flex flex-col justify-between gap-3 ps-sticky-card ps-scratch-surface"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[13px] sm:text-[14px] font-extrabold text-[#111827] leading-snug">
                    {locale === "id" ? "Efek Retro & Filter" : "Retro FX & Filters"}
                  </div>
                  <p className="text-[11px] font-medium text-[#111827]/75 mt-0.5 line-clamp-2">
                    {locale === "id"
                      ? "Soft Glow, Film Grain 35mm & Date Stamp oranye."
                      : "Soft Glow, 35mm Film Grain & orange Date Stamp."}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-xl bg-white/80 border border-[#111827] flex items-center justify-center shrink-0 text-[#111827]">
                  <Film className="w-4 h-4" />
                </div>
              </div>
              <div className="h-24 rounded-xl bg-gradient-to-br from-stone-900 to-amber-950 p-2.5 flex flex-col justify-between">
                <div className="flex items-center gap-1">
                  <span className="px-1.5 py-0.5 rounded bg-white/15 text-[8px] font-bold text-white">GLOW</span>
                  <span className="px-1.5 py-0.5 rounded bg-white/15 text-[8px] font-bold text-white">GRAIN</span>
                </div>
                <div className="text-right font-mono text-xs font-bold text-[#FF7A1A]">
                  &apos;26 11 19
                </div>
              </div>
              <div className="flex items-center justify-between text-[11px] font-bold text-[#111827]">
                <span>{locale === "id" ? "Pakai Efek" : "Try FX"}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* TAB 2: PHOTOBOX — 2x2 Bento Explanation Cards + Visual Previews */}
      {activeTab === "photobox" && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-brand-text">
              {locale === "id" ? "Fitur Photobox Live" : "Live Photobox Features"}
            </h2>
            <Link
              href="/photobox"
              className="text-[13px] font-semibold text-[#D6457F] hover:underline"
            >
              {t.home.startPhotobox}
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Card 1: Photobox 4-Cut */}
            <Link
              href={`/photobox?template=${encodeURIComponent(photoboxTemplates[0].id)}`}
              className="group rounded-2xl bg-[#EAE3FF] p-3.5 sm:p-4 flex flex-col justify-between gap-3 ps-sticky-card ps-scratch-surface"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[13px] sm:text-[14px] font-extrabold text-[#111827] leading-snug">
                    Photobox 4-Cut
                  </div>
                  <p className="text-[11px] font-medium text-[#111827]/75 mt-0.5 line-clamp-2">
                    {locale === "id"
                      ? "Jepret beruntun pakai timer & preview frame real-time."
                      : "Auto-shoot timer with real-time frame preview."}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-xl bg-white/80 border border-[#111827] flex items-center justify-center shrink-0 text-[#111827]">
                  <Camera className="w-4 h-4" />
                </div>
              </div>
              <div className="h-40 sm:h-48 rounded-xl bg-white/90 border border-[#111827]/15 p-2.5 flex items-center justify-center gap-3 overflow-hidden">
                <TemplateCanvasPreview
                  document={photoboxTemplates[0].document}
                  slotImages={getSampleSlotImages(getSlotCount(photoboxTemplates[0].document))}
                  scale={0.22}
                  className="max-h-full max-w-full w-auto h-auto object-contain rounded-md shadow-sm group-hover:scale-[1.03] transition-transform"
                />
                {photoboxTemplates[1] && (
                  <TemplateCanvasPreview
                    document={photoboxTemplates[1].document}
                    slotImages={getSampleSlotImages(getSlotCount(photoboxTemplates[1].document))}
                    scale={0.22}
                    className="max-h-full max-w-full w-auto h-auto object-contain rounded-md shadow-sm hidden sm:block group-hover:scale-[1.03] transition-transform"
                  />
                )}
              </div>
              <div className="flex items-center justify-between text-[11px] font-bold text-[#111827]">
                <span>{locale === "id" ? "Mulai Foto" : "Shoot"}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>

            {/* Card 2: GIF Boomerang */}
            <Link
              href="/photobox"
              className="group rounded-2xl bg-[#FFB3D1] p-3.5 sm:p-4 flex flex-col justify-between gap-3 ps-sticky-card ps-scratch-surface"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[13px] sm:text-[14px] font-extrabold text-[#111827] leading-snug">
                    GIF Boomerang
                  </div>
                  <p className="text-[11px] font-medium text-[#111827]/75 mt-0.5 line-clamp-2">
                    {locale === "id"
                      ? "Momen countdown jadi strip GIF bergerak & QR."
                      : "Countdown burst turns into animated GIF & QR."}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-xl bg-white/80 border border-[#111827] flex items-center justify-center shrink-0 text-[#111827]">
                  <Film className="w-4 h-4" />
                </div>
              </div>
              <div className="h-24 rounded-xl bg-[#111827] p-2 flex items-center justify-between gap-2">
                <div className="flex flex-col gap-1 flex-1">
                  <span className="px-1.5 py-0.5 rounded bg-[#FF9EB5] text-[#111827] text-[8px] font-black w-fit">
                    BOOMERANG .GIF
                  </span>
                  <span className="text-[10px] font-bold text-white/80">
                    {locale === "id" ? "Sync ke QR & Cloud" : "Synced to QR & Cloud"}
                  </span>
                </div>
                <div className="w-12 h-full rounded-lg bg-white/15 border border-white/20 flex items-center justify-center">
                  <Film className="w-5 h-5 text-[#FFB3D1]" />
                </div>
              </div>
              <div className="flex items-center justify-between text-[11px] font-bold text-[#111827]">
                <span>{locale === "id" ? "Rekam GIF" : "Create GIF"}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>

            {/* Card 3: Tirai Studio AI */}
            <Link
              href="/photobox"
              className="group rounded-2xl bg-[#E0E7FF] p-3.5 sm:p-4 flex flex-col justify-between gap-3 ps-sticky-card ps-scratch-surface"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[13px] sm:text-[14px] font-extrabold text-[#111827] leading-snug">
                    {locale === "id" ? "Tirai Studio AI" : "AI Studio Curtains"}
                  </div>
                  <p className="text-[11px] font-medium text-[#111827]/75 mt-0.5 line-clamp-2">
                    {locale === "id"
                      ? "Ganti background kamera langsung tanpa green screen."
                      : "Swap live camera background without green screen."}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-xl bg-white/80 border border-[#111827] flex items-center justify-center shrink-0 text-[#111827]">
                  <Sparkles className="w-4 h-4" />
                </div>
              </div>
              <div className="h-24 rounded-xl bg-white/80 border border-[#111827]/15 p-2 flex items-center justify-around">
                {["#E11D48", "#38BDF8", "#F472B6", "#111827"].map((clr) => (
                  <div
                    key={clr}
                    className="w-6 h-16 rounded-md border border-[#111827]/30 shadow-xs"
                    style={{ backgroundColor: clr }}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between text-[11px] font-bold text-[#111827]">
                <span>{locale === "id" ? "Pilih Tirai" : "Try BG"}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>

            {/* Card 4: Kamera Eksternal */}
            <Link
              href="/camera"
              className="group rounded-2xl bg-[#FFD3A8] p-3.5 sm:p-4 flex flex-col justify-between gap-3 ps-sticky-card ps-scratch-surface"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[13px] sm:text-[14px] font-extrabold text-[#111827] leading-snug">
                    {locale === "id" ? "Kamera Eksternal" : "External Camera"}
                  </div>
                  <p className="text-[11px] font-medium text-[#111827]/75 mt-0.5 line-clamp-2">
                    {locale === "id"
                      ? "Hubungkan Webcam HD, DSLR, atau Insta360."
                      : "Connect HD Webcam, DSLR, or Insta360."}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-xl bg-white/80 border border-[#111827] flex items-center justify-center shrink-0 text-[#111827]">
                  <Camera className="w-4 h-4" />
                </div>
              </div>
              <div className="h-24 rounded-xl bg-[#111827] p-2.5 flex items-center justify-center gap-2.5">
                <div className="w-12 h-12 rounded-full border-4 border-zinc-600 bg-zinc-900 flex items-center justify-center">
                  <div className="w-5 h-5 rounded-full bg-[#BCA7FF]/60 border border-white/40" />
                </div>
                <div className="text-[10px] font-bold text-white leading-tight">
                  <div>USB / HDMI</div>
                  <div className="text-[#FFD3A8] text-[9px] mt-0.5">1080p Ready</div>
                </div>
              </div>
              <div className="flex items-center justify-between text-[11px] font-bold text-[#111827]">
                <span>{locale === "id" ? "Hubungkan" : "Connect"}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* TAB 3: ALBUM (GALERI) — 2x2 Bento Explanation Cards + Visual Previews */}
      {activeTab === "galeri" && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-brand-text">
              {locale === "id" ? "Album, Linimasa & Cloud" : "Albums, Timeline & Cloud"}
            </h2>
            <Link
              href="/gallery"
              className="text-[13px] font-semibold text-[#D6457F] hover:underline"
            >
              {t.home.viewAll}
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Card 1: Album & Proyek Tersimpan */}
            <Link
              href="/gallery"
              className="group rounded-2xl bg-[#FF9EB5] p-3.5 sm:p-4 flex flex-col justify-between gap-3 ps-sticky-card ps-scratch-surface"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[13px] sm:text-[14px] font-extrabold text-[#111827] leading-snug">
                    {t.nav.gallery}
                  </div>
                  <p className="text-[11px] font-medium text-[#111827]/75 mt-0.5 line-clamp-2">
                    {locale === "id"
                      ? "Semua hasil Save Hasil tersimpan rapi & bisa diedit ulang."
                      : "All saved results stored neatly for re-editing."}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-xl bg-white/80 border border-[#111827] flex items-center justify-center shrink-0 text-[#111827]">
                  <FolderOpen className="w-4 h-4" />
                </div>
              </div>
              <div className="h-24 rounded-xl bg-white/80 border border-[#111827]/15 p-1.5 flex items-center justify-center relative overflow-hidden">
                {user && recentProjects.length > 0 ? (
                  <Image
                    src={recentProjects[0].thumbnailDataUrl}
                    alt={recentProjects[0].title}
                    fill
                    unoptimized
                    className="object-contain p-1.5"
                  />
                ) : (
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#111827]/70">
                    <FolderOpen className="w-5 h-5" />
                    <span>{locale === "id" ? "Koleksi Foto" : "Photo Collection"}</span>
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between text-[11px] font-bold text-[#111827]">
                <span>{locale === "id" ? "Buka Album" : "Open Album"}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>

            {/* Card 2: Linimasa Aktivitas */}
            <Link
              href="/timeline"
              className="group rounded-2xl bg-[#EAE3FF] p-3.5 sm:p-4 flex flex-col justify-between gap-3 ps-sticky-card ps-scratch-surface"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[13px] sm:text-[14px] font-extrabold text-[#111827] leading-snug">
                    {t.nav.timeline}
                  </div>
                  <p className="text-[11px] font-medium text-[#111827]/75 mt-0.5 line-clamp-2">
                    {locale === "id"
                      ? "Catatan otomatis setiap jepretan & unduhanmu."
                      : "Automatic history of every capture & download."}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-xl bg-white/80 border border-[#111827] flex items-center justify-center shrink-0 text-[#111827]">
                  <Check className="w-4 h-4" />
                </div>
              </div>
              <div className="h-24 rounded-xl bg-white/80 border border-[#111827]/15 p-2 flex flex-col justify-center gap-1.5">
                {[
                  locale === "id" ? "Save Hasil Photobox" : "Photobox Saved",
                  locale === "id" ? "Edit Strip 4-Cut" : "4-Cut Strip Edited",
                ].map((ev) => (
                  <div key={ev} className="flex items-center gap-1.5 text-[10px] font-bold text-[#111827]">
                    <span className="w-2 h-2 rounded-full bg-[#BCA7FF] shrink-0" />
                    <span className="truncate">{ev}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between text-[11px] font-bold text-[#111827]">
                <span>{locale === "id" ? "Lihat Linimasa" : "View Timeline"}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>

            {/* Card 3: Template Favorit */}
            <Link
              href="/favorites"
              className="group rounded-2xl bg-[#E0E7FF] p-3.5 sm:p-4 flex flex-col justify-between gap-3 ps-sticky-card ps-scratch-surface"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[13px] sm:text-[14px] font-extrabold text-[#111827] leading-snug">
                    {t.nav.favorites}
                  </div>
                  <p className="text-[11px] font-medium text-[#111827]/75 mt-0.5 line-clamp-2">
                    {locale === "id"
                      ? "Simpan bingkai andalanmu biar gampang dicari."
                      : "Bookmark your go-to frames for quick access."}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-xl bg-white/80 border border-[#111827] flex items-center justify-center shrink-0 text-[#111827]">
                  <Heart className="w-4 h-4" />
                </div>
              </div>
              <div className="h-24 rounded-xl bg-white/80 border border-[#111827]/15 p-1.5 flex items-center justify-center">
                <TemplateCanvasPreview
                  document={photoboxTemplates[0].document}
                  slotImages={getSampleSlotImages(getSlotCount(photoboxTemplates[0].document))}
                  scale={0.1}
                  className="h-20 w-auto rounded shadow-xs"
                />
              </div>
              <div className="flex items-center justify-between text-[11px] font-bold text-[#111827]">
                <span>{locale === "id" ? "Cek Favorit" : "Check"}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>

            {/* Card 4: Cloud & QR Code */}
            <Link
              href="/gallery"
              className="group rounded-2xl bg-[#FEF3C7] p-3.5 sm:p-4 flex flex-col justify-between gap-3 ps-sticky-card ps-scratch-surface"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[13px] sm:text-[14px] font-extrabold text-[#111827] leading-snug">
                    {locale === "id" ? "Cloud & QR Sync" : "Cloud & QR Sync"}
                  </div>
                  <p className="text-[11px] font-medium text-[#111827]/75 mt-0.5 line-clamp-2">
                    {locale === "id"
                      ? "Simpan online 100 MB & bagikan link lewat QR."
                      : "100 MB cloud storage & instant QR share."}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-xl bg-white/80 border border-[#111827] flex items-center justify-center shrink-0 text-[#111827]">
                  <Cloud className="w-4 h-4" />
                </div>
              </div>
              <div className="h-24 rounded-xl bg-white/80 border border-[#111827]/15 p-2 flex items-center justify-center gap-3">
                <QrCode className="w-12 h-12 text-[#111827]" />
                <div className="text-[10px] font-bold text-[#111827] leading-tight">
                  <div>100 MB</div>
                  <div className="text-[#D6457F] text-[9px] mt-0.5">PNG · GIF</div>
                </div>
              </div>
              <div className="flex items-center justify-between text-[11px] font-bold text-[#111827]">
                <span>{locale === "id" ? "Buka Cloud" : "Open"}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* TAB 4: AVENGERS: DOOMSDAY — Locked until Dec 16 (except owner) */}
      {activeTab === "doomsday" && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-[15px] font-bold text-brand-text flex flex-wrap items-center gap-2">
                <span>
                  {locale === "id"
                    ? "Avengers: Doomsday Collection • 16 Desember"
                    : "Avengers: Doomsday Collection • December 16"}
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#052E16] border border-[#22C55E]/70 text-[#4ADE80] text-[11px] font-mono font-bold">
                  ⏱ {doomCountdown}
                </span>
              </h2>
              <p className="text-[12px] text-brand-textMuted">
                {locale === "id"
                  ? "Koleksi khusus film Avengers: Doomsday (terkunci & otomatis terbuka pada 16 Desember)."
                  : "Special Avengers: Doomsday collection (locked & automatically unlocks on December 16)."}
              </p>
            </div>
            <Link
              href="/templates?q=doom"
              className="text-[13px] font-semibold text-[#16A34A] hover:underline shrink-0"
            >
              {locale === "id" ? "Lihat semua" : "View all"}
            </Link>
          </div>

          <EarlyAccessCodeForm />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {doomsdayTemplates.map((tpl) => {
              const title = locale === "id" ? tpl.title_id : tpl.title_en;
              const locked = isTemplateLocked(tpl, undefined, user?.email, earlyAccess);
              const shotCount = getSlotCount(tpl.document);

              return locked ? (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => {
                    if (!user) openAuthModal();
                  }}
                  className="text-left rounded-2xl bg-brand-surface border border-brand-border p-3 flex flex-col justify-between gap-2.5 opacity-95 hover:border-[#22C55E]/60 transition-colors cursor-pointer"
                >
                  <div className="relative h-36 rounded-xl bg-brand-surfaceMuted p-2 flex items-center justify-center overflow-hidden">
                    <TemplateCanvasPreview
                      document={tpl.document}
                      slotImages={getSampleSlotImages(shotCount)}
                      scale={0.18}
                      className="max-h-full max-w-full w-auto h-auto object-contain blur-[2px] brightness-75"
                    />
                    <div className="absolute inset-0 bg-black/45 backdrop-blur-[2px] flex flex-col items-center justify-center gap-1 p-2 text-center">
                      <span className="w-8 h-8 rounded-full bg-[#052E16]/95 border border-[#22C55E]/70 text-[#4ADE80] flex items-center justify-center shadow">
                        <Lock className="w-4 h-4" />
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#052E16]/95 border border-[#22C55E]/60 text-[#DCFCE7] text-[10px] font-bold">
                        {locale === "id" ? "Terbuka 16 Des" : "Unlocks Dec 16"}
                      </span>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-[12px] font-bold text-brand-text truncate">{title}</div>
                    <div className="text-[10px] text-brand-textMuted mt-0.5 flex items-center gap-1">
                      <Lock className="w-3 h-3 shrink-0" />
                      <span>
                        {!user
                          ? locale === "id"
                            ? "Terkunci · Login Akun"
                            : "Locked · Sign in"
                          : locale === "id"
                            ? "Terkunci · 16 Des"
                            : "Locked · Dec 16"}
                      </span>
                    </div>
                  </div>
                </button>
              ) : (
                <Link
                  key={tpl.id}
                  href={`/photobox?template=${encodeURIComponent(tpl.id)}`}
                  className="group rounded-2xl bg-[#052E16] border border-[#22C55E]/60 p-3 flex flex-col justify-between gap-2.5 ps-sticky-card ps-scratch-surface"
                >
                  <div className="h-36 rounded-xl bg-[#09090B]/80 border border-[#22C55E]/30 p-2 flex items-center justify-center overflow-hidden">
                    <TemplateCanvasPreview
                      document={tpl.document}
                      slotImages={getSampleSlotImages(shotCount)}
                      scale={0.18}
                      className="max-h-full max-w-full w-auto h-auto object-contain group-hover:scale-[1.03] transition-transform"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[12px] font-bold text-[#F0FDF4] truncate">{title}</div>
                    <div className="text-[10px] font-semibold text-[#4ADE80] mt-0.5 flex items-center justify-between">
                      <span>{locale === "id" ? "Pakai Sekarang" : "Use Now"}</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}


      {/* PhotoStudio Showcase Hero: Camera Studio Banner + Live 4-Cut Strip Preview */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div
          className="lg:col-span-2 rounded-2xl p-5 sm:p-6 text-[#111827] flex flex-col justify-between min-h-[188px] ps-sticky-card ps-scratch-surface"
          style={{
            background: "linear-gradient(135deg, #FF9F68 0%, #F0689B 52%, #FF6B8B 100%)",
          }}
        >
          {/* Subtle camera viewfinder corner marks */}
          <span className="pointer-events-none absolute top-3.5 left-3.5 w-3.5 h-3.5 border-t-2 border-l-2 border-white/60 rounded-tl-sm" />
          <span className="pointer-events-none absolute top-3.5 right-3.5 w-3.5 h-3.5 border-t-2 border-r-2 border-white/60 rounded-tr-sm" />
          <span className="pointer-events-none absolute bottom-3.5 left-3.5 w-3.5 h-3.5 border-b-2 border-l-2 border-white/60 rounded-bl-sm" />
          <span className="pointer-events-none absolute bottom-3.5 right-3.5 w-3.5 h-3.5 border-b-2 border-r-2 border-white/60 rounded-br-sm" />

          <div className="relative flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 text-[#111827] text-[11px] font-bold">
              <Camera className="w-3.5 h-3.5 text-[#F0689B]" />
              <span>Jevallene PhotoStudio</span>
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#111827]/15 text-[#111827] text-[11px] font-semibold">
              {BUILTIN_TEMPLATES.length} {locale === "id" ? "Frame HD" : "HD Frames"}
            </span>
          </div>

          <div className="relative mt-4 space-y-1">
            <h2 className="text-[22px] sm:text-[26px] font-extrabold tracking-tight leading-tight text-[#111827]">
              {locale === "id"
                ? "Photobox 4-Cut & Editor Studio"
                : "4-Cut Photobox & Studio Editor"}
            </h2>
            <p className="text-[12px] sm:text-[13px] font-medium text-[#111827]/80 max-w-md">
              {locale === "id"
                ? "Jepret langsung dengan tirai AI virtual background, edit non-destruktif, dan simpan momenmu."
                : "Snap live with AI studio curtains, edit non-destructively, and save your favorite strips."}
            </p>
          </div>

          <div className="relative mt-4 flex flex-wrap items-center gap-2.5">
            <Link
              href="/photobox"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#111827] text-white text-[12px] font-semibold hover:bg-[#1f2937] ps-sticky-btn"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>{t.home.startPhotobox}</span>
            </Link>
            <Link
              href="/editor?import=1"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-[#111827] text-[12px] font-semibold hover:bg-[#F8FAFC] ps-sticky-btn"
            >
              <ImagePlus className="w-3.5 h-3.5" />
              <span>{t.home.importPhoto}</span>
            </Link>
          </div>
        </div>

        {/* Right Swipeable Card Deck: Live Frame + Feature Highlights */}
        <div className="min-w-0 flex flex-col gap-1.5">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-bold text-brand-textMuted uppercase tracking-wider">
              {locale === "id" ? "Live Frame & Fitur" : "Live Frame & Features"}
            </span>
            <span className="text-[11px] font-semibold text-[#D6457F] flex items-center gap-1">
              <span>{locale === "id" ? "Geser" : "Swipe"}</span>
              <ArrowRight className="w-3 h-3" />
            </span>
          </div>

          <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1.5">
            {/* Slide 1: Live Photostrip Preview Card */}
            <Link
              href={`/templates?id=${featuredTemplates[0].id}`}
              className="snap-start shrink-0 w-[90%] sm:w-full group rounded-2xl bg-[#EAE3FF] p-4 sm:p-5 flex items-center justify-between gap-4 min-h-[188px] ps-sticky-card ps-scratch-surface"
            >
              <div className="flex-1 min-w-0 space-y-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FFB3D1] border border-[#111827] text-[#111827] text-[10px] font-bold uppercase tracking-wide whitespace-nowrap">
                  <Layers className="w-3 h-3 shrink-0" />
                  <span>Live Frame</span>
                </span>
                <div className="text-[15px] font-bold text-[#111827] leading-snug line-clamp-2">
                  {locale === "id" ? featuredTemplates[0].title_id : featuredTemplates[0].title_en}
                </div>
                <div className="text-[12px] font-semibold text-[#111827]/80 flex items-center gap-1">
                  <span>{locale === "id" ? "Pakai Frame" : "Use Frame"}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
              <div className="shrink-0 w-[92px] h-[140px] bg-white rounded-xl p-1.5 border border-[#111827]/15 shadow-sm flex items-center justify-center group-hover:scale-[1.03] transition-transform">
                <TemplateCanvasPreview
                  document={featuredTemplates[0].document}
                  slotImages={getSampleSlotImages(getSlotCount(featuredTemplates[0].document))}
                  scale={0.14}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </Link>

            {/* Slides 3..7: Feature Highlights with Visual Previews */}
            {[
              {
                href: "/photobox",
                badge: "Photobox & GIF",
                title: "Photobox + Boomerang GIF",
                desc:
                  locale === "id"
                    ? "Jepret beruntun dengan timer, tirai virtual AI, lalu ubah jadi strip GIF bergerak!"
                    : "Auto-shoot with timer, AI curtains, and turn shots into a moving Boomerang GIF!",
                bg: "bg-[#FFB3D1]",
                preview: (
                  <div className="shrink-0 w-[84px] h-[140px] rounded-xl bg-[#111827] p-1.5 flex flex-col gap-1 justify-between shadow-sm">
                    <div className="flex items-center justify-between px-0.5">
                      <span className="text-[7px] font-extrabold text-[#FFB3D1]">REC</span>
                      <span className="px-1 rounded bg-[#FF9EB5] text-[#111827] text-[7px] font-black">GIF</span>
                    </div>
                    <div className="flex-1 rounded bg-white/15 border border-white/20 flex items-center justify-center">
                      <Film className="w-4 h-4 text-[#FFB3D1]" />
                    </div>
                    <div className="flex-1 rounded bg-white/15 border border-white/20 flex items-center justify-center">
                      <Camera className="w-4 h-4 text-white/80" />
                    </div>
                    <div className="text-[7px] font-bold text-center text-white/60">BOOMERANG</div>
                  </div>
                ),
              },
              {
                href: "/editor?import=1",
                badge: "Smart Import",
                title: locale === "id" ? "Impor Sekaligus & Crop" : "Batch Import & Crop",
                desc:
                  locale === "id"
                    ? "Pilih banyak foto sekaligus atau atur posisi & zoom ala Discord sebelum masuk bingkai."
                    : "Pick multiple photos at once or drag & zoom to center each photo before inserting.",
                bg: "bg-[#E0E7FF]",
                preview: (
                  <div className="shrink-0 w-[84px] h-[140px] rounded-xl bg-[#18191C] p-2 flex flex-col justify-between shadow-sm">
                    <span className="text-[7px] font-bold text-brand-accent">CROP 1:1</span>
                    <div className="w-full aspect-square rounded-lg border-2 border-[#FFB3D1] bg-white/10 grid grid-cols-3 grid-rows-3 overflow-hidden">
                      <div className="border-r border-b border-white/20" />
                      <div className="border-r border-b border-white/20" />
                      <div className="border-b border-white/20" />
                      <div className="border-r border-b border-white/20" />
                      <div className="border-r border-b border-white/20 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-[#FFB3D1]" />
                      </div>
                      <div className="border-b border-white/20" />
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-white/20 overflow-hidden">
                      <div className="w-2/3 h-full bg-[#FFB3D1]" />
                    </div>
                  </div>
                ),
              },
              {
                href: "/templates",
                badge: `${BUILTIN_TEMPLATES.length}+ Frame`,
                title: locale === "id" ? "Template 4-Cut & 1:1" : "4-Cut & 1:1 Frames",
                desc:
                  locale === "id"
                    ? "Ratusan bingkai estetik mulai dari Korean 4-Cut, Polaroid, hingga tema spesial 1:1."
                    : "Hundreds of aesthetic frames from Korean 4-Cut and Polaroid to custom 1:1 themes.",
                bg: "bg-[#FFE4E6]",
                preview: (
                  <div className="shrink-0 w-[84px] h-[140px] bg-white rounded-xl p-1.5 border border-[#111827]/15 shadow-sm flex items-center justify-center">
                    <TemplateCanvasPreview
                      document={(featuredTemplates[1] ?? featuredTemplates[0]).document}
                      slotImages={getSampleSlotImages(getSlotCount((featuredTemplates[1] ?? featuredTemplates[0]).document))}
                      scale={0.13}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                ),
              },
              {
                href: "/photobox",
                badge: "Retro FX",
                title: locale === "id" ? "Soft Glow, Grain & Date" : "Soft Glow, Grain & Date",
                desc:
                  locale === "id"
                    ? "Tambahkan efek Soft Glow, 35mm Film Grain, dan Date Stamp oranye ala kamera jadul."
                    : "Toggle Soft Glow, 35mm Film Grain, and retro orange camera Date Stamp on your shots.",
                bg: "bg-[#FEF3C7]",
                preview: (
                  <div className="shrink-0 w-[84px] h-[140px] rounded-xl bg-gradient-to-br from-amber-900 to-stone-900 p-2 flex flex-col justify-between shadow-sm border border-[#111827]/20">
                    <span className="text-[7px] font-bold text-amber-200/80">35MM</span>
                    <Sparkles className="w-6 h-6 text-amber-300/90 mx-auto" />
                    <span className="text-[9px] font-mono font-bold text-[#FF7A1A] text-right drop-shadow">
                      &apos;26 11 19
                    </span>
                  </div>
                ),
              },
              {
                href: "/gallery",
                badge: "Auto Sync",
                title: locale === "id" ? "Bagikan & Simpan Cloud" : "Direct Share & Cloud",
                desc:
                  locale === "id"
                    ? "Save Hasil langsung masuk Album & Linimasa, QR Code Cloud, atau bagikan ke WA/IG."
                    : "Auto-save to Album & Timeline, generate Cloud QR codes, or share directly.",
                bg: "bg-[#EAE3FF]",
                preview: (
                  <div className="shrink-0 w-[84px] h-[140px] rounded-xl bg-white border border-[#111827]/15 p-2 flex flex-col items-center justify-between shadow-sm">
                    <Cloud className="w-5 h-5 text-[#0F766E]" />
                    <QrCode className="w-10 h-10 text-[#111827]" />
                    <span className="text-[7px] font-bold text-[#111827]/70 uppercase">QR SYNC</span>
                  </div>
                ),
              },
            ].map((feat) => (
              <Link
                key={feat.title}
                href={feat.href}
                className={`snap-start shrink-0 w-[90%] sm:w-full rounded-2xl ${feat.bg} p-4 sm:p-5 flex items-center justify-between gap-3.5 min-h-[188px] ps-sticky-card ps-scratch-surface active:scale-[0.98] transition-transform`}
              >
                <div className="flex-1 min-w-0 flex flex-col justify-between gap-2.5">
                  <div className="space-y-1.5">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/85 border border-[#111827] text-[10px] font-bold text-[#111827] uppercase tracking-wider">
                      {feat.badge}
                    </span>
                    <h3 className="text-[15px] font-extrabold text-[#111827] leading-snug">
                      {feat.title}
                    </h3>
                    <p className="text-[11px] font-medium text-[#111827]/80 leading-relaxed line-clamp-2">
                      {feat.desc}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1 text-[12px] font-bold text-[#111827]">
                    <span>{locale === "id" ? "Coba Sekarang" : "Try Now"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
                {feat.preview}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Copyright Footer */}
      <footer className="pt-4 border-t border-brand-border/70 flex flex-col sm:flex-row items-center justify-between gap-1.5 text-[11px] text-brand-textMuted">
        <span className="font-semibold text-brand-text">
          © {new Date().getFullYear()} Jevallene by{" "}
          <span className="text-[#D6457F] font-bold">innssaan</span>
        </span>
        <span>
          {locale === "id"
            ? "Dibuat dengan ♥ oleh innssaan · Jevallene PhotoStudio"
            : "Crafted with ♥ by innssaan · Jevallene PhotoStudio"}
        </span>
      </footer>
    </div>
  );
}
