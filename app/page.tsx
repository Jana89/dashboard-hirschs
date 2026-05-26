"use client";

import { useState } from "react";
import {
  HEADLINE,
  DAILY_SERIES,
  CHANNEL_MIX,
  ALERTS,
  FUNNEL,
  JOURNEYS,
  BRANCHES,
  WA_FUNNEL,
  WA_SLA,
  WA_BRANCHES,
  WA_TOPICS,
  PLAYS,
  PLAY_TIMELINE,
  PERIOD,
  COMPARE,
  ZAR,
  ZAR_FULL,
  NUM,
  PCT,
  DELTA,
} from "./data";
import {
  Kpi,
  DeltaBadge,
  Sparkline,
  Panel,
  HBar,
  StackedBar,
  LineChart,
  ColBars,
  Tag,
  ChDot,
} from "./charts";

type Tab = "overview" | "journey" | "branches" | "whatsapp" | "intelligence";

export default function Page() {
  const [tab, setTab] = useState<Tab>("overview");

  return (
    <main className="min-h-screen bg-hirsch-bg text-hirsch-ink">
      <TopBar />
      <TabBar tab={tab} setTab={setTab} />
      <div className="max-w-[1480px] mx-auto px-5 lg:px-7 py-6">
        {tab === "overview" && <Overview />}
        {tab === "journey" && <JourneyView />}
        {tab === "branches" && <BranchesView />}
        {tab === "whatsapp" && <WhatsAppView />}
        {tab === "intelligence" && <IntelligenceView />}
      </div>
      <Footer />
    </main>
  );
}

/* ============================================================
   TOP BAR (brand + global filters)
============================================================ */

function TopBar() {
  return (
    <header className="bg-white border-b border-hirsch-line">
      <div className="max-w-[1480px] mx-auto px-5 lg:px-7 py-3 flex items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5">
            <div className="flex flex-col items-center">
              <div className="flex gap-[1px] text-hirsch-red text-[8px] leading-none">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <div className="font-display font-bold text-hirsch-navy text-base leading-none mt-0.5 tracking-tight">
                HIRSCH'S
              </div>
            </div>
            <div className="h-7 w-px bg-hirsch-line" />
            <div className="text-[11px] text-hirsch-muted leading-tight">
              Connected Commerce<br />Analytics
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <FilterPill label="Date" value="Last 30 days" />
          <FilterPill label="Compare" value="Prior 30 days" />
          <FilterPill label="Region" value="All regions" />
          <FilterPill label="Branch" value="All branches" />
          <div className="h-6 w-px bg-hirsch-line mx-1" />
          <div className="text-[10px] uppercase tracking-[0.12em] text-hirsch-muted bg-hirsch-bg border border-hirsch-line px-2.5 py-1.5 rounded">
            Illustrative · Prototype
          </div>
          <div className="hidden md:flex items-center gap-1.5 text-[11px] text-hirsch-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 pulse-dot" />
            Live
          </div>
        </div>
      </div>
    </header>
  );
}

function FilterPill({ label, value }: { label: string; value: string }) {
  return (
    <button className="flex items-center gap-2 text-[11px] border border-hirsch-line hover:border-hirsch-navy/40 bg-white px-2.5 py-1.5 rounded transition-colors">
      <span className="text-hirsch-muted">{label}</span>
      <span className="text-hirsch-ink font-medium">{value}</span>
      <svg width="8" height="8" viewBox="0 0 8 8" className="text-hirsch-muted-2">
        <path d="M1 2.5L4 5.5L7 2.5" stroke="currentColor" strokeWidth="1" fill="none" />
      </svg>
    </button>
  );
}

/* ============================================================
   TAB BAR
============================================================ */

function TabBar({ tab, setTab }: { tab: Tab; setTab: (t: Tab) => void }) {
  const tabs: { id: Tab; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "journey", label: "Customer journey" },
    { id: "branches", label: "Branches" },
    { id: "whatsapp", label: "WhatsApp" },
    { id: "intelligence", label: "Intelligence plays" },
  ];

  return (
    <div className="bg-white border-b border-hirsch-line">
      <div className="max-w-[1480px] mx-auto px-5 lg:px-7 flex gap-0 overflow-x-auto">
        {tabs.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`relative px-4 py-3 text-[13px] font-medium whitespace-nowrap transition-colors ${
                active ? "text-hirsch-navy" : "text-hirsch-muted hover:text-hirsch-ink"
              }`}
            >
              {t.label}
              {active && <div className="absolute bottom-0 left-3 right-3 h-[2px] bg-hirsch-navy" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================
   TAB 1 — OVERVIEW
============================================================ */

function Overview() {
  const h = HEADLINE;
  return (
    <div className="space-y-5 animate-in">
      {/* KPI strip */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
        <Kpi label="Total revenue" value={ZAR(h.totalRevenue.value)} delta={h.totalRevenue.delta} spark={h.totalRevenue.spark} />
        <Kpi label="Measured online" value={ZAR(h.measuredOnline.value)} delta={h.measuredOnline.delta} spark={h.measuredOnline.spark} />
        <Kpi label="Digitally influenced" value={ZAR(h.influencedRevenue.value)} delta={h.influencedRevenue.delta} spark={h.influencedRevenue.spark} />
        <Kpi label="Store revenue" value={ZAR(h.storeRevenue.value)} delta={h.storeRevenue.delta} spark={h.storeRevenue.spark} />
        <Kpi label="Conversion rate" value={h.conversionRate.value.toFixed(2)} unit="%" delta={h.conversionRate.delta} spark={h.conversionRate.spark} />
        <Kpi label="Avg order value" value={ZAR(h.aov.value)} delta={h.aov.delta} spark={h.aov.spark} />
      </div>

      {/* The headline panel — measured vs influenced */}
      <div className="grid grid-cols-12 gap-3">
        <Panel className="col-span-12 lg:col-span-8" title="Measured vs. influenced revenue" subtitle={`${PERIOD} · ${COMPARE}`}
          right={
            <div className="flex items-center gap-3 text-[11px]">
              <div className="flex items-center gap-1.5"><span className="w-3 h-[2px] bg-hirsch-navy rounded" /> Measured online</div>
              <div className="flex items-center gap-1.5"><span className="w-3 h-[2px] bg-hirsch-red rounded" /> Digitally influenced</div>
            </div>
          }
        >
          <LineChart
            data={DAILY_SERIES.map((d) => ({ x: d.day, Measured: d.measured, Influenced: d.influenced }))}
            height={220}
          />
          <div className="mt-3 grid grid-cols-3 gap-3 text-[11px]">
            <MiniMetric label="Influence multiplier" value={`${(h.influencedRevenue.value / h.measuredOnline.value).toFixed(1)}×`} hint="influenced ÷ measured" />
            <MiniMetric label="Online-assisted store sales" value={ZAR(h.influencedRevenue.value - h.measuredOnline.value)} hint="not visible in current reporting" />
            <MiniMetric label="Share of total revenue" value={PCT((h.influencedRevenue.value / h.totalRevenue.value) * 100)} hint="digitally influenced" />
          </div>
        </Panel>

        <Panel className="col-span-12 lg:col-span-4" title="Channel mix" subtitle="Revenue contribution by close channel">
          <div className="space-y-3">
            {CHANNEL_MIX.map((c) => (
              <div key={c.channel}>
                <div className="flex items-baseline justify-between mb-1">
                  <span className="text-[12px] text-hirsch-ink">{c.channel}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] tabular text-hirsch-ink font-medium">{ZAR(c.revenue)}</span>
                    <DeltaBadge value={c.delta} />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <HBar value={c.revenue} max={CHANNEL_MIX[0].revenue} color={`bg-${c.color}`} />
                  <span className="text-[10px] font-mono text-hirsch-muted-2 w-9 text-right">{c.share.toFixed(1)}%</span>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* Funnel + Alerts */}
      <div className="grid grid-cols-12 gap-3">
        <Panel className="col-span-12 lg:col-span-8" title="Connected-commerce funnel" subtitle="Where research becomes revenue — across every channel">
          <div className="space-y-0">
            {FUNNEL.map((f, i) => {
              const isClosed = f.label.startsWith("Closed");
              return (
                <div key={f.label} className={`grid grid-cols-12 gap-3 items-center py-2.5 ${i !== FUNNEL.length - 1 ? "border-b border-hirsch-line-soft" : ""} ${isClosed ? "bg-hirsch-bg/40 -mx-2 px-2 rounded" : ""}`}>
                  <div className="col-span-1 font-mono text-[9px] text-hirsch-muted-2">{String(i + 1).padStart(2, "0")}</div>
                  <div className="col-span-4 text-[12px] text-hirsch-ink">{f.label}</div>
                  <div className="col-span-4">
                    <HBar value={f.pct} max={100} color="bg-hirsch-navy" />
                  </div>
                  <div className="col-span-1 text-[11px] font-mono text-hirsch-muted text-right">{f.pct < 1 ? f.pct.toFixed(2) : f.pct.toFixed(1)}%</div>
                  <div className="col-span-1 text-[12px] tabular font-medium text-right">{NUM(f.value)}</div>
                  <div className="col-span-1 text-right"><DeltaBadge value={f.delta} /></div>
                </div>
              );
            })}
          </div>
        </Panel>

        <Panel className="col-span-12 lg:col-span-4" title="Operational alerts" subtitle="Last 24 hours" right={<Tag variant="alert">{ALERTS.filter((a) => a.type === "critical").length} critical</Tag>}>
          <div className="space-y-3">
            {ALERTS.map((a, i) => (
              <div key={i} className="flex gap-3 pb-3 border-b border-hirsch-line-soft last:border-0 last:pb-0">
                <div className={`w-1 self-stretch rounded-full ${
                  a.type === "critical" ? "bg-hirsch-red" :
                  a.type === "warn" ? "bg-amber-500" : "bg-emerald-500"
                }`} />
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] font-medium text-hirsch-ink leading-snug">{a.title}</div>
                  <div className="text-[11px] text-hirsch-muted mt-0.5">{a.note}</div>
                  <div className="text-[10px] font-mono text-hirsch-muted-2 mt-1">{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

function MiniMetric({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="border border-hirsch-line-soft rounded p-2.5">
      <div className="text-[10px] uppercase tracking-[0.12em] text-hirsch-muted">{label}</div>
      <div className="font-display font-semibold text-base text-hirsch-ink tabular mt-0.5">{value}</div>
      {hint && <div className="text-[10px] text-hirsch-muted-2 mt-0.5">{hint}</div>}
    </div>
  );
}

/* ============================================================
   TAB 2 — CUSTOMER JOURNEY
============================================================ */

function JourneyView() {
  const [selectedId, setSelectedId] = useState(JOURNEYS[0].id);
  const j = JOURNEYS.find((x) => x.id === selectedId)!;

  const stats = {
    avgTouches: (JOURNEYS.reduce((s, j) => s + j.touches, 0) / JOURNEYS.length).toFixed(1),
    avgDays: (JOURNEYS.reduce((s, j) => s + j.days, 0) / JOURNEYS.length).toFixed(1),
    crossChannel: JOURNEYS.filter((j) => j.touches > 2).length,
    misattributed: JOURNEYS.filter((j) => j.influenced.split("→").length > 2).length,
  };

  return (
    <div className="space-y-5 animate-in">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Kpi label="Avg touchpoints per sale" value={stats.avgTouches} delta={12.4} />
        <Kpi label="Avg journey length" value={stats.avgDays} unit="days" delta={-8.2} />
        <Kpi label="Cross-channel journeys" value={`${stats.crossChannel}/${JOURNEYS.length}`} delta={18.1} />
        <Kpi label="Misattributed today" value={`${stats.misattributed}/${JOURNEYS.length}`} delta={6.2} />
      </div>

      <div className="grid grid-cols-12 gap-3">
        <Panel className="col-span-12 lg:col-span-5" title="Recent multi-touch sales" subtitle="Sample journeys · click to inspect">
          <div className="space-y-1.5">
            {JOURNEYS.map((jr) => {
              const active = jr.id === selectedId;
              return (
                <button
                  key={jr.id}
                  onClick={() => setSelectedId(jr.id)}
                  className={`w-full text-left p-3 border rounded transition-all ${
                    active ? "border-hirsch-navy bg-hirsch-navy-fade" : "border-hirsch-line hover:border-hirsch-navy/30 bg-white"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="flex items-baseline gap-2 min-w-0">
                      <span className="font-mono text-[10px] text-hirsch-muted-2">{jr.id}</span>
                      <span className="font-display font-medium text-[14px] text-hirsch-ink truncate">{jr.customer}</span>
                    </div>
                    <span className="text-[13px] tabular font-medium text-hirsch-ink">{ZAR_FULL(jr.value)}</span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-3">
                    <span className="text-[11px] text-hirsch-muted">{jr.location} · {jr.touches} touches · {jr.days}d</span>
                    <span className="text-[10px] font-mono text-hirsch-navy-soft truncate max-w-[60%] text-right">{jr.influenced}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </Panel>

        <Panel className="col-span-12 lg:col-span-7" title={`${j.customer} · ${j.id}`} subtitle={`${j.location} · sale value ${ZAR_FULL(j.value)}`}
          right={
            <div className="flex items-center gap-2">
              <Tag variant={j.touches > 3 ? "live" : "default"}>{j.touches} touchpoints</Tag>
              <Tag>{j.days} days</Tag>
            </div>
          }
        >
          <div className="grid grid-cols-2 gap-3 mb-4 pb-4 border-b border-hirsch-line-soft">
            <div>
              <div className="text-[10px] uppercase tracking-[0.12em] text-hirsch-muted">Today, credited to</div>
              <div className="font-display font-medium text-base text-hirsch-ink/50 line-through decoration-1 mt-1">{j.measured}</div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.12em] text-hirsch-red">Actually influenced by</div>
              <div className="font-display font-medium text-base text-hirsch-navy mt-1">{j.influenced}</div>
            </div>
          </div>
          <div className="relative pl-6">
            <div className="absolute left-[5px] top-2 bottom-2 w-px bg-hirsch-line" />
            {j.steps.map((step, i) => (
              <div key={i} className="relative pb-4 last:pb-0">
                <div className={`absolute -left-[19px] top-1 w-2.5 h-2.5 rounded-full border-2 ${
                  i === j.steps.length - 1 ? "bg-hirsch-red border-hirsch-red" : "bg-white border-hirsch-navy"
                }`} />
                <div className="flex items-baseline gap-2.5 mb-0.5">
                  <ChDot ch={step.ch} />
                  <span className="text-[10px] font-mono text-hirsch-muted-2">{step.time}</span>
                </div>
                <div className="text-[13px] text-hirsch-ink">{step.action}</div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

/* ============================================================
   TAB 3 — BRANCHES
============================================================ */

function BranchesView() {
  const sorted = [...BRANCHES].sort((a, b) => b.storeRev - a.storeRev);
  const maxRev = Math.max(...sorted.map((b) => b.storeRev));
  const totalStore = sorted.reduce((s, b) => s + b.storeRev, 0);
  const totalDigital = sorted.reduce((s, b) => s + b.digitalInfluenced, 0);
  const totalWA = sorted.reduce((s, b) => s + b.whatsapp, 0);

  return (
    <div className="space-y-5 animate-in">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Kpi label="Network store revenue" value={ZAR(totalStore)} delta={3.8} />
        <Kpi label="Digital influence (network)" value={ZAR(totalDigital)} delta={11.2} />
        <Kpi label="WhatsApp closed (network)" value={ZAR(totalWA)} delta={14.2} />
        <Kpi label="Avg digital share of store rev" value={PCT((totalDigital / totalStore) * 100, 0)} delta={4.1} />
      </div>

      <Panel title="Branch performance" subtitle={`${sorted.length} branches · sorted by store revenue`}
        right={
          <div className="flex items-center gap-1">
            <FilterPill label="" value="All regions" />
            <FilterPill label="Sort" value="By revenue" />
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="text-[10px] uppercase tracking-[0.1em] text-hirsch-muted border-b border-hirsch-line">
                <th className="text-left font-medium py-2">Branch</th>
                <th className="text-left font-medium py-2 w-12">Reg</th>
                <th className="text-right font-medium py-2">Store rev</th>
                <th className="text-right font-medium py-2 w-16">vs prior</th>
                <th className="text-right font-medium py-2">Digital influence</th>
                <th className="text-left font-medium py-2 pl-3 w-[180px]">Mix</th>
                <th className="text-right font-medium py-2">WhatsApp</th>
                <th className="text-right font-medium py-2">vs target</th>
                <th className="text-left font-medium py-2 pl-3">Top source</th>
                <th className="text-center font-medium py-2 w-12">Alerts</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((b) => {
                const vsTarget = ((b.storeRev / b.target) - 1) * 100;
                return (
                  <tr key={b.name} className="border-b border-hirsch-line-soft last:border-0 hover:bg-hirsch-bg/50">
                    <td className="py-2.5 font-display font-medium text-hirsch-navy">{b.name}</td>
                    <td className="py-2.5"><span className="text-[10px] font-mono text-hirsch-muted bg-hirsch-line-soft px-1.5 py-0.5 rounded">{b.region}</span></td>
                    <td className="py-2.5 text-right tabular text-hirsch-ink font-medium">{ZAR(b.storeRev)}</td>
                    <td className="py-2.5 text-right"><DeltaBadge value={b.delta} /></td>
                    <td className="py-2.5 text-right tabular text-hirsch-ink">{ZAR(b.digitalInfluenced)}</td>
                    <td className="py-2.5 pl-3">
                      <StackedBar segments={[
                        { value: b.storeRev - b.digitalInfluenced, color: "bg-hirsch-navy", label: "Walk-in" },
                        { value: b.digitalInfluenced - b.whatsapp, color: "bg-chart-c", label: "Digital influenced" },
                        { value: b.whatsapp, color: "bg-emerald-600", label: "WhatsApp" },
                      ]} />
                      <div className="text-[10px] text-hirsch-muted-2 mt-1">{PCT((b.digitalInfluenced / b.storeRev) * 100, 0)} digital</div>
                    </td>
                    <td className="py-2.5 text-right tabular text-emerald-700">{ZAR(b.whatsapp)}</td>
                    <td className="py-2.5 text-right">
                      <span className={`text-[11px] tabular ${vsTarget >= 0 ? "text-emerald-700" : "text-hirsch-red"}`}>
                        {vsTarget > 0 ? "+" : ""}{vsTarget.toFixed(1)}%
                      </span>
                    </td>
                    <td className="py-2.5 pl-3 text-[11px] text-hirsch-muted">{b.topSource}</td>
                    <td className="py-2.5 text-center">
                      {b.alerts > 0 ? <Tag variant="alert">{b.alerts}</Tag> : <span className="text-hirsch-muted-2 text-[11px]">—</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>

      <div className="grid grid-cols-12 gap-3">
        <Panel className="col-span-12 lg:col-span-6" title="Digital influence — top 8 branches" subtitle="As share of branch store revenue">
          <div className="space-y-3">
            {sorted.slice(0, 8).map((b) => {
              const pct = (b.digitalInfluenced / b.storeRev) * 100;
              return (
                <div key={b.name}>
                  <div className="flex items-baseline justify-between mb-1">
                    <span className="text-[12px] text-hirsch-ink font-medium">{b.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] tabular text-hirsch-muted">{ZAR(b.digitalInfluenced)} of {ZAR(b.storeRev)}</span>
                      <span className="text-[11px] tabular text-hirsch-navy font-medium w-9 text-right">{pct.toFixed(0)}%</span>
                    </div>
                  </div>
                  <HBar value={pct} max={100} color="bg-hirsch-navy" />
                </div>
              );
            })}
          </div>
        </Panel>

        <Panel className="col-span-12 lg:col-span-6" title="vs. monthly target" subtitle="Branch progress against plan">
          <div className="space-y-3">
            {sorted.map((b) => {
              const pct = (b.storeRev / b.target) * 100;
              const ahead = pct >= 100;
              return (
                <div key={b.name}>
                  <div className="flex items-baseline justify-between mb-1">
                    <span className="text-[12px] text-hirsch-ink font-medium">{b.name}</span>
                    <span className={`text-[11px] tabular font-medium ${ahead ? "text-emerald-700" : "text-hirsch-muted"}`}>
                      {pct.toFixed(0)}% of plan
                    </span>
                  </div>
                  <div className="relative h-1.5 bg-hirsch-line-soft rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${ahead ? "bg-emerald-500" : "bg-hirsch-navy-soft"}`} style={{ width: `${Math.min(pct, 100)}%` }} />
                    <div className="absolute top-0 bottom-0 w-px bg-hirsch-red" style={{ left: "100%" }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>
    </div>
  );
}

/* ============================================================
   TAB 4 — WHATSAPP
============================================================ */

function WhatsAppView() {
  const totalConv = WA_BRANCHES.reduce((s, b) => s + b.conversations, 0);
  const totalClosed = WA_BRANCHES.reduce((s, b) => s + b.closed, 0);
  const totalRev = WA_BRANCHES.reduce((s, b) => s + b.revenue, 0);

  return (
    <div className="space-y-5 animate-in">
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <Kpi label="Conversations" value={NUM(totalConv)} delta={12.4} />
        <Kpi label="Closed sales" value={NUM(totalClosed)} delta={14.2} />
        <Kpi label="Closed revenue" value={ZAR(totalRev)} delta={16.8} />
        <Kpi label="Conv → sale rate" value={PCT((totalClosed / totalConv) * 100, 1)} delta={1.8} />
        <Kpi label="Avg AOV (WhatsApp)" value={ZAR(Math.round(totalRev / totalClosed))} delta={3.2} />
      </div>

      {/* Funnel + SLA */}
      <div className="grid grid-cols-12 gap-3">
        <Panel className="col-span-12 lg:col-span-7" title="Conversion funnel" subtitle={`${PERIOD} · ${COMPARE}`}>
          <div className="space-y-3">
            {WA_FUNNEL.map((f, i) => {
              const pct = (f.value / WA_FUNNEL[0].value) * 100;
              const nextPct = i < WA_FUNNEL.length - 1 ? (WA_FUNNEL[i + 1].value / f.value) * 100 : null;
              return (
                <div key={f.stage}>
                  <div className="flex items-baseline justify-between mb-1.5">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-[10px] text-hirsch-muted-2">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-[12px] font-medium text-hirsch-ink">{f.stage}</span>
                    </div>
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-[11px] tabular text-hirsch-muted">{pct.toFixed(1)}%</span>
                      <span className="font-display text-base tabular text-hirsch-navy font-medium">{NUM(f.value)}</span>
                      <DeltaBadge value={f.delta} />
                    </div>
                  </div>
                  <HBar value={f.value} max={WA_FUNNEL[0].value} color="bg-emerald-600" height="h-2" />
                  {nextPct !== null && (
                    <div className="text-[10px] text-hirsch-muted-2 mt-1 pl-5">→ {nextPct.toFixed(1)}% advance to next stage</div>
                  )}
                </div>
              );
            })}
          </div>
        </Panel>

        <Panel className="col-span-12 lg:col-span-5" title="SLA & quality" subtitle="Operational health">
          <div className="grid grid-cols-2 gap-3">
            <SlaCard label="Avg first response" value={WA_SLA.avgFirstResponse.value} target={WA_SLA.avgFirstResponse.target} unit={WA_SLA.avgFirstResponse.unit} lowerIsBetter />
            <SlaCard label="Avg resolution" value={WA_SLA.avgResolution.value} target={WA_SLA.avgResolution.target} unit={WA_SLA.avgResolution.unit} lowerIsBetter />
            <SlaCard label="Outside hours" value={WA_SLA.outsideHours.value} target={WA_SLA.outsideHours.target} unit={WA_SLA.outsideHours.unit} lowerIsBetter />
            <SlaCard label="Customer satisfaction" value={WA_SLA.satisfaction.value} target={WA_SLA.satisfaction.target} unit={WA_SLA.satisfaction.unit} />
          </div>
          <div className="mt-4 pt-4 border-t border-hirsch-line-soft">
            <div className="text-[10px] uppercase tracking-[0.12em] text-hirsch-muted mb-2">Top conversation topics</div>
            <div className="space-y-1.5">
              {WA_TOPICS.map((t) => (
                <div key={t.topic}>
                  <div className="flex items-baseline justify-between text-[11px] mb-0.5">
                    <span className="text-hirsch-ink">{t.topic}</span>
                    <span className="font-mono text-hirsch-muted tabular">{t.pct.toFixed(1)}%</span>
                  </div>
                  <HBar value={t.pct} max={30} color="bg-hirsch-navy-soft" height="h-1" />
                </div>
              ))}
            </div>
          </div>
        </Panel>
      </div>

      {/* Branches */}
      <Panel title="WhatsApp by branch" subtitle="Conversation volume, response time, and closed revenue">
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="text-[10px] uppercase tracking-[0.1em] text-hirsch-muted border-b border-hirsch-line">
                <th className="text-left font-medium py-2">Branch</th>
                <th className="text-right font-medium py-2">Conversations</th>
                <th className="text-right font-medium py-2">Qualified</th>
                <th className="text-right font-medium py-2">Closed</th>
                <th className="text-right font-medium py-2">Close rate</th>
                <th className="text-right font-medium py-2">Revenue</th>
                <th className="text-right font-medium py-2">Avg response</th>
                <th className="text-center font-medium py-2 w-32">SLA</th>
              </tr>
            </thead>
            <tbody>
              {WA_BRANCHES.map((b) => {
                const closeRate = (b.closed / b.conversations) * 100;
                const slaOk = b.avgResponse <= 20;
                return (
                  <tr key={b.branch} className="border-b border-hirsch-line-soft last:border-0 hover:bg-hirsch-bg/50">
                    <td className="py-2.5 font-display font-medium text-hirsch-navy">{b.branch}</td>
                    <td className="py-2.5 text-right tabular">{NUM(b.conversations)}</td>
                    <td className="py-2.5 text-right tabular text-hirsch-muted">{NUM(b.qualified)}</td>
                    <td className="py-2.5 text-right tabular text-hirsch-ink font-medium">{NUM(b.closed)}</td>
                    <td className="py-2.5 text-right tabular text-hirsch-muted">{closeRate.toFixed(1)}%</td>
                    <td className="py-2.5 text-right tabular text-emerald-700 font-medium">{ZAR(b.revenue)}</td>
                    <td className="py-2.5 text-right tabular">
                      <span className={slaOk ? "text-hirsch-ink" : "text-hirsch-red font-medium"}>{b.avgResponse} min</span>
                    </td>
                    <td className="py-2.5 text-center">
                      {slaOk ? <Tag variant="ok">On track</Tag> : <Tag variant="alert">Breached</Tag>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}

function SlaCard({ label, value, target, unit, lowerIsBetter }: { label: string; value: number; target: number; unit: string; lowerIsBetter?: boolean }) {
  const ok = lowerIsBetter ? value <= target : value >= target;
  return (
    <div className="border border-hirsch-line-soft rounded p-3">
      <div className="text-[10px] uppercase tracking-[0.1em] text-hirsch-muted">{label}</div>
      <div className="flex items-baseline justify-between mt-1">
        <span className={`font-display font-semibold text-lg tabular ${ok ? "text-hirsch-ink" : "text-hirsch-red"}`}>
          {value}<span className="text-[11px] text-hirsch-muted ml-0.5">{unit}</span>
        </span>
        <Tag variant={ok ? "ok" : "alert"}>{ok ? "OK" : "Breach"}</Tag>
      </div>
      <div className="text-[10px] text-hirsch-muted-2 mt-1">Target: {lowerIsBetter ? "≤" : "≥"} {target}{unit}</div>
    </div>
  );
}

/* ============================================================
   TAB 5 — INTELLIGENCE PLAYS
============================================================ */

function IntelligenceView() {
  const totalAudience = PLAYS.reduce((s, p) => s + p.audience, 0);
  const totalContacted = PLAYS.reduce((s, p) => s + p.contacted, 0);
  const totalConverted = PLAYS.reduce((s, p) => s + p.converted, 0);
  const totalRevenue = PLAYS.reduce((s, p) => s + p.revenue, 0);
  const totalOpp = PLAYS.reduce((s, p) => s + p.opportunity, 0);

  return (
    <div className="space-y-5 animate-in">
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <Kpi label="Addressable audience" value={NUM(totalAudience)} />
        <Kpi label="Contacted (30d)" value={NUM(totalContacted)} delta={28.4} />
        <Kpi label="Converted" value={NUM(totalConverted)} delta={31.8} />
        <Kpi label="Revenue captured" value={ZAR(totalRevenue)} delta={42.1} />
        <Kpi label="Opportunity unlocked" value={`${PCT((totalRevenue / totalOpp) * 100)}`} />
      </div>

      <div className="grid grid-cols-12 gap-3">
        <Panel className="col-span-12 lg:col-span-8" title="Cumulative reach & conversion" subtitle="Across all live plays · 30-day window">
          <LineChart
            data={PLAY_TIMELINE.map((d) => ({ x: d.day, Contacted: d.contacted, Converted: d.converted }))}
            labels={["Contacted", "Converted"]}
            height={200}
          />
        </Panel>
        <Panel className="col-span-12 lg:col-span-4" title="Pilot health" subtitle="Plays by status">
          <div className="space-y-3">
            {["Live", "Live pilot", "Scheduled"].map((status) => {
              const count = PLAYS.filter((p) => p.status === status).length;
              const pct = (count / PLAYS.length) * 100;
              return (
                <div key={status}>
                  <div className="flex items-baseline justify-between mb-1">
                    <span className="text-[12px] text-hirsch-ink">{status}</span>
                    <span className="text-[12px] tabular text-hirsch-muted">{count} of {PLAYS.length}</span>
                  </div>
                  <HBar value={pct} max={100} color={status === "Live" ? "bg-emerald-600" : status === "Live pilot" ? "bg-amber-500" : "bg-hirsch-muted-2"} />
                </div>
              );
            })}
          </div>
          <div className="mt-4 pt-4 border-t border-hirsch-line-soft space-y-1.5">
            <div className="text-[10px] uppercase tracking-[0.12em] text-hirsch-muted">Conversion rate (vs contacted)</div>
            <div className="font-display font-semibold text-2xl tabular text-hirsch-ink">{PCT((totalConverted / totalContacted) * 100, 1)}</div>
            <div className="text-[11px] text-hirsch-muted">{NUM(totalConverted)} sales from {NUM(totalContacted)} reach-outs</div>
          </div>
        </Panel>
      </div>

      <Panel title="Active intelligence plays" subtitle="Manual pilots running — performance and ownership">
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="text-[10px] uppercase tracking-[0.1em] text-hirsch-muted border-b border-hirsch-line">
                <th className="text-left font-medium py-2 w-12">ID</th>
                <th className="text-left font-medium py-2">Play</th>
                <th className="text-left font-medium py-2">Owner</th>
                <th className="text-left font-medium py-2 w-24">Status</th>
                <th className="text-right font-medium py-2">Audience</th>
                <th className="text-right font-medium py-2">Contacted</th>
                <th className="text-right font-medium py-2">Converted</th>
                <th className="text-right font-medium py-2">Conv %</th>
                <th className="text-right font-medium py-2">Revenue</th>
                <th className="text-right font-medium py-2">Opportunity</th>
                <th className="text-left font-medium py-2 pl-3 w-32">Progress</th>
              </tr>
            </thead>
            <tbody>
              {PLAYS.map((p) => {
                const convRate = p.contacted ? (p.converted / p.contacted) * 100 : 0;
                const progress = (p.revenue / p.opportunity) * 100;
                return (
                  <tr key={p.id} className="border-b border-hirsch-line-soft last:border-0 hover:bg-hirsch-bg/50">
                    <td className="py-2.5 font-mono text-[10px] text-hirsch-muted-2">{p.id}</td>
                    <td className="py-2.5 font-medium text-hirsch-ink">{p.title}</td>
                    <td className="py-2.5 text-[11px] text-hirsch-muted">{p.owner}</td>
                    <td className="py-2.5">
                      <Tag variant={p.status === "Live" ? "live" : p.status === "Scheduled" ? "scheduled" : "live"}>{p.status}</Tag>
                    </td>
                    <td className="py-2.5 text-right tabular">{NUM(p.audience)}</td>
                    <td className="py-2.5 text-right tabular text-hirsch-muted">{NUM(p.contacted)}</td>
                    <td className="py-2.5 text-right tabular text-hirsch-ink font-medium">{NUM(p.converted)}</td>
                    <td className="py-2.5 text-right tabular text-emerald-700">{convRate.toFixed(1)}%</td>
                    <td className="py-2.5 text-right tabular text-hirsch-navy font-medium">{ZAR(p.revenue)}</td>
                    <td className="py-2.5 text-right tabular text-hirsch-muted">{ZAR(p.opportunity)}</td>
                    <td className="py-2.5 pl-3">
                      <div className="flex items-center gap-2">
                        <HBar value={progress} max={20} color="bg-hirsch-navy" />
                        <span className="text-[10px] font-mono text-hirsch-muted-2 w-10 text-right">{progress.toFixed(1)}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>

      <div className="bg-hirsch-navy text-white p-5 rounded grid grid-cols-12 gap-5">
        <div className="col-span-12 lg:col-span-5">
          <div className="text-[10px] uppercase tracking-[0.15em] text-hirsch-gold mb-2">Operating principle</div>
          <div className="font-display text-xl leading-snug">
            One play. Manual first. Prove the model. Then automate.
          </div>
        </div>
        <div className="col-span-12 lg:col-span-7 grid grid-cols-2 gap-x-5 gap-y-2 text-[12px] text-white/85">
          <div className="flex gap-2"><span className="font-mono text-hirsch-gold text-[10px]">01</span><span>Pick one segment</span></div>
          <div className="flex gap-2"><span className="font-mono text-hirsch-gold text-[10px]">02</span><span>Human-approved outreach</span></div>
          <div className="flex gap-2"><span className="font-mono text-hirsch-gold text-[10px]">03</span><span>Measure response, sales, AOV</span></div>
          <div className="flex gap-2"><span className="font-mono text-hirsch-gold text-[10px]">04</span><span>Automate only what works</span></div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   FOOTER
============================================================ */

function Footer() {
  return (
    <footer className="border-t border-hirsch-line mt-12 bg-white">
      <div className="max-w-[1480px] mx-auto px-5 lg:px-7 py-5 flex flex-col md:flex-row justify-between gap-3 text-[11px] text-hirsch-muted">
        <div className="flex items-center gap-2.5">
          <span className="uppercase tracking-[0.15em] text-hirsch-muted-2">Prototype</span>
          <span className="w-1 h-1 bg-hirsch-line rounded-full" />
          <span>All figures illustrative — calibrated to an independent appliance retailer of this scale</span>
        </div>
        <div className="flex items-center gap-2">
          <span>Concept by</span>
          <span className="font-display font-medium text-hirsch-navy">scandiweb</span>
          <span>for</span>
          <span className="font-display font-medium text-hirsch-navy">Hirsch's</span>
        </div>
      </div>
    </footer>
  );
}
