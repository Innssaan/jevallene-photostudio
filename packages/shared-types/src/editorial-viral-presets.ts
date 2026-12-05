import { enforceMandatoryWatermark, type PhotoSlot, type TemplateLayer } from "./template.js";
import type { TemplatePreset } from "./presets.js";
import { CANVA_ART } from "./canva-art.js";
import { CANVA_REF_ART } from "./canva-ref-art.js";
import { DOODLE_ART } from "./doodle-art.js";
import { EDITORIAL_ART } from "./editorial-art.js";
import { GROOVY_ART } from "./groovy-art.js";
import { VECTOR_STICKERS } from "./vector-stickers.js";

const PLAYFAIR = "'Playfair Display', Georgia, serif";
const SANS = "'Plus Jakarta Sans', system-ui, sans-serif";
const MONO = "'Space Mono', monospace";
const BEBAS = "'Bebas Neue', Impact, sans-serif";
const CAVEAT = "'Caveat', cursive";

const ADDED_AT = "2026-12-06T03:35:00+07:00";

function crispSlotBorders(
  slots: PhotoSlot[],
  strokeColor: string,
  strokeWidth = 2.5
): TemplateLayer[] {
  return slots.map((s, idx) => ({
    id: `slot-border-${idx + 1}`,
    type: "shape",
    shapeKind: "rect",
    zIndex: 8,
    x: s.x,
    y: s.y,
    width: s.width,
    height: s.height,
    borderRadius: s.borderRadius ?? 6,
    visible: true,
    tintColor: "transparent",
    strokeColor,
    strokeWidth,
  }));
}

/**
 * 6 curated editorial & viral photobooth templates with refined typography,
 * balanced whitespace, and studio-grade UI layouts.
 */
export const VIRAL_EDITORIAL_TEMPLATES: TemplatePreset[] = [
  // 1. NEWSPAPER FRONT PAGE 3-CUT
  {
    id: "viral-newspaper-frontpage-3cut",
    slug: "viral-newspaper-frontpage-3cut",
    title_id: "The Daily Chronicle — Koran Editorial 3-Cut",
    title_en: "The Daily Chronicle — Newspaper Front Page 3-Cut",
    description_id:
      "Halaman depan koran klasik dengan tipografi serif editorial, kolom berita mini, stempel pos, dan 3 slot foto film.",
    description_en:
      "Classic broadsheet front page with editorial serif typography, mini news columns, postal stamp, and 3 film photo slots.",
    category: "collage",
    theme: "vintage",
    popularity_score: 99,
    is_featured: true,
    is_new: true,
    added_at: ADDED_AT,
    document: {
      schemaVersion: "1.0",
      templateId: "viral-newspaper-frontpage-3cut",
      version: 1,
      category: "collage",
      theme: "vintage",
      canvas: {
        width: 800,
        height: 1200,
        aspectRatio: "2:3",
        background: { type: "solid", value: "#F4EFE6" },
      },
      slots: [
        { id: "slot-1", index: 0, x: 48, y: 268, width: 704, height: 380, borderRadius: 2, filter: "bw" },
        { id: "slot-2", index: 1, x: 48, y: 672, width: 340, height: 320, borderRadius: 2, filter: "film" },
        { id: "slot-3", index: 2, x: 412, y: 672, width: 340, height: 320, borderRadius: 2, filter: "bw" },
      ],
      layers: [
        { id: "news-outer", type: "shape", shapeKind: "rect", zIndex: 1, x: 24, y: 24, width: 752, height: 1152, visible: true, tintColor: "transparent", strokeColor: "#1C1917", strokeWidth: 2 },
        { id: "news-top-bar", type: "shape", shapeKind: "rect", zIndex: 2, x: 48, y: 44, width: 704, height: 3, visible: true, tintColor: "#1C1917" },
        { id: "news-masthead", type: "text", zIndex: 5, x: 48, y: 54, width: 704, height: 64, visible: true, content: "THE DAILY CHRONICLE", fontFamily: PLAYFAIR, fontSize: 52, color: "#1C1917", align: "center", letterSpacing: 2 },
        { id: "news-meta-rule-1", type: "shape", shapeKind: "rect", zIndex: 2, x: 48, y: 124, width: 704, height: 1.5, visible: true, tintColor: "#1C1917" },
        { id: "news-meta-l", type: "text", zIndex: 5, x: 48, y: 130, width: 340, height: 22, visible: true, content: "VOL. XXVI • NO. 12 • SPECIAL EDITION", fontFamily: MONO, fontSize: 11, color: "#44403C", align: "left", letterSpacing: 1.5 },
        { id: "news-meta-r", type: "date", zIndex: 5, x: 412, y: 130, width: 340, height: 22, visible: true, content: "JAKARTA • {{date}}", fontFamily: MONO, fontSize: 11, color: "#44403C", align: "right", letterSpacing: 1.5 },
        { id: "news-meta-rule-2", type: "shape", shapeKind: "rect", zIndex: 2, x: 48, y: 156, width: 704, height: 3, visible: true, tintColor: "#1C1917" },
        { id: "news-headline", type: "text", zIndex: 6, x: 48, y: 170, width: 704, height: 54, visible: true, content: "MAIN CHARACTER DETECTED", fontFamily: BEBAS, fontSize: 50, color: "#1C1917", align: "center", letterSpacing: 4 },
        { id: "news-subhead", type: "text", zIndex: 6, x: 48, y: 226, width: 704, height: 24, visible: true, content: "Exclusive studio report captures unforgettable moments in 35mm monochrome.", fontFamily: PLAYFAIR, fontSize: 15, color: "#57534E", align: "center", letterSpacing: 0.5 },
        { id: "news-stamp", type: "sticker", assetId: VECTOR_STICKERS.postalStamp, zIndex: 10, x: 646, y: 168, width: 98, height: 98, rotation: 10, visible: true, opacity: 0.85 },
        ...crispSlotBorders(
          [
            { id: "slot-1", index: 0, x: 48, y: 268, width: 704, height: 380, borderRadius: 2 },
            { id: "slot-2", index: 1, x: 48, y: 672, width: 340, height: 320, borderRadius: 2 },
            { id: "slot-3", index: 2, x: 412, y: 672, width: 340, height: 320, borderRadius: 2 },
          ],
          "#1C1917",
          2
        ),
        { id: "news-bot-rule", type: "shape", shapeKind: "rect", zIndex: 5, x: 48, y: 1014, width: 704, height: 2, visible: true, tintColor: "#1C1917" },
        { id: "news-col-1", type: "text", zIndex: 6, x: 48, y: 1030, width: 332, height: 74, visible: true, content: "STUDIO NOTE: Captured live at Jevallene PhotoStudio. No filter needed when the energy is timeless.", fontFamily: PLAYFAIR, fontSize: 13, color: "#292524", align: "left" },
        { id: "news-col-div", type: "shape", shapeKind: "rect", zIndex: 5, x: 399, y: 1026, width: 1.5, height: 82, visible: true, tintColor: "#78716C" },
        { id: "news-col-2", type: "text", zIndex: 6, x: 418, y: 1030, width: 334, height: 48, visible: true, content: "EDITION: FRONT PAGE 3-CUT • PRINTED ON ARCHIVAL STOCK", fontFamily: MONO, fontSize: 11, color: "#44403C", align: "left", letterSpacing: 1 },
        { id: "news-barcode", type: "shape", shapeKind: "barcode", zIndex: 6, x: 418, y: 1084, width: 180, height: 32, visible: true, tintColor: "#1C1917", opacity: 0.8 },
      ],
      watermark: enforceMandatoryWatermark({ placement: "bottom-right", contrastMode: "dark" }),
    },
  },

  // 2. GLASS MUSIC PLAYER 3-CUT
  {
    id: "viral-music-player-3cut",
    slug: "viral-music-player-3cut",
    title_id: "Now Playing — Glass Music Player 3-Cut",
    title_en: "Now Playing — Glass Music Player 3-Cut",
    description_id:
      "Tampilan pemutar musik modern bernuansa glassmorphism gelap dengan cover album besar, progress bar, & kutipan lirik.",
    description_en:
      "Modern dark glassmorphic music player layout featuring a hero album cover slot, progress bar, and lyric quote.",
    category: "photobox",
    theme: "dark",
    popularity_score: 98,
    is_featured: true,
    is_new: true,
    added_at: ADDED_AT,
    document: {
      schemaVersion: "1.0",
      templateId: "viral-music-player-3cut",
      version: 1,
      category: "photobox",
      theme: "dark",
      canvas: {
        width: 800,
        height: 1200,
        aspectRatio: "2:3",
        background: { type: "gradient", value: "linear-gradient(165deg, #090D16 0%, #111827 52%, #062822 100%)" },
      },
      slots: [
        { id: "slot-1", index: 0, x: 110, y: 130, width: 580, height: 480, borderRadius: 18, filter: "aesthetic" },
        { id: "slot-2", index: 1, x: 110, y: 634, width: 278, height: 220, borderRadius: 14, filter: "aesthetic" },
        { id: "slot-3", index: 2, x: 412, y: 634, width: 278, height: 220, borderRadius: 14, filter: "aesthetic" },
      ],
      layers: [
        { id: "mp-glass-card", type: "shape", shapeKind: "rect", zIndex: -2, x: 64, y: 52, width: 672, height: 1096, borderRadius: 28, visible: true, tintColor: "rgba(255, 255, 255, 0.05)", strokeColor: "rgba(255, 255, 255, 0.16)", strokeWidth: 1.5 },
        { id: "mp-top-pill", type: "text", zIndex: 6, x: 110, y: 78, width: 580, height: 24, visible: true, content: "PLAYING FROM JEVALLENE MIX", fontFamily: MONO, fontSize: 12, color: "#94A3B8", align: "center", letterSpacing: 3 },
        ...crispSlotBorders(
          [
            { id: "slot-1", index: 0, x: 110, y: 130, width: 580, height: 480, borderRadius: 18 },
            { id: "slot-2", index: 1, x: 110, y: 634, width: 278, height: 220, borderRadius: 14 },
            { id: "slot-3", index: 2, x: 412, y: 634, width: 278, height: 220, borderRadius: 14 },
          ],
          "rgba(255, 255, 255, 0.22)",
          2
        ),
        { id: "mp-title", type: "text", zIndex: 8, x: 110, y: 882, width: 480, height: 34, visible: true, content: "Golden Hour Memories", fontFamily: SANS, fontSize: 26, color: "#F8FAFC", align: "left" },
        { id: "mp-artist", type: "text", zIndex: 8, x: 110, y: 920, width: 480, height: 24, visible: true, content: "Jevallene Studio • Acoustic Session", fontFamily: SANS, fontSize: 15, color: "#94A3B8", align: "left" },
        { id: "mp-heart", type: "shape", shapeKind: "heart", zIndex: 8, x: 656, y: 892, width: 28, height: 26, visible: true, tintColor: "#34D399" },
        // Progress bar
        { id: "mp-bar-bg", type: "shape", shapeKind: "rect", zIndex: 8, x: 110, y: 966, width: 580, height: 5, borderRadius: 99, visible: true, tintColor: "rgba(255, 255, 255, 0.18)" },
        { id: "mp-bar-fill", type: "shape", shapeKind: "rect", zIndex: 9, x: 110, y: 966, width: 320, height: 5, borderRadius: 99, visible: true, tintColor: "#34D399" },
        { id: "mp-bar-dot", type: "shape", shapeKind: "circle", zIndex: 10, x: 423, y: 961, width: 15, height: 15, visible: true, tintColor: "#FFFFFF" },
        { id: "mp-time-l", type: "text", zIndex: 8, x: 110, y: 980, width: 120, height: 20, visible: true, content: "01:42", fontFamily: MONO, fontSize: 11, color: "#94A3B8", align: "left" },
        { id: "mp-time-r", type: "text", zIndex: 8, x: 570, y: 980, width: 120, height: 20, visible: true, content: "03:28", fontFamily: MONO, fontSize: 11, color: "#94A3B8", align: "right" },
        { id: "mp-controls", type: "sticker", assetId: CANVA_REF_ART.musicPlayerControls, zIndex: 9, x: 240, y: 996, width: 320, height: 68, visible: true },
        { id: "mp-lyric", type: "text", zIndex: 9, x: 110, y: 1076, width: 580, height: 28, visible: true, content: "\"In every frame, you are my favorite song.\"", fontFamily: PLAYFAIR, fontSize: 15, color: "#A7F3D0", align: "center" },
      ],
      watermark: enforceMandatoryWatermark({ placement: "bottom-right", contrastMode: "light" }),
    },
  },

  // 3. Y2K DIGI-CAM REC VIEWFINDER STORY 4-CUT
  {
    id: "viral-y2k-digicam-story-4cut",
    slug: "viral-y2k-digicam-story-4cut",
    title_id: "Y2K Digi-Cam — REC Viewfinder Story",
    title_en: "Y2K Digi-Cam — REC Viewfinder Story",
    description_id:
      "Nuansa kamera digital tahun 2000-an lengkap dengan indikator REC ●, ISO 400, tanggal oranye retro, & stiker krom Y2K.",
    description_en:
      "2000s digital camcorder viewfinder IG Story with ● REC indicator, ISO 400 HUD, retro orange date stamp, and Y2K chrome stickers.",
    category: "ig_story",
    theme: "dark",
    popularity_score: 97,
    is_featured: true,
    is_new: true,
    added_at: ADDED_AT,
    document: {
      schemaVersion: "1.0",
      templateId: "viral-y2k-digicam-story-4cut",
      version: 1,
      category: "ig_story",
      theme: "dark",
      canvas: {
        width: 1080,
        height: 1920,
        aspectRatio: "9:16",
        background: { type: "gradient", value: "linear-gradient(180deg, #0B0D11 0%, #161A22 50%, #090A0E 100%)" },
      },
      slots: [
        { id: "slot-1", index: 0, x: 90, y: 250, width: 432, height: 590, borderRadius: 8, filter: "retro" },
        { id: "slot-2", index: 1, x: 558, y: 250, width: 432, height: 590, borderRadius: 8, filter: "retro" },
        { id: "slot-3", index: 2, x: 90, y: 880, width: 432, height: 590, borderRadius: 8, filter: "film" },
        { id: "slot-4", index: 3, x: 558, y: 880, width: 432, height: 590, borderRadius: 8, filter: "retro" },
      ],
      layers: [
        { id: "y2k-grid", type: "shape", shapeKind: "grid", zIndex: -4, x: 0, y: 0, width: 1080, height: 1920, visible: true, tintColor: "rgba(255, 255, 255, 0.05)", strokeWidth: 1 },
        { id: "y2k-rec-dot", type: "shape", shapeKind: "circle", zIndex: 10, x: 90, y: 112, width: 22, height: 22, visible: true, tintColor: "#EF4444" },
        { id: "y2k-rec-txt", type: "text", zIndex: 10, x: 124, y: 106, width: 320, height: 34, visible: true, content: "REC  00:04:16", fontFamily: MONO, fontSize: 24, color: "#F8FAFC", align: "left", letterSpacing: 2 },
        { id: "y2k-cam-meta", type: "text", zIndex: 10, x: 520, y: 108, width: 470, height: 30, visible: true, content: "ISO 400 • F2.8 • [88%]", fontFamily: MONO, fontSize: 20, color: "#94A3B8", align: "right", letterSpacing: 1.5 },
        { id: "y2k-sub", type: "text", zIndex: 10, x: 90, y: 162, width: 900, height: 34, visible: true, content: "DIGI-CAM ARCHIVE // SHOT ON 35MM DIGITAL", fontFamily: MONO, fontSize: 18, color: "#38BDF8", align: "left", letterSpacing: 3 },
        { id: "y2k-star", type: "sticker", assetId: CANVA_ART.chromeStar, zIndex: 12, x: 924, y: 152, width: 68, height: 68, visible: true },
        ...crispSlotBorders(
          [
            { id: "slot-1", index: 0, x: 90, y: 250, width: 432, height: 590, borderRadius: 8 },
            { id: "slot-2", index: 1, x: 558, y: 250, width: 432, height: 590, borderRadius: 8 },
            { id: "slot-3", index: 2, x: 90, y: 880, width: 432, height: 590, borderRadius: 8 },
            { id: "slot-4", index: 3, x: 558, y: 880, width: 432, height: 590, borderRadius: 8 },
          ],
          "rgba(255, 255, 255, 0.3)",
          2
        ),
        { id: "y2k-bolt", type: "sticker", assetId: CANVA_ART.neonBolt, zIndex: 12, x: 90, y: 1516, width: 64, height: 64, visible: true },
        { id: "y2k-orange-date", type: "date", zIndex: 11, x: 180, y: 1532, width: 520, height: 36, visible: true, content: "'26  {{date}}", fontFamily: MONO, fontSize: 26, color: "#FB923C", align: "left", letterSpacing: 3, shadow: "0 0 12px rgba(251, 146, 60, 0.5)" },
        { id: "y2k-mode", type: "text", zIndex: 11, x: 90, y: 1620, width: 900, height: 30, visible: true, content: "MEMORY CARD: OK  •  FLASH: AUTO  •  Y2K EDITION", fontFamily: MONO, fontSize: 18, color: "#64748B", align: "left", letterSpacing: 2 },
      ],
      watermark: enforceMandatoryWatermark({ placement: "bottom-right", contrastMode: "light" }),
    },
  },

  // 4. VIP BOARDING PASS 2-CUT
  {
    id: "viral-boarding-pass-2cut",
    slug: "viral-boarding-pass-2cut",
    title_id: "Jevallene Air — VIP Boarding Pass 2-Cut",
    title_en: "Jevallene Air — VIP Boarding Pass 2-Cut",
    description_id:
      "Tiket boarding pass First Class dengan detail rute JKT → TYO, nomor kursi VIP, stempel pesawat, barcode, & 2 slot foto.",
    description_en:
      "First-class aviation boarding pass ticket with JKT → TYO route header, VIP seat metadata, airplane icon, barcode & 2 photo slots.",
    category: "photobox",
    theme: "minimal",
    popularity_score: 97,
    is_featured: true,
    is_new: true,
    added_at: ADDED_AT,
    document: {
      schemaVersion: "1.0",
      templateId: "viral-boarding-pass-2cut",
      version: 1,
      category: "photobox",
      theme: "minimal",
      canvas: {
        width: 800,
        height: 1200,
        aspectRatio: "2:3",
        background: { type: "solid", value: "#0F172A" },
      },
      slots: [
        { id: "slot-1", index: 0, x: 84, y: 312, width: 632, height: 336, borderRadius: 12, filter: "korean" },
        { id: "slot-2", index: 1, x: 84, y: 672, width: 632, height: 336, borderRadius: 12, filter: "korean" },
      ],
      layers: [
        { id: "bp-card", type: "shape", shapeKind: "ticket", zIndex: -2, x: 44, y: 40, width: 712, height: 1120, borderRadius: 24, visible: true, tintColor: "#F8FAFC" },
        { id: "bp-header-bg", type: "shape", shapeKind: "rect", zIndex: -1, x: 44, y: 40, width: 712, height: 96, borderRadius: 20, visible: true, tintColor: "#1D4ED8" },
        { id: "bp-airline", type: "text", zIndex: 6, x: 84, y: 64, width: 460, height: 30, visible: true, content: "JEVALLENE AIRLINES // FIRST CLASS", fontFamily: MONO, fontSize: 15, color: "#FFFFFF", align: "left", letterSpacing: 2.5 },
        { id: "bp-class", type: "text", zIndex: 6, x: 544, y: 64, width: 172, height: 30, visible: true, content: "BOARDING PASS", fontFamily: MONO, fontSize: 14, color: "#BFDBFE", align: "right", letterSpacing: 2 },
        { id: "bp-plane", type: "sticker", assetId: CANVA_REF_ART.airplaneBlue, zIndex: 8, x: 356, y: 148, width: 88, height: 68, visible: true },
        { id: "bp-from", type: "text", zIndex: 7, x: 84, y: 144, width: 220, height: 68, visible: true, content: "JKT", fontFamily: BEBAS, fontSize: 64, color: "#0F172A", align: "left", letterSpacing: 4 },
        { id: "bp-to", type: "text", zIndex: 7, x: 496, y: 144, width: 220, height: 68, visible: true, content: "TYO", fontFamily: BEBAS, fontSize: 64, color: "#0F172A", align: "right", letterSpacing: 4 },
        { id: "bp-meta-rule", type: "shape", shapeKind: "rect", zIndex: 4, x: 84, y: 226, width: 632, height: 2, visible: true, tintColor: "#CBD5E1" },
        { id: "bp-gate", type: "text", zIndex: 6, x: 84, y: 242, width: 200, height: 40, visible: true, content: "GATE: A07", fontFamily: MONO, fontSize: 15, color: "#334155", align: "left", letterSpacing: 1.5 },
        { id: "bp-seat", type: "text", zIndex: 6, x: 300, y: 242, width: 200, height: 40, visible: true, content: "SEAT: 01A", fontFamily: MONO, fontSize: 15, color: "#1D4ED8", align: "center", letterSpacing: 1.5 },
        { id: "bp-date", type: "date", zIndex: 6, x: 516, y: 242, width: 200, height: 40, visible: true, content: "{{date}}", fontFamily: MONO, fontSize: 14, color: "#334155", align: "right", letterSpacing: 1 },
        ...crispSlotBorders(
          [
            { id: "slot-1", index: 0, x: 84, y: 312, width: 632, height: 336, borderRadius: 12 },
            { id: "slot-2", index: 1, x: 84, y: 672, width: 632, height: 336, borderRadius: 12 },
          ],
          "#CBD5E1",
          2
        ),
        { id: "bp-dash", type: "shape", shapeKind: "rect", zIndex: 5, x: 84, y: 1030, width: 632, height: 2, visible: true, tintColor: "#94A3B8" },
        { id: "bp-barcode", type: "shape", shapeKind: "barcode", zIndex: 8, x: 84, y: 1054, width: 250, height: 48, visible: true, tintColor: "#0F172A", opacity: 0.85 },
        { id: "bp-footer-note", type: "text", zIndex: 8, x: 350, y: 1064, width: 240, height: 30, visible: true, content: "VIP PRIORITY // MEMORIES", fontFamily: MONO, fontSize: 12, color: "#475569", align: "left", letterSpacing: 1.5 },
      ],
      watermark: enforceMandatoryWatermark({ placement: "bottom-right", contrastMode: "dark" }),
    },
  },

  // 5. ARCADE SELECT — CHOOSE YOUR FIGHTER 4-CUT
  {
    id: "viral-arcade-fighter-4cut",
    slug: "viral-arcade-fighter-4cut",
    title_id: "Arcade Select — Choose Your Fighter 4-Cut",
    title_en: "Arcade Select — Choose Your Fighter 4-Cut",
    description_id:
      "Layar pemilihan karakter game retro-modern lengkap dengan stat bar AURA & CHAOS, badge KO!, dan 4 slot foto.",
    description_en:
      "Retro-modern fighting game character select screen with AURA & CHAOS stat bars, KO! badge, and 4 photo slots.",
    category: "photobox",
    theme: "dark",
    popularity_score: 96,
    is_featured: false,
    is_new: true,
    added_at: ADDED_AT,
    document: {
      schemaVersion: "1.0",
      templateId: "viral-arcade-fighter-4cut",
      version: 1,
      category: "photobox",
      theme: "dark",
      canvas: {
        width: 800,
        height: 1200,
        aspectRatio: "2:3",
        background: { type: "gradient", value: "linear-gradient(180deg, #070913 0%, #0F172A 55%, #070913 100%)" },
      },
      slots: [
        { id: "slot-1", index: 0, x: 52, y: 176, width: 336, height: 376, borderRadius: 10, filter: "cinematic" },
        { id: "slot-2", index: 1, x: 412, y: 176, width: 336, height: 376, borderRadius: 10, filter: "cinematic" },
        { id: "slot-3", index: 2, x: 52, y: 576, width: 336, height: 376, borderRadius: 10, filter: "cinematic" },
        { id: "slot-4", index: 3, x: 412, y: 576, width: 336, height: 376, borderRadius: 10, filter: "cinematic" },
      ],
      layers: [
        { id: "arc-grid", type: "shape", shapeKind: "grid", zIndex: -4, x: 0, y: 0, width: 800, height: 1200, visible: true, tintColor: "rgba(56, 189, 248, 0.08)", strokeWidth: 1 },
        { id: "arc-kicker", type: "text", zIndex: 6, x: 52, y: 40, width: 696, height: 24, visible: true, content: "INSERT COIN  •  PLAYER 1 READY", fontFamily: MONO, fontSize: 13, color: "#D2F159", align: "center", letterSpacing: 3 },
        { id: "arc-title", type: "text", zIndex: 7, x: 52, y: 70, width: 696, height: 64, visible: true, content: "CHOOSE YOUR FIGHTER", fontFamily: BEBAS, fontSize: 58, color: "#38BDF8", align: "center", letterSpacing: 5, shadow: "0 0 18px rgba(56, 189, 248, 0.5)" },
        ...crispSlotBorders(
          [
            { id: "slot-1", index: 0, x: 52, y: 176, width: 336, height: 376, borderRadius: 10 },
            { id: "slot-4", index: 3, x: 412, y: 576, width: 336, height: 376, borderRadius: 10 },
          ],
          "#38BDF8",
          3
        ),
        ...crispSlotBorders(
          [
            { id: "slot-2", index: 1, x: 412, y: 176, width: 336, height: 376, borderRadius: 10 },
            { id: "slot-3", index: 2, x: 52, y: 576, width: 336, height: 376, borderRadius: 10 },
          ],
          "#D2F159",
          3
        ),
        { id: "arc-badge", type: "sticker", assetId: "badge:K.O.!|#EF4444|#FFFFFF", zIndex: 12, x: 344, y: 520, width: 112, height: 56, rotation: -6, visible: true },
        // Stat bars
        { id: "arc-stat-1", type: "text", zIndex: 10, x: 52, y: 980, width: 696, height: 26, visible: true, content: "AURA    ██████████  99%   |   CHAOS   ██████████  100%", fontFamily: MONO, fontSize: 13, color: "#D2F159", align: "center", letterSpacing: 1.5 },
        { id: "arc-start", type: "text", zIndex: 10, x: 52, y: 1026, width: 696, height: 30, visible: true, content: "PRESS START TO CONTINUE", fontFamily: BEBAS, fontSize: 28, color: "#F8FAFC", align: "center", letterSpacing: 4 },
        { id: "arc-date", type: "date", zIndex: 10, x: 52, y: 1074, width: 420, height: 24, visible: true, content: "HIGH SCORE // {{date}}", fontFamily: MONO, fontSize: 12, color: "#38BDF8", align: "left", letterSpacing: 2 },
      ],
      watermark: enforceMandatoryWatermark({ placement: "bottom-right", contrastMode: "light" }),
    },
  },

  // 6. AESTHETIC RECEIPT 4-CUT
  {
    id: "viral-aesthetic-receipt-4cut",
    slug: "viral-aesthetic-receipt-4cut",
    title_id: "Studio Receipt — Struk Kasir Estetik 4-Cut",
    title_en: "Studio Receipt — Aesthetic Checkout 4-Cut",
    description_id:
      "Format struk belanja thermal ala photobooth Seoul/Tokyo dengan daftar item lucu, font monospace rapi, dan barcode.",
    description_en:
      "Seoul/Tokyo-style thermal checkout receipt photobooth strip with witty itemized lines, crisp monospace type, and barcode.",
    category: "photobox",
    theme: "minimal",
    popularity_score: 99,
    is_featured: true,
    is_new: true,
    added_at: ADDED_AT,
    document: {
      schemaVersion: "1.0",
      templateId: "viral-aesthetic-receipt-4cut",
      version: 1,
      category: "photobox",
      theme: "minimal",
      canvas: {
        width: 720,
        height: 1440,
        aspectRatio: "custom",
        background: { type: "solid", value: "#E5E5E0" },
      },
      slots: [
        { id: "slot-1", index: 0, x: 96, y: 212, width: 528, height: 224, borderRadius: 4, filter: "film" },
        { id: "slot-2", index: 1, x: 96, y: 454, width: 528, height: 224, borderRadius: 4, filter: "film" },
        { id: "slot-3", index: 2, x: 96, y: 696, width: 528, height: 224, borderRadius: 4, filter: "film" },
        { id: "slot-4", index: 3, x: 96, y: 938, width: 528, height: 224, borderRadius: 4, filter: "film" },
      ],
      layers: [
        { id: "rec-paper", type: "shape", shapeKind: "ticket", zIndex: -2, x: 56, y: 32, width: 608, height: 1376, borderRadius: 12, visible: true, tintColor: "#FAF8F2", strokeColor: "#D6D3CD", strokeWidth: 1.5 },
        { id: "rec-brand", type: "text", zIndex: 6, x: 96, y: 60, width: 528, height: 42, visible: true, content: "JEVALLENE PHOTO STUDIO", fontFamily: BEBAS, fontSize: 38, color: "#18181B", align: "center", letterSpacing: 4 },
        { id: "rec-sub", type: "text", zIndex: 6, x: 96, y: 108, width: 528, height: 22, visible: true, content: "RECEIPT #0206-2026  •  CASHIER: INNSSAAAN", fontFamily: MONO, fontSize: 12, color: "#52525B", align: "center", letterSpacing: 1.5 },
        { id: "rec-date", type: "date", zIndex: 6, x: 96, y: 136, width: 528, height: 22, visible: true, content: "DATE: {{date}}", fontFamily: MONO, fontSize: 12, color: "#71717A", align: "center", letterSpacing: 1.5 },
        { id: "rec-rule-1", type: "shape", shapeKind: "rect", zIndex: 5, x: 96, y: 174, width: 528, height: 2, visible: true, tintColor: "#18181B" },
        ...crispSlotBorders(
          [
            { id: "slot-1", index: 0, x: 96, y: 212, width: 528, height: 224, borderRadius: 4 },
            { id: "slot-2", index: 1, x: 96, y: 454, width: 528, height: 224, borderRadius: 4 },
            { id: "slot-3", index: 2, x: 96, y: 696, width: 528, height: 224, borderRadius: 4 },
            { id: "slot-4", index: 3, x: 96, y: 938, width: 528, height: 224, borderRadius: 4 },
          ],
          "#18181B",
          1.5
        ),
        { id: "rec-rule-2", type: "shape", shapeKind: "rect", zIndex: 5, x: 96, y: 1184, width: 528, height: 2, visible: true, tintColor: "#18181B" },
        { id: "rec-item-1", type: "text", zIndex: 6, x: 96, y: 1198, width: 528, height: 22, visible: true, content: "01  GOOD VIBES & SMILES .......... 100%", fontFamily: MONO, fontSize: 13, color: "#27272A", align: "left", letterSpacing: 1 },
        { id: "rec-item-2", type: "text", zIndex: 6, x: 96, y: 1226, width: 528, height: 22, visible: true, content: "02  UNFORGETTABLE MEMORY ......... FREE", fontFamily: MONO, fontSize: 13, color: "#27272A", align: "left", letterSpacing: 1 },
        { id: "rec-total", type: "text", zIndex: 6, x: 96, y: 1258, width: 528, height: 26, visible: true, content: "TOTAL: PRICELESS ♥", fontFamily: MONO, fontSize: 16, color: "#18181B", align: "left", letterSpacing: 1.5 },
        { id: "rec-barcode", type: "shape", shapeKind: "barcode", zIndex: 8, x: 96, y: 1300, width: 250, height: 48, visible: true, tintColor: "#18181B", opacity: 0.88 },
        { id: "rec-thanks", type: "text", zIndex: 8, x: 360, y: 1310, width: 264, height: 30, visible: true, content: "Thank you!", fontFamily: CAVEAT, fontSize: 28, color: "#18181B", align: "right" },
      ],
      watermark: enforceMandatoryWatermark({ placement: "bottom-right", contrastMode: "dark" }),
    },
  },

  // 7. ANALOG SCRAPBOOK POLAROID 4-CUT (Washi tape & wax seal overlapping photo corners!)
  {
    id: "viral-scrapbook-polaroid-4cut",
    slug: "viral-scrapbook-polaroid-4cut",
    title_id: "Analog Scrapbook — Washi Tape & Wax Seal 4-Cut",
    title_en: "Analog Scrapbook — Washi Tape & Wax Seal 4-Cut",
    description_id:
      "Buku tempel analog di atas kertas kraft hangat dengan 4 Polaroid miring, selotip washi menembus sudut foto, segel lilin, & klip besi.",
    description_en:
      "Analog kraft-paper scrapbook with 4 tilted Polaroids, washi tape overlapping photo corners, wax seal, and binder clip.",
    category: "polaroid",
    theme: "vintage",
    popularity_score: 99,
    is_featured: true,
    is_new: true,
    added_at: ADDED_AT,
    document: {
      schemaVersion: "1.0",
      templateId: "viral-scrapbook-polaroid-4cut",
      version: 1,
      category: "polaroid",
      theme: "vintage",
      canvas: {
        width: 800,
        height: 1200,
        aspectRatio: "2:3",
        background: { type: "gradient", value: "linear-gradient(160deg, #E7DEC8 0%, #D9CDB4 55%, #C8B89A 100%)" },
      },
      slots: [
        { id: "slot-1", index: 0, x: 74, y: 152, width: 294, height: 320, rotation: -3, borderRadius: 4, filter: "film" },
        { id: "slot-2", index: 1, x: 432, y: 168, width: 294, height: 320, rotation: 3, borderRadius: 4, filter: "vintage" },
        { id: "slot-3", index: 2, x: 74, y: 618, width: 294, height: 320, rotation: 2.5, borderRadius: 4, filter: "vintage" },
        { id: "slot-4", index: 3, x: 432, y: 602, width: 294, height: 320, rotation: -2.5, borderRadius: 4, filter: "film" },
      ],
      layers: [
        // Polaroid white paper cards behind slots
        { id: "sb-p1", type: "shape", shapeKind: "rect", zIndex: -2, x: 56, y: 134, width: 330, height: 404, rotation: -3, borderRadius: 6, visible: true, tintColor: "#FAF7F0", strokeColor: "#A8A29E", strokeWidth: 1.5 },
        { id: "sb-p2", type: "shape", shapeKind: "rect", zIndex: -2, x: 414, y: 150, width: 330, height: 404, rotation: 3, borderRadius: 6, visible: true, tintColor: "#FAF7F0", strokeColor: "#A8A29E", strokeWidth: 1.5 },
        { id: "sb-p3", type: "shape", shapeKind: "rect", zIndex: -2, x: 56, y: 600, width: 330, height: 404, rotation: 2.5, borderRadius: 6, visible: true, tintColor: "#FAF7F0", strokeColor: "#A8A29E", strokeWidth: 1.5 },
        { id: "sb-p4", type: "shape", shapeKind: "rect", zIndex: -2, x: 414, y: 584, width: 330, height: 404, rotation: -2.5, borderRadius: 6, visible: true, tintColor: "#FAF7F0", strokeColor: "#A8A29E", strokeWidth: 1.5 },
        // Header
        { id: "sb-title", type: "text", zIndex: 5, x: 48, y: 36, width: 500, height: 54, visible: true, content: "Memory Scrapbook", fontFamily: CAVEAT, fontSize: 50, color: "#292524", align: "left" },
        { id: "sb-date", type: "date", zIndex: 5, x: 48, y: 90, width: 420, height: 24, visible: true, content: "ANALOG ARCHIVE // {{date}}", fontFamily: MONO, fontSize: 12, color: "#57534E", align: "left", letterSpacing: 2 },
        // Perintilan overlapping photo corners (zIndex 12..15)
        { id: "sb-tape-1", type: "sticker", assetId: VECTOR_STICKERS.washiTape, zIndex: 14, x: 140, y: 112, width: 128, height: 48, rotation: -12, visible: true, opacity: 0.92 },
        { id: "sb-tape-2", type: "sticker", assetId: VECTOR_STICKERS.washiTape, zIndex: 14, x: 546, y: 128, width: 128, height: 48, rotation: 14, visible: true, opacity: 0.92 },
        { id: "sb-clip-1", type: "sticker", assetId: VECTOR_STICKERS.binderClip, zIndex: 15, x: 46, y: 576, width: 68, height: 68, rotation: -18, visible: true },
        { id: "sb-wax-1", type: "sticker", assetId: VECTOR_STICKERS.waxSeal, zIndex: 15, x: 676, y: 882, width: 84, height: 84, rotation: 8, visible: true },
        { id: "sb-leaf-1", type: "sticker", assetId: CANVA_ART.eucalyptusSprig, zIndex: 13, x: 344, y: 468, width: 112, height: 112, rotation: 22, visible: true, opacity: 0.9 },
        { id: "sb-stamp", type: "sticker", assetId: VECTOR_STICKERS.postalStamp, zIndex: 12, x: 632, y: 34, width: 110, height: 110, rotation: 8, visible: true, opacity: 0.85 },
        { id: "sb-note-1", type: "text", zIndex: 12, x: 74, y: 486, width: 294, height: 34, rotation: -3, visible: true, content: "golden afternoon", fontFamily: CAVEAT, fontSize: 28, color: "#44403C", align: "center" },
        { id: "sb-note-2", type: "text", zIndex: 12, x: 432, y: 944, width: 294, height: 34, rotation: -2.5, visible: true, content: "keep forever ♥", fontFamily: CAVEAT, fontSize: 28, color: "#7F1D1D", align: "center" },
        { id: "sb-footer", type: "text", zIndex: 10, x: 48, y: 1054, width: 460, height: 30, visible: true, content: "COLLECTED MOMENTS • PRINTED ON COTTON", fontFamily: MONO, fontSize: 12, color: "#44403C", align: "left", letterSpacing: 1.5 },
        { id: "sb-barcode", type: "shape", shapeKind: "barcode", zIndex: 10, x: 48, y: 1094, width: 180, height: 34, visible: true, tintColor: "#292524", opacity: 0.8 },
      ],
      watermark: enforceMandatoryWatermark({ placement: "bottom-right", contrastMode: "dark" }),
    },
  },

  // 8. MIDNIGHT CINEMA DUAL TICKET STUBS 8-CUT
  {
    id: "viral-cinema-double-ticket-8cut",
    slug: "viral-cinema-double-ticket-8cut",
    title_id: "Midnight Cinema — Dual Ticket Stubs 8-Cut",
    title_en: "Midnight Cinema — Dual Ticket Stubs 8-Cut",
    description_id:
      "Dua strip tiket bioskop klasik (total 8 foto) lengkap dengan tirai teater, popcorn, clapperboard menembus tepi foto, & barcode.",
    description_en:
      "Classic dual cinema ticket strips (8 photos total) with theater curtain, popcorn bucket, overlapping clapperboard, and barcodes.",
    category: "photobox",
    theme: "vintage",
    popularity_score: 98,
    is_featured: true,
    is_new: true,
    added_at: ADDED_AT,
    document: {
      schemaVersion: "1.0",
      templateId: "viral-cinema-double-ticket-8cut",
      version: 1,
      category: "photobox",
      theme: "vintage",
      canvas: { width: 1000, height: 1500, aspectRatio: "2:3", background: { type: "solid", value: "#1C0B0E" } },
      slots: [
        { id: "slot-1", index: 0, x: 84, y: 248, width: 376, height: 236, borderRadius: 6, filter: "cinematic" },
        { id: "slot-2", index: 1, x: 84, y: 504, width: 376, height: 236, borderRadius: 6, filter: "cinematic" },
        { id: "slot-3", index: 2, x: 84, y: 760, width: 376, height: 236, borderRadius: 6, filter: "cinematic" },
        { id: "slot-4", index: 3, x: 84, y: 1016, width: 376, height: 236, borderRadius: 6, filter: "cinematic" },
        { id: "slot-5", index: 4, x: 540, y: 248, width: 376, height: 236, borderRadius: 6, filter: "cinematic" },
        { id: "slot-6", index: 5, x: 540, y: 504, width: 376, height: 236, borderRadius: 6, filter: "cinematic" },
        { id: "slot-7", index: 6, x: 540, y: 760, width: 376, height: 236, borderRadius: 6, filter: "cinematic" },
        { id: "slot-8", index: 7, x: 540, y: 1016, width: 376, height: 236, borderRadius: 6, filter: "cinematic" },
      ],
      layers: [
        { id: "cin-t1", type: "shape", shapeKind: "ticket", zIndex: -3, x: 44, y: 36, width: 456, height: 1428, borderRadius: 20, visible: true, tintColor: "#FBF7EE", strokeColor: "#991B1B", strokeWidth: 2.5 },
        { id: "cin-t2", type: "shape", shapeKind: "ticket", zIndex: -3, x: 500, y: 36, width: 456, height: 1428, borderRadius: 20, visible: true, tintColor: "#FBF7EE", strokeColor: "#991B1B", strokeWidth: 2.5 },
        { id: "cin-curtain-1", type: "sticker", assetId: CANVA_REF_ART.theaterCurtainTop, zIndex: 10, x: 52, y: 36, width: 440, height: 90, visible: true },
        { id: "cin-curtain-2", type: "sticker", assetId: CANVA_REF_ART.theaterCurtainTop, zIndex: 10, x: 508, y: 36, width: 440, height: 90, visible: true },
        { id: "cin-h1", type: "text", zIndex: 11, x: 84, y: 132, width: 376, height: 48, visible: true, content: "MIDNIGHT SHOW", fontFamily: BEBAS, fontSize: 44, color: "#991B1B", align: "center", letterSpacing: 3 },
        { id: "cin-h2", type: "text", zIndex: 11, x: 540, y: 132, width: 376, height: 48, visible: true, content: "MIDNIGHT SHOW", fontFamily: BEBAS, fontSize: 44, color: "#991B1B", align: "center", letterSpacing: 3 },
        { id: "cin-m1", type: "text", zIndex: 11, x: 84, y: 188, width: 376, height: 24, visible: true, content: "ADMIT ONE  •  ROW G  •  SEAT 08", fontFamily: MONO, fontSize: 13, color: "#44403C", align: "center", letterSpacing: 1.5 },
        { id: "cin-m2", type: "text", zIndex: 11, x: 540, y: 188, width: 376, height: 24, visible: true, content: "ADMIT ONE  •  ROW G  •  SEAT 09", fontFamily: MONO, fontSize: 13, color: "#44403C", align: "center", letterSpacing: 1.5 },
        // Overlapping cinema stickers!
        { id: "cin-popcorn", type: "sticker", assetId: CANVA_REF_ART.popcornBucket, zIndex: 14, x: 404, y: 696, width: 110, height: 120, rotation: -10, visible: true },
        { id: "cin-clapper", type: "sticker", assetId: CANVA_REF_ART.clapperboard, zIndex: 14, x: 468, y: 1188, width: 120, height: 110, rotation: 8, visible: true },
        { id: "cin-badge-1", type: "sticker", assetId: "badge:NOW SHOWING|#991B1B|#FFFFFF", zIndex: 14, x: 76, y: 454, width: 120, height: 54, rotation: -4, visible: true },
        { id: "cin-b1", type: "shape", shapeKind: "barcode", zIndex: 10, x: 152, y: 1300, width: 240, height: 46, visible: true, tintColor: "#1C1917", opacity: 0.85 },
        { id: "cin-b2", type: "shape", shapeKind: "barcode", zIndex: 10, x: 608, y: 1300, width: 240, height: 46, visible: true, tintColor: "#1C1917", opacity: 0.85 },
        { id: "cin-d1", type: "date", zIndex: 10, x: 84, y: 1364, width: 376, height: 24, visible: true, content: "JEVALLENE CINEMA // {{date}}", fontFamily: MONO, fontSize: 12, color: "#78716C", align: "center", letterSpacing: 1.5 },
        { id: "cin-d2", type: "date", zIndex: 10, x: 540, y: 1364, width: 376, height: 24, visible: true, content: "JEVALLENE CINEMA // {{date}}", fontFamily: MONO, fontSize: 12, color: "#78716C", align: "center", letterSpacing: 1.5 },
      ],
      watermark: enforceMandatoryWatermark({ placement: "bottom-right", contrastMode: "dark" }),
    },
  },

  // 9. HIGH-FASHION MAGAZINE COVER 2-CUT (Text overlapping photo!)
  {
    id: "viral-magazine-vogue-cover-2cut",
    slug: "viral-magazine-vogue-cover-2cut",
    title_id: "JEVALLENE VOGUE — Sampul Majalah Fashion 2-Cut",
    title_en: "JEVALLENE VOGUE — High-Fashion Magazine 2-Cut",
    description_id:
      "Sampul majalah fashion kelas atas dengan masthead raksasa, headline cover menembus foto utama, dan barcode majalah.",
    description_en:
      "High-fashion magazine cover with giant serif masthead, cover lines overlapping the hero portrait, and issue barcode.",
    category: "collage",
    theme: "editorial",
    popularity_score: 99,
    is_featured: true,
    is_new: true,
    added_at: ADDED_AT,
    document: {
      schemaVersion: "1.0",
      templateId: "viral-magazine-vogue-cover-2cut",
      version: 1,
      category: "collage",
      theme: "editorial",
      canvas: { width: 800, height: 1200, aspectRatio: "2:3", background: { type: "solid", value: "#FAF9F6" } },
      slots: [
        { id: "slot-1", index: 0, x: 40, y: 120, width: 720, height: 780, borderRadius: 4, filter: "cinematic" },
        { id: "slot-2", index: 1, x: 40, y: 922, width: 350, height: 220, borderRadius: 4, filter: "bw" },
      ],
      layers: [
        // Giant masthead overlapping top of photo!
        { id: "mag-masthead", type: "text", zIndex: 14, x: 24, y: 24, width: 752, height: 124, visible: true, content: "JEVALLENE", fontFamily: PLAYFAIR, fontSize: 112, color: "#111827", align: "center", letterSpacing: 6, shadow: "0 4px 16px rgba(255,255,255,0.85)" },
        { id: "mag-issue", type: "text", zIndex: 14, x: 56, y: 154, width: 320, height: 24, visible: true, content: "DECEMBER ISSUE  •  VOL. 26", fontFamily: MONO, fontSize: 13, color: "#FFFFFF", align: "left", letterSpacing: 2, shadow: "0 2px 8px rgba(0,0,0,0.8)" },
        // Editorial cover lines overlapping the portrait
        { id: "mag-cover-1", type: "text", zIndex: 14, x: 64, y: 540, width: 420, height: 46, visible: true, content: "THE ICONIC", fontFamily: BEBAS, fontSize: 48, color: "#FFFFFF", align: "left", letterSpacing: 4, shadow: "0 2px 14px rgba(0,0,0,0.85)" },
        { id: "mag-cover-2", type: "text", zIndex: 14, x: 64, y: 590, width: 460, height: 54, visible: true, content: "WINTER EDITION", fontFamily: PLAYFAIR, fontSize: 40, color: "#FDE047", align: "left", shadow: "0 2px 14px rgba(0,0,0,0.85)" },
        { id: "mag-cover-3", type: "text", zIndex: 14, x: 64, y: 650, width: 380, height: 48, visible: true, content: "Exclusive inside: How to own every frame without trying too hard.", fontFamily: SANS, fontSize: 14, color: "#F8FAFC", align: "left", shadow: "0 2px 8px rgba(0,0,0,0.9)" },
        { id: "mag-badge", type: "sticker", assetId: "badge:COVER STAR|#111827|#FDE047", zIndex: 15, x: 560, y: 154, width: 120, height: 58, rotation: 5, visible: true },
        { id: "mag-sparkle", type: "sticker", assetId: CANVA_ART.goldSparkle, zIndex: 15, x: 650, y: 780, width: 78, height: 78, visible: true },
        // Bottom editorial block beside slot-2
        { id: "mag-b-head", type: "text", zIndex: 10, x: 416, y: 928, width: 344, height: 42, visible: true, content: "BEHIND THE LENS", fontFamily: BEBAS, fontSize: 36, color: "#111827", align: "left", letterSpacing: 3 },
        { id: "mag-b-copy", type: "text", zIndex: 10, x: 416, y: 974, width: 344, height: 60, visible: true, content: "Shot exclusively at Jevallene Studio. Timeless monochrome & crisp contrast.", fontFamily: PLAYFAIR, fontSize: 14, color: "#57534E", align: "left" },
        { id: "mag-barcode", type: "shape", shapeKind: "barcode", zIndex: 10, x: 416, y: 1054, width: 180, height: 44, visible: true, tintColor: "#111827", opacity: 0.9 },
        { id: "mag-date", type: "date", zIndex: 10, x: 416, y: 1108, width: 220, height: 22, visible: true, content: "{{date}}", fontFamily: MONO, fontSize: 12, color: "#44403C", align: "left", letterSpacing: 1.5 },
      ],
      watermark: enforceMandatoryWatermark({ placement: "bottom-right", contrastMode: "dark" }),
    },
  },

  // 10. K-POP TOPLOADER DECO 4-CUT (Heavy cute/Y2K stickers overlapping!)
  {
    id: "viral-kpop-toploader-4cut",
    slug: "viral-kpop-toploader-4cut",
    title_id: "K-Pop Toploader — Deco Stiker 4-Cut",
    title_en: "K-Pop Toploader — Deco Sticker 4-Cut",
    description_id:
      "Gaya toploader photocard K-Pop penuh stiker bintang krom, pita, hati Y2K, dan badge menembus bingkai foto.",
    description_en:
      "K-Pop photocard toploader aesthetic packed with chrome stars, ribbons, Y2K hearts, and badges overlapping the photo frames.",
    category: "photobox",
    theme: "cute",
    popularity_score: 98,
    is_featured: true,
    is_new: true,
    added_at: ADDED_AT,
    document: {
      schemaVersion: "1.0",
      templateId: "viral-kpop-toploader-4cut",
      version: 1,
      category: "photobox",
      theme: "cute",
      canvas: { width: 800, height: 1200, aspectRatio: "2:3", background: { type: "gradient", value: "linear-gradient(155deg, #FCE7F3 0%, #E0E7FF 52%, #CCFBF1 100%)" } },
      slots: [
        { id: "slot-1", index: 0, x: 64, y: 164, width: 320, height: 400, borderRadius: 18, filter: "korean" },
        { id: "slot-2", index: 1, x: 416, y: 164, width: 320, height: 400, borderRadius: 18, filter: "korean" },
        { id: "slot-3", index: 2, x: 64, y: 596, width: 320, height: 400, borderRadius: 18, filter: "korean" },
        { id: "slot-4", index: 3, x: 416, y: 596, width: 320, height: 400, borderRadius: 18, filter: "korean" },
      ],
      layers: [
        { id: "kp-title", type: "text", zIndex: 7, x: 64, y: 44, width: 672, height: 64, visible: true, content: "MY BIAS PHOTOCARD", fontFamily: BEBAS, fontSize: 58, color: "#1E1B4B", align: "center", letterSpacing: 5 },
        { id: "kp-sub", type: "text", zIndex: 7, x: 64, y: 112, width: 672, height: 24, visible: true, content: "TOPLOADER DECO EDITION  •  100% STAN WORTHY", fontFamily: MONO, fontSize: 12, color: "#DB2777", align: "center", letterSpacing: 2 },
        ...crispSlotBorders(
          [
            { id: "slot-1", index: 0, x: 64, y: 164, width: 320, height: 400, borderRadius: 18 },
            { id: "slot-2", index: 1, x: 416, y: 164, width: 320, height: 400, borderRadius: 18 },
            { id: "slot-3", index: 2, x: 64, y: 596, width: 320, height: 400, borderRadius: 18 },
            { id: "slot-4", index: 3, x: 416, y: 596, width: 320, height: 400, borderRadius: 18 },
          ],
          "#FFFFFF",
          5
        ),
        // Overlapping deco stickers!
        { id: "kp-star-1", type: "sticker", assetId: CANVA_ART.chromeStar, zIndex: 14, x: 38, y: 140, width: 74, height: 74, rotation: -12, visible: true },
        { id: "kp-heart-1", type: "sticker", assetId: CANVA_ART.y2kHeart, zIndex: 14, x: 682, y: 146, width: 78, height: 78, rotation: 10, visible: true },
        { id: "kp-ribbon", type: "sticker", assetId: CANVA_ART.partyRibbon, zIndex: 14, x: 332, y: 544, width: 136, height: 72, visible: true },
        { id: "kp-disco", type: "sticker", assetId: CANVA_ART.discoBall, zIndex: 14, x: 34, y: 940, width: 78, height: 78, visible: true },
        { id: "kp-butterfly", type: "sticker", assetId: GROOVY_ART.butterflyGroovy, zIndex: 14, x: 676, y: 936, width: 82, height: 82, rotation: 14, visible: true },
        { id: "kp-badge-1", type: "sticker", assetId: "badge:STAN|#EC4899|#FFFFFF", zIndex: 15, x: 184, y: 536, width: 96, height: 50, rotation: -6, visible: true },
        { id: "kp-badge-2", type: "sticker", assetId: "badge:100% REAL|#38D1BF|#111827", zIndex: 15, x: 510, y: 970, width: 112, height: 52, rotation: 4, visible: true },
        { id: "kp-date", type: "date", zIndex: 10, x: 64, y: 1068, width: 460, height: 26, visible: true, content: "DECO ARCHIVE // {{date}}", fontFamily: MONO, fontSize: 13, color: "#312E81", align: "left", letterSpacing: 2 },
      ],
      watermark: enforceMandatoryWatermark({ placement: "bottom-right", contrastMode: "dark" }),
    },
  },

  // 11. MIDNIGHT VINYL LP SLEEVE 3-CUT (Vinyl disc peeking over photo!)
  {
    id: "viral-vinyl-record-sleeve-3cut",
    slug: "viral-vinyl-record-sleeve-3cut",
    title_id: "Midnight Vinyl — LP Sleeve & Lyrics 3-Cut",
    title_en: "Midnight Vinyl — LP Sleeve & Lyrics 3-Cut",
    description_id:
      "Sampul piringan hitam LP klasik dengan piringan vinyl menembus sisi foto, gelombang suara, & daftar lagu Side A.",
    description_en:
      "Classic LP vinyl record sleeve with vinyl disc peeking behind/over the hero slot, soundwave, and Side A tracklist.",
    category: "collage",
    theme: "dark",
    popularity_score: 97,
    is_featured: false,
    is_new: true,
    added_at: ADDED_AT,
    document: {
      schemaVersion: "1.0",
      templateId: "viral-vinyl-record-sleeve-3cut",
      version: 1,
      category: "collage",
      theme: "dark",
      canvas: { width: 800, height: 1200, aspectRatio: "2:3", background: { type: "gradient", value: "linear-gradient(180deg, #181412 0%, #271E18 55%, #120F0E 100%)" } },
      slots: [
        { id: "slot-1", index: 0, x: 68, y: 140, width: 480, height: 480, borderRadius: 8, filter: "film" },
        { id: "slot-2", index: 1, x: 68, y: 656, width: 320, height: 280, borderRadius: 8, filter: "vintage" },
        { id: "slot-3", index: 2, x: 412, y: 656, width: 320, height: 280, borderRadius: 8, filter: "film" },
      ],
      layers: [
        { id: "vn-disc", type: "sticker", assetId: VECTOR_STICKERS.vinylDisc, zIndex: 13, x: 472, y: 204, width: 280, height: 280, rotation: 15, visible: true },
        { id: "vn-notes", type: "sticker", assetId: VECTOR_STICKERS.musicNotes, zIndex: 14, x: 640, y: 124, width: 84, height: 84, visible: true },
        { id: "vn-kicker", type: "text", zIndex: 8, x: 68, y: 46, width: 664, height: 24, visible: true, content: "STEREO 33⅓ RPM  •  LIMITED PRESSING", fontFamily: MONO, fontSize: 12, color: "#F59E0B", align: "left", letterSpacing: 3 },
        { id: "vn-title", type: "text", zIndex: 8, x: 68, y: 74, width: 664, height: 52, visible: true, content: "MIDNIGHT SESSIONS", fontFamily: PLAYFAIR, fontSize: 44, color: "#FAF7F2", align: "left" },
        ...crispSlotBorders(
          [
            { id: "slot-1", index: 0, x: 68, y: 140, width: 480, height: 480, borderRadius: 8 },
            { id: "slot-2", index: 1, x: 68, y: 656, width: 320, height: 280, borderRadius: 8 },
            { id: "slot-3", index: 2, x: 412, y: 656, width: 320, height: 280, borderRadius: 8 },
          ],
          "rgba(245, 158, 11, 0.55)",
          2
        ),
        { id: "vn-wave", type: "sticker", assetId: VECTOR_STICKERS.soundwaveMark, zIndex: 10, x: 68, y: 958, width: 240, height: 48, visible: true },
        { id: "vn-side", type: "text", zIndex: 10, x: 68, y: 1018, width: 664, height: 24, visible: true, content: "SIDE A: 01. GOLDEN HOUR  •  02. AFTERGLOW  •  03. FOREVER", fontFamily: MONO, fontSize: 12, color: "#D6D3D1", align: "left", letterSpacing: 1.5 },
        { id: "vn-quote", type: "text", zIndex: 10, x: 68, y: 1054, width: 520, height: 28, visible: true, content: "\"Put the needle on the record and stay awhile.\"", fontFamily: PLAYFAIR, fontSize: 16, color: "#FDE68A", align: "left" },
        { id: "vn-date", type: "date", zIndex: 10, x: 68, y: 1094, width: 420, height: 22, visible: true, content: "RECORDED // {{date}}", fontFamily: MONO, fontSize: 12, color: "#A8A29E", align: "left", letterSpacing: 2 },
      ],
      watermark: enforceMandatoryWatermark({ placement: "bottom-right", contrastMode: "light" }),
    },
  },

  // 12. KYOTO MATCHA CAFE DIARY STORY 3-CUT
  {
    id: "viral-matcha-cafe-diary-3cut",
    slug: "viral-matcha-cafe-diary-3cut",
    title_id: "Kyoto Matcha Diary — Cafe Date Story 3-Cut",
    title_en: "Kyoto Matcha Diary — Cafe Date Story 3-Cut",
    description_id:
      "Jurnal kencan kafe bernuansa matcha & kertas krem dengan ilustrasi gelas matcha menembus bingkai foto, washi tape, & tulisan tangan.",
    description_en:
      "Warm cream & matcha cafe date IG Story with iced matcha cup overlapping the photo frame, washi tape, and handwritten notes.",
    category: "ig_story",
    theme: "aesthetic",
    popularity_score: 97,
    is_featured: true,
    is_new: true,
    added_at: ADDED_AT,
    document: {
      schemaVersion: "1.0",
      templateId: "viral-matcha-cafe-diary-3cut",
      version: 1,
      category: "ig_story",
      theme: "aesthetic",
      canvas: { width: 1080, height: 1920, aspectRatio: "9:16", background: { type: "solid", value: "#F5F2EA" } },
      slots: [
        { id: "slot-1", index: 0, x: 96, y: 260, width: 888, height: 450, borderRadius: 16, filter: "korean" },
        { id: "slot-2", index: 1, x: 96, y: 748, width: 426, height: 470, borderRadius: 16, filter: "korean" },
        { id: "slot-3", index: 2, x: 558, y: 748, width: 426, height: 470, borderRadius: 16, filter: "aesthetic" },
      ],
      layers: [
        { id: "mc-title", type: "text", zIndex: 7, x: 96, y: 84, width: 888, height: 74, visible: true, content: "Matcha & Slow Mornings", fontFamily: PLAYFAIR, fontSize: 64, color: "#064E3B", align: "left" },
        { id: "mc-sub", type: "text", zIndex: 7, x: 96, y: 170, width: 888, height: 32, visible: true, content: "CAFE JOURNAL  •  ICED MATCHA LATTE  •  KYOTO VIBES", fontFamily: MONO, fontSize: 17, color: "#059669", align: "left", letterSpacing: 2.5 },
        ...crispSlotBorders(
          [
            { id: "slot-1", index: 0, x: 96, y: 260, width: 888, height: 450, borderRadius: 16 },
            { id: "slot-2", index: 1, x: 96, y: 748, width: 426, height: 470, borderRadius: 16 },
            { id: "slot-3", index: 2, x: 558, y: 748, width: 426, height: 470, borderRadius: 16 },
          ],
          "#A7F3D0",
          4
        ),
        // Overlapping cafe stickers
        { id: "mc-cup", type: "sticker", assetId: EDITORIAL_ART.matchaCup, zIndex: 14, x: 824, y: 580, width: 170, height: 196, rotation: 8, visible: true },
        { id: "mc-tape", type: "sticker", assetId: VECTOR_STICKERS.washiTape, zIndex: 14, x: 420, y: 226, width: 220, height: 68, rotation: -3, visible: true },
        { id: "mc-leaf", type: "sticker", assetId: CANVA_ART.eucalyptusSprig, zIndex: 14, x: 64, y: 1140, width: 150, height: 150, rotation: -16, visible: true },
        { id: "mc-note", type: "text", zIndex: 11, x: 96, y: 1320, width: 888, height: 76, visible: true, content: "two iced matchas & nowhere to rush today.", fontFamily: CAVEAT, fontSize: 56, color: "#064E3B", align: "center" },
        { id: "mc-badge", type: "sticker", assetId: "badge:JAJAN DULU|#D1FAE5|#065F46", zIndex: 12, x: 96, y: 1456, width: 150, height: 68, rotation: -3, visible: true },
        { id: "mc-date", type: "date", zIndex: 11, x: 96, y: 1570, width: 520, height: 30, visible: true, content: "CAFE RECEIPT // {{date}}", fontFamily: MONO, fontSize: 18, color: "#047857", align: "left", letterSpacing: 2 },
      ],
      watermark: enforceMandatoryWatermark({ placement: "bottom-right", contrastMode: "dark" }),
    },
  },

  // 13. CCD CAMERA 3x2 CONTACT SHEET 6-CUT
  {
    id: "viral-retro-ccd-3x2-6cut",
    slug: "viral-retro-ccd-3x2-6cut",
    title_id: "35mm Contact Sheet — Darkroom 3x2 (6-Cut)",
    title_en: "35mm Contact Sheet — Darkroom 3x2 (6-Cut)",
    description_id:
      "Lembar kontak film 35mm ala ruang gelap fotografi (3x2) lengkap dengan lubang sprocket, kode frame 01A–06A, dan kilau emas.",
    description_en:
      "Darkroom 35mm contact sheet (3x2) complete with top & bottom film sprockets, 01A–06A frame numbers, and gold sparkle accents.",
    category: "photobox",
    theme: "dark",
    popularity_score: 98,
    is_featured: true,
    is_new: true,
    added_at: ADDED_AT,
    document: {
      schemaVersion: "1.0",
      templateId: "viral-retro-ccd-3x2-6cut",
      version: 1,
      category: "photobox",
      theme: "dark",
      canvas: { width: 1200, height: 900, aspectRatio: "custom", background: { type: "solid", value: "#0B0B0D" } },
      slots: [
        { id: "slot-1", index: 0, x: 64, y: 144, width: 336, height: 280, borderRadius: 2, filter: "film" },
        { id: "slot-2", index: 1, x: 432, y: 144, width: 336, height: 280, borderRadius: 2, filter: "film" },
        { id: "slot-3", index: 2, x: 800, y: 144, width: 336, height: 280, borderRadius: 2, filter: "bw" },
        { id: "slot-4", index: 3, x: 64, y: 472, width: 336, height: 280, borderRadius: 2, filter: "film" },
        { id: "slot-5", index: 4, x: 432, y: 472, width: 336, height: 280, borderRadius: 2, filter: "retro" },
        { id: "slot-6", index: 5, x: 800, y: 472, width: 336, height: 280, borderRadius: 2, filter: "film" },
      ],
      layers: [
        { id: "cs-head", type: "text", zIndex: 6, x: 64, y: 40, width: 720, height: 34, visible: true, content: "PORTRA 400  •  35MM CONTACT SHEET  •  6 FRAMES", fontFamily: MONO, fontSize: 18, color: "#FB923C", align: "left", letterSpacing: 3 },
        { id: "cs-badge", type: "sticker", assetId: "badge:35MM FILM|#FB923C|#111827", zIndex: 12, x: 960, y: 34, width: 120, height: 54, visible: true },
        { id: "cs-sp1", type: "shape", shapeKind: "sprocket", zIndex: 5, x: 18, y: 120, width: 24, height: 660, visible: true, tintColor: "#27272A" },
        { id: "cs-sp2", type: "shape", shapeKind: "sprocket", zIndex: 5, x: 1158, y: 120, width: 24, height: 660, visible: true, tintColor: "#27272A" },
        { id: "cs-n1", type: "text", zIndex: 10, x: 64, y: 116, width: 120, height: 20, visible: true, content: "▲ 01A", fontFamily: MONO, fontSize: 12, color: "#FB923C", align: "left" },
        { id: "cs-n2", type: "text", zIndex: 10, x: 432, y: 116, width: 120, height: 20, visible: true, content: "▲ 02A", fontFamily: MONO, fontSize: 12, color: "#FB923C", align: "left" },
        { id: "cs-n3", type: "text", zIndex: 10, x: 800, y: 116, width: 120, height: 20, visible: true, content: "▲ 03A", fontFamily: MONO, fontSize: 12, color: "#FB923C", align: "left" },
        { id: "cs-n4", type: "text", zIndex: 10, x: 64, y: 444, width: 120, height: 20, visible: true, content: "▲ 04A", fontFamily: MONO, fontSize: 12, color: "#FB923C", align: "left" },
        { id: "cs-n5", type: "text", zIndex: 10, x: 432, y: 444, width: 120, height: 20, visible: true, content: "▲ 05A", fontFamily: MONO, fontSize: 12, color: "#FB923C", align: "left" },
        { id: "cs-n6", type: "text", zIndex: 10, x: 800, y: 444, width: 120, height: 20, visible: true, content: "▲ 06A", fontFamily: MONO, fontSize: 12, color: "#FB923C", align: "left" },
        { id: "cs-sparkle", type: "sticker", assetId: CANVA_ART.goldSparkle, zIndex: 14, x: 744, y: 394, width: 76, height: 76, visible: true },
        { id: "cs-barcode", type: "shape", shapeKind: "barcode", zIndex: 10, x: 64, y: 800, width: 200, height: 42, visible: true, tintColor: "#F8FAFC", opacity: 0.85 },
        { id: "cs-date", type: "date", zIndex: 10, x: 290, y: 810, width: 420, height: 24, visible: true, content: "DEVELOPED // {{date}}", fontFamily: MONO, fontSize: 14, color: "#A1A1AA", align: "left", letterSpacing: 2 },
      ],
      watermark: enforceMandatoryWatermark({ placement: "bottom-right", contrastMode: "light" }),
    },
  },

  // 14. DEAR DIARY WAX SEAL LOVE LETTER 2-CUT
  {
    id: "viral-love-letter-scrap-2cut",
    slug: "viral-love-letter-scrap-2cut",
    title_id: "Dear Diary — Wax Seal Love Letter 2-Cut",
    title_en: "Dear Diary — Wax Seal Love Letter 2-Cut",
    description_id:
      "Surat cinta klasik di atas kertas katun dengan sobekan kertas kraft, buket bunga, dan segel lilin merah menembus bingkai.",
    description_en:
      "Romantic cotton-paper love letter with torn kraft paper, floral bouquet, and a crimson wax seal overlapping the photo frame.",
    category: "polaroid",
    theme: "romantic",
    popularity_score: 96,
    is_featured: false,
    is_new: true,
    added_at: ADDED_AT,
    document: {
      schemaVersion: "1.0",
      templateId: "viral-love-letter-scrap-2cut",
      version: 1,
      category: "polaroid",
      theme: "romantic",
      canvas: { width: 800, height: 1200, aspectRatio: "2:3", background: { type: "solid", value: "#FDF6EE" } },
      slots: [
        { id: "slot-1", index: 0, x: 110, y: 180, width: 580, height: 410, rotation: -1.5, borderRadius: 10, filter: "aesthetic" },
        { id: "slot-2", index: 1, x: 110, y: 636, width: 580, height: 410, rotation: 1.5, borderRadius: 10, filter: "aesthetic" },
      ],
      layers: [
        { id: "ll-kraft", type: "sticker", assetId: CANVA_REF_ART.tornKraftPaper, zIndex: -3, x: 44, y: 120, width: 712, height: 960, visible: true, opacity: 0.7 },
        { id: "ll-floral", type: "sticker", assetId: CANVA_ART.floralBouquetTop, zIndex: 14, x: 46, y: 24, width: 220, height: 180, visible: true },
        { id: "ll-title", type: "text", zIndex: 10, x: 260, y: 58, width: 460, height: 54, visible: true, content: "Yours, Always", fontFamily: PLAYFAIR, fontSize: 48, color: "#881337", align: "right" },
        { id: "ll-sub", type: "date", zIndex: 10, x: 260, y: 116, width: 460, height: 24, visible: true, content: "LETTER NO. 01 // {{date}}", fontFamily: MONO, fontSize: 12, color: "#9F1239", align: "right", letterSpacing: 2 },
        ...crispSlotBorders(
          [
            { id: "slot-1", index: 0, x: 110, y: 180, width: 580, height: 410, borderRadius: 10 },
            { id: "slot-2", index: 1, x: 110, y: 636, width: 580, height: 410, borderRadius: 10 },
          ],
          "#FFFFFF",
          8
        ),
        { id: "ll-wax", type: "sticker", assetId: VECTOR_STICKERS.waxSeal, zIndex: 15, x: 616, y: 556, width: 104, height: 104, rotation: 12, visible: true },
        { id: "ll-hibiscus", type: "sticker", assetId: VECTOR_STICKERS.hibiscus, zIndex: 14, x: 52, y: 970, width: 100, height: 100, rotation: -12, visible: true },
        { id: "ll-note", type: "text", zIndex: 12, x: 140, y: 1076, width: 520, height: 42, visible: true, content: "with all my heart, in every lifetime.", fontFamily: CAVEAT, fontSize: 34, color: "#881337", align: "center" },
      ],
      watermark: enforceMandatoryWatermark({ placement: "bottom-right", contrastMode: "dark" }),
    },
  },

  // 15. AFTERHOURS DISCO FLASH 4-CUT
  {
    id: "viral-party-disco-flash-4cut",
    slug: "viral-party-disco-flash-4cut",
    title_id: "Afterhours Disco — Flash Photobooth 4-Cut",
    title_en: "Afterhours Disco — Flash Photobooth 4-Cut",
    description_id:
      "Pesta malam dengan bola disko, gelas champagne, konfeti berkilau, & badge VIP GUEST menembus bingkai foto.",
    description_en:
      "Late-night party photobooth with disco ball, champagne flutes, confetti, and VIP GUEST badge overlapping the frames.",
    category: "photobox",
    theme: "dark",
    popularity_score: 96,
    is_featured: false,
    is_new: true,
    added_at: ADDED_AT,
    document: {
      schemaVersion: "1.0",
      templateId: "viral-party-disco-flash-4cut",
      version: 1,
      category: "photobox",
      theme: "dark",
      canvas: { width: 800, height: 1200, aspectRatio: "2:3", background: { type: "gradient", value: "linear-gradient(160deg, #1E0B2B 0%, #3B0764 45%, #09090B 100%)" } },
      slots: [
        { id: "slot-1", index: 0, x: 56, y: 170, width: 332, height: 390, borderRadius: 14, filter: "retro" },
        { id: "slot-2", index: 1, x: 412, y: 170, width: 332, height: 390, borderRadius: 14, filter: "retro" },
        { id: "slot-3", index: 2, x: 56, y: 586, width: 332, height: 390, borderRadius: 14, filter: "retro" },
        { id: "slot-4", index: 3, x: 412, y: 586, width: 332, height: 390, borderRadius: 14, filter: "retro" },
      ],
      layers: [
        { id: "dc-confetti", type: "sticker", assetId: CANVA_ART.partyConfetti, zIndex: 13, x: 24, y: 20, width: 752, height: 180, visible: true, opacity: 0.9 },
        { id: "dc-title", type: "text", zIndex: 8, x: 56, y: 52, width: 688, height: 64, visible: true, content: "AFTERHOURS CLUB", fontFamily: BEBAS, fontSize: 60, color: "#FDE047", align: "center", letterSpacing: 6, shadow: "0 0 20px rgba(253, 224, 71, 0.5)" },
        { id: "dc-sub", type: "text", zIndex: 8, x: 56, y: 118, width: 688, height: 24, visible: true, content: "FLASH ON  •  NO CURFEW  •  DISCO EDITION", fontFamily: MONO, fontSize: 12, color: "#F9A8D4", align: "center", letterSpacing: 2.5 },
        ...crispSlotBorders(
          [
            { id: "slot-1", index: 0, x: 56, y: 170, width: 332, height: 390, borderRadius: 14 },
            { id: "slot-2", index: 1, x: 412, y: 170, width: 332, height: 390, borderRadius: 14 },
            { id: "slot-3", index: 2, x: 56, y: 586, width: 332, height: 390, borderRadius: 14 },
            { id: "slot-4", index: 3, x: 412, y: 586, width: 332, height: 390, borderRadius: 14 },
          ],
          "#FDE047",
          2.5
        ),
        { id: "dc-ball", type: "sticker", assetId: CANVA_ART.discoBall, zIndex: 14, x: 348, y: 520, width: 104, height: 104, visible: true },
        { id: "dc-champ", type: "sticker", assetId: CANVA_ART.champagneFlutes, zIndex: 14, x: 644, y: 890, width: 110, height: 120, rotation: 8, visible: true },
        { id: "dc-badge", type: "sticker", assetId: "badge:VIP GUEST|#FDE047|#111827", zIndex: 15, x: 56, y: 944, width: 120, height: 56, rotation: -5, visible: true },
        { id: "dc-date", type: "date", zIndex: 10, x: 56, y: 1054, width: 460, height: 26, visible: true, content: "TONIGHT'S MEMORY // {{date}}", fontFamily: MONO, fontSize: 13, color: "#FDE047", align: "left", letterSpacing: 2 },
      ],
      watermark: enforceMandatoryWatermark({ placement: "bottom-right", contrastMode: "light" }),
    },
  },

  // 16. DENIM POCKET Y2K STREET IG FEED 4-CUT
  {
    id: "viral-denim-pocket-y2k-4cut",
    slug: "viral-denim-pocket-y2k-4cut",
    title_id: "Denim & Stickers — Y2K Street Feed 4-Cut",
    title_en: "Denim & Stickers — Y2K Street Feed 4-Cut",
    description_id:
      "Kolase IG Feed 4:5 bernuansa denim biru dengan kantong jeans, kacamata retro, kupu-kupu, & badge menembus foto.",
    description_en:
      "4:5 IG Feed denim collage with jeans pocket sticker, retro sunglasses, groovy butterfly, and badges overlapping the photos.",
    category: "ig_feed",
    theme: "aesthetic",
    popularity_score: 95,
    is_featured: false,
    is_new: true,
    added_at: ADDED_AT,
    document: {
      schemaVersion: "1.0",
      templateId: "viral-denim-pocket-y2k-4cut",
      version: 1,
      category: "ig_feed",
      theme: "aesthetic",
      canvas: { width: 1080, height: 1350, aspectRatio: "4:5", background: { type: "gradient", value: "linear-gradient(160deg, #1E3A8A 0%, #1E40AF 50%, #172554 100%)" } },
      slots: [
        { id: "slot-1", index: 0, x: 76, y: 160, width: 440, height: 470, borderRadius: 14, filter: "retro" },
        { id: "slot-2", index: 1, x: 564, y: 160, width: 440, height: 470, borderRadius: 14, filter: "retro" },
        { id: "slot-3", index: 2, x: 76, y: 664, width: 440, height: 470, borderRadius: 14, filter: "retro" },
        { id: "slot-4", index: 3, x: 564, y: 664, width: 440, height: 470, borderRadius: 14, filter: "retro" },
      ],
      layers: [
        { id: "dn-title", type: "text", zIndex: 8, x: 76, y: 54, width: 928, height: 64, visible: true, content: "DENIM & GOOD VIBES", fontFamily: BEBAS, fontSize: 64, color: "#FEF08A", align: "center", letterSpacing: 6 },
        ...crispSlotBorders(
          [
            { id: "slot-1", index: 0, x: 76, y: 160, width: 440, height: 470, borderRadius: 14 },
            { id: "slot-2", index: 1, x: 564, y: 160, width: 440, height: 470, borderRadius: 14 },
            { id: "slot-3", index: 2, x: 76, y: 664, width: 440, height: 470, borderRadius: 14 },
            { id: "slot-4", index: 3, x: 564, y: 664, width: 440, height: 470, borderRadius: 14 },
          ],
          "#93C5FD",
          3
        ),
        { id: "dn-pocket", type: "sticker", assetId: CANVA_REF_ART.denimPocket, zIndex: 14, x: 840, y: 1040, width: 170, height: 170, rotation: 8, visible: true },
        { id: "dn-glasses", type: "sticker", assetId: GROOVY_ART.sunglasses, zIndex: 14, x: 446, y: 590, width: 188, height: 96, rotation: -6, visible: true },
        { id: "dn-bolt", type: "sticker", assetId: DOODLE_ART.doodleLightning, zIndex: 14, x: 56, y: 140, width: 84, height: 84, visible: true },
        { id: "dn-badge", type: "sticker", assetId: "badge:SLAYYY|#38D1BF|#111827", zIndex: 15, x: 76, y: 1170, width: 130, height: 62, rotation: -4, visible: true },
        { id: "dn-date", type: "date", zIndex: 10, x: 260, y: 1188, width: 420, height: 28, visible: true, content: "STREET DIARY // {{date}}", fontFamily: MONO, fontSize: 16, color: "#BFDBFE", align: "left", letterSpacing: 2 },
      ],
      watermark: enforceMandatoryWatermark({ placement: "bottom-right", contrastMode: "light" }),
    },
  },

  // 17. CLASS OF '26 GRADUATION LAUREL 3-CUT
  {
    id: "viral-graduation-laurel-3cut",
    slug: "viral-graduation-laurel-3cut",
    title_id: "Class of '26 — Laurel & Gold 3-Cut",
    title_en: "Class of '26 — Laurel & Gold 3-Cut",
    description_id:
      "Kolase wisuda elegan bernuansa zamrud & emas dengan topi toga menembus bingkai, daun salam, & tipografi klasik.",
    description_en:
      "Elegant emerald & gold graduation collage with overlapping grad cap, laurel wreath, and classic serif typography.",
    category: "collage",
    theme: "editorial",
    popularity_score: 97,
    is_featured: false,
    is_new: true,
    added_at: ADDED_AT,
    document: {
      schemaVersion: "1.0",
      templateId: "viral-graduation-laurel-3cut",
      version: 1,
      category: "collage",
      theme: "editorial",
      canvas: { width: 800, height: 1200, aspectRatio: "2:3", background: { type: "gradient", value: "linear-gradient(180deg, #042F2E 0%, #064E3B 55%, #022C22 100%)" } },
      slots: [
        { id: "slot-1", index: 0, x: 64, y: 200, width: 672, height: 390, borderRadius: 10, filter: "natural" },
        { id: "slot-2", index: 1, x: 64, y: 616, width: 324, height: 360, borderRadius: 10, filter: "natural" },
        { id: "slot-3", index: 2, x: 412, y: 616, width: 324, height: 360, borderRadius: 10, filter: "natural" },
      ],
      layers: [
        { id: "gr-laurel", type: "sticker", assetId: CANVA_ART.laurelWreath, zIndex: 6, x: 56, y: 36, width: 120, height: 120, visible: true },
        { id: "gr-title", type: "text", zIndex: 8, x: 184, y: 48, width: 440, height: 60, visible: true, content: "CLASS OF 2026", fontFamily: PLAYFAIR, fontSize: 52, color: "#FEF08A", align: "center" },
        { id: "gr-sub", type: "text", zIndex: 8, x: 184, y: 112, width: 440, height: 24, visible: true, content: "WE MADE IT  •  GRADUATION ARCHIVE", fontFamily: MONO, fontSize: 13, color: "#A7F3D0", align: "center", letterSpacing: 2.5 },
        { id: "gr-cap", type: "sticker", assetId: CANVA_ART.gradCap, zIndex: 14, x: 626, y: 140, width: 130, height: 110, rotation: 12, visible: true },
        ...crispSlotBorders(
          [
            { id: "slot-1", index: 0, x: 64, y: 200, width: 672, height: 390, borderRadius: 10 },
            { id: "slot-2", index: 1, x: 64, y: 616, width: 324, height: 360, borderRadius: 10 },
            { id: "slot-3", index: 2, x: 412, y: 616, width: 324, height: 360, borderRadius: 10 },
          ],
          "#FDE047",
          2.5
        ),
        { id: "gr-sparkle", type: "sticker", assetId: CANVA_ART.goldSparkle, zIndex: 14, x: 364, y: 556, width: 72, height: 72, visible: true },
        { id: "gr-quote", type: "text", zIndex: 10, x: 64, y: 1012, width: 672, height: 34, visible: true, content: "Here's to the nights that turned into mornings.", fontFamily: PLAYFAIR, fontSize: 20, color: "#FEF9C3", align: "center" },
        { id: "gr-date", type: "date", zIndex: 10, x: 64, y: 1064, width: 420, height: 24, visible: true, content: "GRADUATION DAY // {{date}}", fontFamily: MONO, fontSize: 13, color: "#6EE7B7", align: "left", letterSpacing: 2 },
      ],
      watermark: enforceMandatoryWatermark({ placement: "bottom-right", contrastMode: "light" }),
    },
  },

  // 18. WANTED BOUNTY POSTER 2-CUT
  {
    id: "viral-wanted-bounty-2cut",
    slug: "viral-wanted-bounty-2cut",
    title_id: "Wanted Poster — Bounty Hunter 2-Cut",
    title_en: "Wanted Poster — Bounty Hunter 2-Cut",
    description_id:
      "Poster buronan klasik di atas perkamen tua lengkap dengan hadiah $1,000,000,000, stempel, dan badge MOST WANTED.",
    description_en:
      "Classic parchment WANTED bounty poster with $1,000,000,000 reward, vintage stamp, and overlapping MOST WANTED badge.",
    category: "photobox",
    theme: "vintage",
    popularity_score: 96,
    is_featured: false,
    is_new: true,
    added_at: ADDED_AT,
    document: {
      schemaVersion: "1.0",
      templateId: "viral-wanted-bounty-2cut",
      version: 1,
      category: "photobox",
      theme: "vintage",
      canvas: { width: 800, height: 1200, aspectRatio: "2:3", background: { type: "gradient", value: "linear-gradient(180deg, #EFE3C8 0%, #DFCCA6 60%, #CEB589 100%)" } },
      slots: [
        { id: "slot-1", index: 0, x: 96, y: 224, width: 608, height: 376, borderRadius: 4, filter: "vintage" },
        { id: "slot-2", index: 1, x: 96, y: 626, width: 608, height: 310, borderRadius: 4, filter: "bw" },
      ],
      layers: [
        { id: "wn-border-1", type: "shape", shapeKind: "rect", zIndex: 1, x: 32, y: 32, width: 736, height: 1136, visible: true, tintColor: "transparent", strokeColor: "#451A03", strokeWidth: 4 },
        { id: "wn-border-2", type: "shape", shapeKind: "rect", zIndex: 1, x: 44, y: 44, width: 712, height: 1112, visible: true, tintColor: "transparent", strokeColor: "#78350F", strokeWidth: 1.5 },
        { id: "wn-title", type: "text", zIndex: 7, x: 64, y: 56, width: 672, height: 92, visible: true, content: "WANTED", fontFamily: BEBAS, fontSize: 96, color: "#451A03", align: "center", letterSpacing: 14 },
        { id: "wn-sub", type: "text", zIndex: 7, x: 64, y: 162, width: 672, height: 28, visible: true, content: "DEAD OR ALIVE  •  EXTREMELY PHOTOGENIC", fontFamily: MONO, fontSize: 14, color: "#78350F", align: "center", letterSpacing: 3 },
        ...crispSlotBorders(
          [
            { id: "slot-1", index: 0, x: 96, y: 224, width: 608, height: 376, borderRadius: 4 },
            { id: "slot-2", index: 1, x: 96, y: 626, width: 608, height: 310, borderRadius: 4 },
          ],
          "#451A03",
          3
        ),
        { id: "wn-badge", type: "sticker", assetId: "badge:MOST WANTED|#7F1D1D|#FEF3C7", zIndex: 14, x: 540, y: 196, width: 130, height: 58, rotation: 8, visible: true },
        { id: "wn-stamp", type: "sticker", assetId: VECTOR_STICKERS.postalStamp, zIndex: 14, x: 64, y: 860, width: 110, height: 110, rotation: -12, visible: true, opacity: 0.85 },
        { id: "wn-reward", type: "text", zIndex: 10, x: 64, y: 960, width: 672, height: 54, visible: true, content: "$1,000,000,000 REWARD", fontFamily: PLAYFAIR, fontSize: 42, color: "#451A03", align: "center" },
        { id: "wn-note", type: "text", zIndex: 10, x: 64, y: 1020, width: 672, height: 24, visible: true, content: "LAST SEEN AT JEVALLENE PHOTO STUDIO", fontFamily: MONO, fontSize: 13, color: "#78350F", align: "center", letterSpacing: 2 },
        { id: "wn-barcode", type: "shape", shapeKind: "barcode", zIndex: 10, x: 96, y: 1068, width: 190, height: 42, visible: true, tintColor: "#451A03", opacity: 0.85 },
        { id: "wn-date", type: "date", zIndex: 10, x: 310, y: 1078, width: 280, height: 24, visible: true, content: "{{date}}", fontFamily: MONO, fontSize: 13, color: "#78350F", align: "left", letterSpacing: 2 },
      ],
      watermark: enforceMandatoryWatermark({ placement: "bottom-right", contrastMode: "dark" }),
    },
  },
];
