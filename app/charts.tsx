"use client";

import { ReactNode } from "react";

/* ---------- KPI CARD ---------- */
export function Kpi({
  label,
  value,
  delta,
  spark,
  unit = "",
  prefix = "",
  size = "md",
}: {
  label: string;
  value: string;
  delta?: number;
  spark?: number[];
  unit?: string;
  prefix?: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizeMap = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-3xl",
  };
  return (
    <div className="bg-white border border-hirsch-line p-4 flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <div className="text-[10px] uppercase tracking-[0.12em] text-hirsch-muted font-medium">
          {label}
        </div>
        {delta !== undefined && <DeltaBadge value={delta} />}
      </div>
      <div className="flex items-end gap-2">
        <div className={`font-display font-semibold tabular text-hirsch-ink ${sizeMap[size]}`}>
          {prefix}
          {value}
          {unit && <span className="text-[12px] text-hirsch-muted ml-0.5">{unit}</span>}
        </div>
      </div>
      {spark && <Sparkline data={spark} />}
    </div>
  );
}

/* ---------- DELTA BADGE ---------- */
export function DeltaBadge({ value, suffix = "%" }: { value: number; suffix?: string }) {
  const positive = value >= 0;
  return (
    <div
      className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
        positive
          ? "text-emerald-700 bg-emerald-50"
          : "text-hirsch-red bg-hirsch-red-soft"
      }`}
    >
      {positive ? "↑" : "↓"} {Math.abs(value).toFixed(1)}
      {suffix}
    </div>
  );
}

/* ---------- SPARKLINE ---------- */
export function Sparkline({ data, height = 24, color = "#0A2756" }: { data: number[]; height?: number; color?: string }) {
  if (!data.length) return null;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const width = 100;
  const points = data
    .map((v, i) => `${(i / (data.length - 1)) * width},${height - ((v - min) / range) * height}`)
    .join(" ");
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full mt-1" preserveAspectRatio="none">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
        vectorEffect="non-scaling-stroke"
      />
      <circle
        cx={width}
        cy={height - ((data[data.length - 1] - min) / range) * height}
        r="1.5"
        fill={color}
      />
    </svg>
  );
}

/* ---------- PANEL ---------- */
export function Panel({
  title,
  subtitle,
  right,
  children,
  className = "",
}: {
  title?: string;
  subtitle?: string;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`bg-white border border-hirsch-line ${className}`}>
      {(title || right) && (
        <div className="flex items-center justify-between px-5 py-3 border-b border-hirsch-line-soft">
          <div>
            {title && <div className="text-[13px] font-semibold text-hirsch-ink">{title}</div>}
            {subtitle && <div className="text-[11px] text-hirsch-muted mt-0.5">{subtitle}</div>}
          </div>
          {right}
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  );
}

/* ---------- BAR (horizontal) ---------- */
export function HBar({
  value,
  max,
  color = "bg-hirsch-navy",
  height = "h-1.5",
}: {
  value: number;
  max: number;
  color?: string;
  height?: string;
}) {
  const pct = max ? Math.max(0.5, (value / max) * 100) : 0;
  return (
    <div className={`w-full ${height} bg-hirsch-line-soft rounded-full overflow-hidden`}>
      <div className={`${height} ${color} rounded-full`} style={{ width: `${pct}%` }} />
    </div>
  );
}

/* ---------- STACKED BAR ---------- */
export function StackedBar({
  segments,
  height = "h-2",
}: {
  segments: { value: number; color: string; label?: string }[];
  height?: string;
}) {
  const total = segments.reduce((s, x) => s + x.value, 0);
  return (
    <div className={`flex w-full ${height} bg-hirsch-line-soft rounded-full overflow-hidden`}>
      {segments.map((s, i) => (
        <div
          key={i}
          className={s.color}
          style={{ width: `${(s.value / total) * 100}%` }}
          title={s.label}
        />
      ))}
    </div>
  );
}

/* ---------- LINE CHART ---------- */
export function LineChart({
  data,
  height = 180,
  showAxis = true,
  colors = ["#0A2756", "#C8102E"],
  labels,
}: {
  data: { x: number | string; [key: string]: any }[];
  height?: number;
  showAxis?: boolean;
  colors?: string[];
  labels?: string[];
}) {
  if (!data.length) return null;
  const keys = Object.keys(data[0]).filter((k) => k !== "x");
  const allValues = data.flatMap((d) => keys.map((k) => d[k] as number));
  const max = Math.max(...allValues);
  const min = Math.min(...allValues, 0);
  const range = max - min || 1;
  const w = 600;
  const padL = showAxis ? 36 : 4;
  const padB = showAxis ? 22 : 4;
  const padT = 8;
  const padR = 8;
  const innerW = w - padL - padR;
  const innerH = height - padT - padB;

  const xPos = (i: number) => padL + (i / (data.length - 1)) * innerW;
  const yPos = (v: number) => padT + innerH - ((v - min) / range) * innerH;

  const gridLines = 4;
  return (
    <div className="relative">
      <svg viewBox={`0 0 ${w} ${height}`} className="w-full" preserveAspectRatio="none">
        {/* Grid */}
        {Array.from({ length: gridLines + 1 }).map((_, i) => {
          const y = padT + (i / gridLines) * innerH;
          return <line key={i} x1={padL} x2={w - padR} y1={y} y2={y} stroke="#f1f5f9" strokeWidth="1" />;
        })}
        {/* Y axis labels */}
        {showAxis &&
          Array.from({ length: gridLines + 1 }).map((_, i) => {
            const v = max - (i / gridLines) * range;
            return (
              <text
                key={i}
                x={padL - 6}
                y={padT + (i / gridLines) * innerH + 4}
                fontSize="9"
                textAnchor="end"
                fill="#94a3b8"
                fontFamily="JetBrains Mono"
              >
                {v >= 1_000_000 ? `${(v / 1_000_000).toFixed(1)}M` : v >= 1_000 ? `${(v / 1_000).toFixed(0)}k` : v.toFixed(0)}
              </text>
            );
          })}
        {/* X axis */}
        {showAxis &&
          data.map((d, i) => {
            if (i % Math.ceil(data.length / 6) !== 0 && i !== data.length - 1) return null;
            return (
              <text
                key={i}
                x={xPos(i)}
                y={height - 6}
                fontSize="9"
                textAnchor="middle"
                fill="#94a3b8"
                fontFamily="JetBrains Mono"
              >
                {typeof d.x === "number" ? `d${d.x}` : d.x}
              </text>
            );
          })}
        {/* Lines */}
        {keys.map((key, ki) => {
          const points = data.map((d, i) => `${xPos(i)},${yPos(d[key] as number)}`).join(" ");
          const fillPoints = `${padL},${padT + innerH} ${points} ${padL + innerW},${padT + innerH}`;
          return (
            <g key={key}>
              <polygon points={fillPoints} fill={colors[ki]} opacity="0.06" />
              <polyline
                points={points}
                fill="none"
                stroke={colors[ki]}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          );
        })}
      </svg>
      {labels && (
        <div className="flex gap-4 mt-2 text-[11px] text-hirsch-muted">
          {labels.map((l, i) => (
            <div key={l} className="flex items-center gap-1.5">
              <span
                className="inline-block w-3 h-[2px] rounded"
                style={{ background: colors[i] }}
              />
              {l}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- COL BAR CHART ---------- */
export function ColBars({ data, height = 120, color = "#0A2756" }: { data: number[]; height?: number; color?: string }) {
  const max = Math.max(...data);
  return (
    <div className="flex items-end gap-[2px]" style={{ height }}>
      {data.map((v, i) => (
        <div
          key={i}
          className="flex-1 bar-in"
          style={{
            height: `${(v / max) * 100}%`,
            background: color,
            opacity: 0.5 + 0.5 * (v / max),
            animationDelay: `${i * 30}ms`,
          }}
        />
      ))}
    </div>
  );
}

/* ---------- TAG ---------- */
export function Tag({ children, variant = "default" }: { children: ReactNode; variant?: "default" | "live" | "scheduled" | "alert" | "ok" }) {
  const styles = {
    default: "bg-hirsch-line-soft text-hirsch-muted",
    live: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    scheduled: "bg-amber-50 text-amber-700 border border-amber-200",
    alert: "bg-hirsch-red-soft text-hirsch-red border border-red-200",
    ok: "bg-emerald-50 text-emerald-700",
  };
  return (
    <span className={`inline-flex items-center text-[10px] font-medium px-2 py-0.5 rounded ${styles[variant]}`}>
      {children}
    </span>
  );
}

/* ---------- CHANNEL DOT ---------- */
export function ChDot({ ch }: { ch: string }) {
  const map: Record<string, string> = {
    Web: "bg-hirsch-navy",
    Search: "bg-hirsch-navy-soft",
    WhatsApp: "bg-emerald-600",
    Store: "bg-hirsch-red",
    Social: "bg-pink-600",
  };
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-hirsch-ink">
      <span className={`w-2 h-2 rounded-full ${map[ch] || "bg-hirsch-muted"}`} />
      {ch}
    </span>
  );
}
