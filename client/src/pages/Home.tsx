/**
 * NovaGrant — Mobile-first landing page
 * Data source: src/data/*.json
 * Design: Clean Operator — Syne + DM Sans + JetBrains Mono
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, TrendingUp, Globe, Zap, BarChart2 } from "lucide-react";

import MARKET_MAP_RAW from "@/data/market-map.json";
import KEYWORDS_RAW from "@/data/keywords.json";
import OFFERS_RAW from "@/data/offers.json";
import SEASONS_RAW from "@/data/seasons.json";
import STATS_RAW from "@/data/stats.json";

// ─── Data ────────────────────────────────────────────────────────────────────

const MARKET_MAP = MARKET_MAP_RAW as typeof MARKET_MAP_RAW;
const KEYWORDS = KEYWORDS_RAW as Record<string, { q: string; geo: string; vol: string; cpc: string; ctr: string }[]>;
const OFFERS = OFFERS_RAW as Record<string, Record<string, string>>;
const SEASONS = SEASONS_RAW as typeof SEASONS_RAW;

const NICHE_COLORS: Record<string, string> = {
  "Animals & Pets": "oklch(0.40 0.17 145)",
  "Mental Health":  "oklch(0.45 0.18 240)",
  "Arts & Ent.":    "oklch(0.50 0.18 290)",
  "Volunteer":      "oklch(0.55 0.18 75)",
};
const NICHE_BG: Record<string, string> = {
  "Animals & Pets": "oklch(0.95 0.05 145)",
  "Mental Health":  "oklch(0.95 0.04 240)",
  "Arts & Ent.":    "oklch(0.95 0.04 290)",
  "Volunteer":      "oklch(0.97 0.06 75)",
};

const PRIORITY_LABEL: Record<number, string> = { 1: "🔴 P1", 2: "🟡 P2", 3: "🟢 P3" };

// ─── Helpers ─────────────────────────────────────────────────────────────────

function Stars({ n }: { n: number }) {
  return <span className="text-yellow-400 text-xs">{"⭐".repeat(n)}</span>;
}

function Tag({ children, color, bg }: { children: React.ReactNode; color: string; bg: string }) {
  return (
    <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ color, background: bg }}>
      {children}
    </span>
  );
}

function SectionHeader({ icon, title, sub }: { icon: React.ReactNode; title: string; sub?: string }) {
  return (
    <div className="mb-4">
      <div className="flex items-center gap-2 mb-0.5">
        <span className="text-base" style={{ color: "oklch(0.52 0.17 145)" }}>{icon}</span>
        <h2 className="text-xl font-bold" style={{ fontFamily: "Syne, sans-serif", color: "oklch(0.18 0.02 240)" }}>{title}</h2>
      </div>
      {sub && <p className="text-xs ml-6" style={{ color: "oklch(0.52 0.015 240)" }}>{sub}</p>}
    </div>
  );
}

// ─── Sections ────────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <div className="relative rounded-2xl overflow-hidden mb-5" style={{ minHeight: 200 }}>
      <img
        src="https://d2xsxph8kpxj0f.cloudfront.net/310519663144103674/PNC5FxUarahUD7tTA6DxN7/novagrant-hero-3gntppPUShCoXW2XjDdLsJ.webp"
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, oklch(0.22 0.06 240 / 0.92) 0%, oklch(0.18 0.05 240 / 0.75) 100%)" }} />
      <div className="relative z-10 p-5 pt-6">
        <div className="text-xs font-mono tracking-widest mb-2" style={{ color: "oklch(0.52 0.17 145)" }}>
          GOOGLE AD GRANTS · $10K/МЕС
        </div>
        <h1 className="text-2xl font-bold text-white leading-tight mb-2" style={{ fontFamily: "Syne, sans-serif" }}>
          Глобальная карта<br />возможностей
        </h1>
        <p className="text-sm" style={{ color: "oklch(0.78 0.02 240)" }}>
          10 рынков · 4 ниши · $45K/мес потенциал
        </p>
        <div className="flex gap-2 mt-4 flex-wrap">
          {["4 ниши", "5 гео", "20+ офферов", "Март 2026"].map(t => (
            <span key={t} className="text-xs px-2.5 py-1 rounded-full font-mono" style={{ background: "oklch(1 0 0 / 0.12)", color: "white" }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function MarketMapSection() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [geoFilter, setGeoFilter] = useState("Все");
  const geos = ["Все", "US", "UK", "DE", "FR", "NL"];
  const filtered = geoFilter === "Все" ? MARKET_MAP : MARKET_MAP.filter(r => r.geo === geoFilter);

  return (
    <section className="mb-6">
      <SectionHeader icon={<Globe size={16} />} title="Рынок (Market Map)" sub="Ниша × Гео × Потенциал дохода" />

      {/* Geo filter */}
      <div className="flex gap-1.5 mb-3 overflow-x-auto pb-1 scrollbar-hide">
        {geos.map(g => (
          <button
            key={g}
            onClick={() => setGeoFilter(g)}
            className="text-xs px-3 py-1.5 rounded-full font-mono shrink-0 transition-all"
            style={{
              background: geoFilter === g ? "oklch(0.22 0.06 240)" : "oklch(0.94 0.005 80)",
              color: geoFilter === g ? "white" : "oklch(0.35 0.02 240)",
            }}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        {filtered.map((row, i) => {
          const isOpen = expanded === i;
          const niches = KEYWORDS[row.niche] || [];
          const offersByGeo = OFFERS[row.niche] || {};
          return (
            <div key={i} className="bg-white rounded-xl border overflow-hidden" style={{ borderColor: "oklch(0.88 0.008 80)" }}>
              <button
                className="w-full flex items-center gap-3 p-3.5 text-left"
                onClick={() => setExpanded(isOpen ? null : i)}
              >
                {/* Left accent */}
                <div className="w-1 self-stretch rounded-full shrink-0" style={{ background: NICHE_COLORS[row.niche] || "oklch(0.52 0.17 145)" }} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-sm" style={{ fontFamily: "Syne, sans-serif" }}>{row.niche}</span>
                    <Tag color={NICHE_COLORS[row.niche]} bg={NICHE_BG[row.niche]}>{row.geo}</Tag>
                    <span className="text-xs font-mono" style={{ color: "oklch(0.52 0.015 240)" }}>{PRIORITY_LABEL[row.priority]}</span>
                  </div>
                  <div className="flex items-center gap-3 mt-1 flex-wrap">
                    <span className="font-mono font-bold text-sm" style={{ color: NICHE_COLORS[row.niche] }}>{row.revenue}</span>
                    <span className="text-xs" style={{ color: "oklch(0.52 0.015 240)" }}>CTR {row.ctr}</span>
                    <Stars n={row.stars} />
                  </div>
                </div>
                <ChevronDown
                  size={16}
                  className="shrink-0 transition-transform"
                  style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", color: "oklch(0.52 0.015 240)" }}
                />
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 pt-1 border-t" style={{ borderColor: "oklch(0.92 0.005 80)" }}>
                      {/* Stats row */}
                      <div className="grid grid-cols-3 gap-2 mb-3">
                        {[
                          { l: "Объём/мес", v: row.volume },
                          { l: "Avg CPC", v: row.cpc },
                          { l: "CTR est.", v: row.ctr },
                        ].map(s => (
                          <div key={s.l} className="rounded-lg p-2 text-center" style={{ background: "oklch(0.96 0.005 80)" }}>
                            <div className="text-xs mb-0.5" style={{ color: "oklch(0.52 0.015 240)" }}>{s.l}</div>
                            <div className="font-mono font-bold text-xs">{s.v}</div>
                          </div>
                        ))}
                      </div>

                      {/* Top offer */}
                      <div className="rounded-lg p-3 mb-3" style={{ background: NICHE_BG[row.niche] || "oklch(0.95 0.005 80)" }}>
                        <div className="text-xs mb-1" style={{ color: "oklch(0.52 0.015 240)" }}>Топ оффер (offer)</div>
                        <div className="font-semibold text-sm">{row.offer}</div>
                      </div>

                      {/* Offers by geo */}
                      <div className="mb-3">
                        <div className="text-xs font-medium mb-2" style={{ color: "oklch(0.52 0.015 240)" }}>Офферы по гео:</div>
                        <div className="flex flex-col gap-1">
                          {Object.entries(offersByGeo).map(([geo, offers]) => (
                            <div key={geo} className="flex gap-2 text-xs">
                              <span className="font-mono font-bold w-6 shrink-0" style={{ color: "oklch(0.22 0.06 240)" }}>{geo}</span>
                              <span style={{ color: "oklch(0.35 0.02 240)" }}>{offers}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Keywords for this niche */}
                      <div>
                        <div className="text-xs font-medium mb-2" style={{ color: "oklch(0.52 0.015 240)" }}>Long-tail keywords:</div>
                        <div className="flex flex-col gap-1">
                          {niches.map((kw, ki) => (
                            <div key={ki} className="flex items-center justify-between text-xs py-1 border-b last:border-0" style={{ borderColor: "oklch(0.92 0.005 80)" }}>
                              <span className="font-mono text-xs truncate mr-2" style={{ color: "oklch(0.22 0.06 240)" }}>"{kw.q}"</span>
                              <div className="flex gap-2 shrink-0">
                                <span style={{ color: "oklch(0.52 0.015 240)" }}>{kw.vol}</span>
                                <span className="font-mono" style={{ color: "oklch(0.40 0.17 145)" }}>{kw.ctr}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function OffersMatrixSection() {
  const [activeNiche, setActiveNiche] = useState("Animals & Pets");
  const niches = Object.keys(OFFERS);
  const geos = ["US", "UK", "DE", "FR", "NL"];

  return (
    <section className="mb-6">
      <SectionHeader icon={<Zap size={16} />} title="Матрица офферов (Offers Matrix)" sub="Выберите нишу — увидите офферы по всем гео" />

      <div className="flex gap-1.5 mb-3 overflow-x-auto pb-1">
        {niches.map(n => (
          <button
            key={n}
            onClick={() => setActiveNiche(n)}
            className="text-xs px-3 py-1.5 rounded-full font-medium shrink-0 transition-all"
            style={{
              background: activeNiche === n ? NICHE_COLORS[n] : NICHE_BG[n],
              color: activeNiche === n ? "white" : NICHE_COLORS[n],
            }}
          >
            {n}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border overflow-hidden" style={{ borderColor: "oklch(0.88 0.008 80)" }}>
        {geos.map((geo, i) => (
          <div key={geo} className="flex items-start gap-3 p-3 border-b last:border-0" style={{ borderColor: "oklch(0.92 0.005 80)" }}>
            <span className="font-mono font-bold text-sm w-8 shrink-0 pt-0.5" style={{ color: "oklch(0.22 0.06 240)" }}>{geo}</span>
            <span className="text-sm" style={{ color: "oklch(0.30 0.02 240)" }}>
              {OFFERS[activeNiche]?.[geo] || "—"}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function SeasonsSection() {
  return (
    <section className="mb-6">
      <SectionHeader icon={<TrendingUp size={16} />} title="Сезонность (Seasonality)" sub="Google Trends — когда запускать кампании" />
      <div className="flex flex-col gap-2">
        {SEASONS.map((s, i) => (
          <div key={i} className="bg-white rounded-xl border p-4" style={{ borderColor: "oklch(0.88 0.008 80)" }}>
            <div className="flex items-start justify-between gap-2 mb-2">
              <span className="font-bold text-sm" style={{ fontFamily: "Syne, sans-serif" }}>{s.niche}</span>
              <Tag color={NICHE_COLORS[s.niche]} bg={NICHE_BG[s.niche]}>
                {s.tip}
              </Tag>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg p-2" style={{ background: "oklch(0.95 0.05 145 / 0.4)" }}>
                <div className="mb-0.5" style={{ color: "oklch(0.40 0.17 145)" }}>▲ Пик (peak)</div>
                <div className="font-medium">{s.peak}</div>
              </div>
              <div className="rounded-lg p-2" style={{ background: "oklch(0.96 0.005 80)" }}>
                <div className="mb-0.5" style={{ color: "oklch(0.52 0.015 240)" }}>▼ Спад (low)</div>
                <div className="font-medium">{s.low}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function StatsSection() {
  const stats = STATS_RAW as { label: string; value: string; sub: string }[];
  return (
    <section className="mb-6">
      <SectionHeader icon={<BarChart2 size={16} />} title="Ключевые метрики (Key Metrics)" />
      <div className="grid grid-cols-2 gap-2">
        {stats.map((s, i) => (
          <div key={i} className="bg-white rounded-xl border p-4" style={{ borderColor: "oklch(0.88 0.008 80)", borderLeft: "3px solid oklch(0.52 0.17 145)" }}>
            <div className="text-xs mb-1" style={{ color: "oklch(0.52 0.015 240)" }}>{s.label}</div>
            <div className="font-mono font-bold text-2xl" style={{ color: "oklch(0.22 0.06 240)", fontFamily: "JetBrains Mono, monospace" }}>{s.value}</div>
            <div className="text-xs mt-0.5" style={{ color: "oklch(0.52 0.015 240)" }}>{s.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Bottom Nav ───────────────────────────────────────────────────────────────

const NAV = [
  { id: "map",     label: "Рынок",    icon: <Globe size={18} /> },
  { id: "offers",  label: "Офферы",   icon: <Zap size={18} /> },
  { id: "seasons", label: "Сезоны",   icon: <TrendingUp size={18} /> },
  { id: "stats",   label: "Метрики",  icon: <BarChart2 size={18} /> },
];

// ─── Main ─────────────────────────────────────────────────────────────────────

export default function Home() {
  const [tab, setTab] = useState("map");

  const content: Record<string, React.ReactNode> = {
    map:     <MarketMapSection />,
    offers:  <OffersMatrixSection />,
    seasons: <SeasonsSection />,
    stats:   <StatsSection />,
  };

  return (
    <div className="min-h-screen pb-20" style={{ background: "oklch(0.97 0.005 80)" }}>
      {/* Top bar */}
      <div className="sticky top-0 z-20 px-4 py-3 flex items-center justify-between" style={{ background: "oklch(0.22 0.06 240)" }}>
        <div>
          <div className="text-xs font-mono tracking-widest" style={{ color: "oklch(0.52 0.17 145)" }}>NOVAGRANT</div>
          <div className="text-sm font-bold text-white" style={{ fontFamily: "Syne, sans-serif" }}>Ad Grants Map</div>
        </div>
        <span className="text-xs font-mono px-2 py-1 rounded" style={{ background: "oklch(0.28 0.06 240)", color: "oklch(0.78 0.02 240)" }}>
          март 2026
        </span>
      </div>

      {/* Content */}
      <div className="px-4 pt-4">
        <HeroSection />
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {content[tab]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-20 flex" style={{ background: "oklch(0.22 0.06 240)", borderTop: "1px solid oklch(0.30 0.05 240)" }}>
        {NAV.map(n => (
          <button
            key={n.id}
            onClick={() => setTab(n.id)}
            className="flex-1 flex flex-col items-center gap-0.5 py-3 transition-all"
            style={{
              color: tab === n.id ? "oklch(0.52 0.17 145)" : "oklch(0.55 0.03 240)",
              borderTop: tab === n.id ? "2px solid oklch(0.52 0.17 145)" : "2px solid transparent",
            }}
          >
            {n.icon}
            <span className="text-xs font-medium" style={{ fontFamily: "DM Sans, sans-serif" }}>{n.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
