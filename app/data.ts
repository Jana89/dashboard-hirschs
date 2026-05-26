// All figures illustrative — calibrated to a ~R200M independent appliance retailer
// with strong store + service network across SA. Period default: last 30 days.

export const PERIOD = "Last 30 days";
export const COMPARE = "vs. prior 30 days";

/* ---------- HEADLINE / OVERVIEW ---------- */

export const HEADLINE = {
  measuredOnline: { value: 14_820_000, delta: 8.4, spark: [12.1, 12.8, 13.2, 12.9, 13.6, 14.1, 14.0, 14.4, 14.6, 14.8] },
  influencedRevenue: { value: 106_840_000, delta: 11.2, spark: [92, 94, 96, 95, 99, 101, 103, 104, 106, 107] },
  totalRevenue: { value: 198_400_000, delta: 4.1, spark: [188, 191, 192, 193, 195, 197, 196, 197, 198, 198] },
  storeRevenue: { value: 183_580_000, delta: 3.2, spark: [176, 178, 179, 180, 181, 183, 182, 183, 184, 184] },
  conversionRate: { value: 1.74, delta: 0.21, spark: [1.4, 1.5, 1.5, 1.6, 1.6, 1.7, 1.65, 1.7, 1.72, 1.74] },
  aov: { value: 9_840, delta: -2.1, spark: [10.1, 10.0, 9.9, 10.0, 9.9, 9.8, 9.9, 9.85, 9.82, 9.84] },
};

export const DAILY_SERIES = Array.from({ length: 30 }, (_, i) => {
  const base = 380_000 + Math.sin(i / 3) * 80_000 + (i / 30) * 60_000;
  return {
    day: i + 1,
    measured: Math.round(base + Math.random() * 40_000),
    influenced: Math.round((base + Math.random() * 40_000) * 7.2 + Math.sin(i / 2) * 200_000),
  };
});

export const CHANNEL_MIX = [
  { channel: "Branch (walk-in)", revenue: 92_140_000, share: 46.4, delta: 1.2, color: "chart-a" },
  { channel: "Branch (online-assisted)", revenue: 58_420_000, share: 29.4, delta: 14.1, color: "chart-c" },
  { channel: "WhatsApp closed", revenue: 21_840_000, share: 11.0, delta: 22.8, color: "chart-g" },
  { channel: "Online closed", revenue: 14_820_000, share: 7.5, delta: 8.4, color: "chart-e" },
  { channel: "Click & collect", revenue: 6_180_000, share: 3.1, delta: 18.3, color: "chart-b" },
  { channel: "Phone / call centre", revenue: 5_000_000, share: 2.5, delta: -3.2, color: "chart-d" },
];

export const ALERTS = [
  { type: "critical", title: "Pavilion checkout error rate 4.8%", note: "3-day spike — payment gateway timeouts", time: "12 min ago" },
  { type: "warn", title: "WhatsApp response time > 45 min at Canal Walk", note: "SLA threshold 30 min", time: "1 hr ago" },
  { type: "info", title: "Cavendish exceeded monthly digital target", note: "118% of plan with 6 days left", time: "3 hr ago" },
  { type: "warn", title: "421 high-intent carts abandoned > 7 days", note: "R6.2M opportunity, no outreach scheduled", time: "today" },
];

/* ---------- FUNNEL ---------- */

export const FUNNEL = [
  { label: "Online sessions", value: 2_840_000, pct: 100, delta: 6.2 },
  { label: "Product page views", value: 1_136_000, pct: 40.0, delta: 4.8 },
  { label: "Branch lookups & WhatsApp opens", value: 312_400, pct: 11.0, delta: 18.2 },
  { label: "Add to cart / quote requests", value: 142_800, pct: 5.03, delta: 12.4 },
  { label: "Store visits within 14 days", value: 84_200, pct: 2.96, delta: 9.1 },
  { label: "Closed in store (digitally assisted)", value: 11_280, pct: 0.40, delta: 14.1 },
  { label: "Closed online", value: 4_840, pct: 0.17, delta: 8.4 },
];

/* ---------- JOURNEYS ---------- */

export const JOURNEYS = [
  {
    id: "C-2841",
    customer: "S. Naidoo",
    location: "Umhlanga",
    value: 18_999,
    measured: "Branch · Umhlanga",
    influenced: "Web → WhatsApp → Branch",
    touches: 5,
    days: 4,
    steps: [
      { ch: "Web", action: "Browsed Samsung washing machines", time: "Day 1, 19:42" },
      { ch: "Web", action: "Compared 3 models, viewed reviews", time: "Day 2, 21:10" },
      { ch: "WhatsApp", action: "Asked about delivery to Umhlanga Rocks", time: "Day 3, 09:18" },
      { ch: "Store", action: "Visited Umhlanga, spoke with Devon", time: "Day 4, 14:30" },
      { ch: "Store", action: "Closed — Samsung WW80 + 5yr warranty", time: "Day 4, 15:12" },
    ],
  },
  {
    id: "C-2842",
    customer: "M. van der Merwe",
    location: "Sandton",
    value: 34_499,
    measured: "Online",
    influenced: "Search → Web → Branch → Web",
    touches: 5,
    days: 2,
    steps: [
      { ch: "Search", action: "Searched 'best fridge South Africa 2026'", time: "Day 1, 11:20" },
      { ch: "Web", action: "Read Hirsch's buying guide, viewed Bosch range", time: "Day 1, 11:36" },
      { ch: "Web", action: "Reserved viewing at Sandton branch", time: "Day 1, 11:48" },
      { ch: "Store", action: "Viewed Bosch + Samsung side-by-side", time: "Day 2, 16:00" },
      { ch: "Web", action: "Completed checkout online", time: "Day 2, 19:45" },
    ],
  },
  {
    id: "C-2843",
    customer: "T. Mbeki",
    location: "Cavendish",
    value: 28_990,
    measured: "Branch · Cavendish",
    influenced: "WhatsApp → Web → WhatsApp → Branch",
    touches: 5,
    days: 4,
    steps: [
      { ch: "WhatsApp", action: "Asked Cavendish about Miele dishwasher", time: "Day 1, 10:14" },
      { ch: "WhatsApp", action: "Received 3 options + finance breakdown", time: "Day 1, 10:32" },
      { ch: "Web", action: "Reviewed full specs on hirschs.co.za", time: "Day 2, 13:20" },
      { ch: "WhatsApp", action: "Confirmed order via WhatsApp", time: "Day 3, 09:40" },
      { ch: "Store", action: "Collected from Cavendish, paid in store", time: "Day 4, 11:15" },
    ],
  },
  {
    id: "C-2844",
    customer: "L. Khumalo",
    location: "Mall of Africa",
    value: 12_499,
    measured: "Branch · Mall of Africa",
    influenced: "Instagram → Web → Branch",
    touches: 4,
    days: 3,
    steps: [
      { ch: "Social", action: "Clicked Instagram ad for Defy cooker", time: "Day 1, 20:14" },
      { ch: "Web", action: "Viewed PDP, added to wishlist", time: "Day 1, 20:18" },
      { ch: "Web", action: "Checked branch stock at Mall of Africa", time: "Day 2, 12:30" },
      { ch: "Store", action: "Closed in store with finance", time: "Day 3, 16:45" },
    ],
  },
  {
    id: "C-2845",
    customer: "A. Patel",
    location: "Ballito",
    value: 5_499,
    measured: "Online",
    influenced: "Repeat customer · Direct → Web",
    touches: 2,
    days: 1,
    steps: [
      { ch: "Web", action: "Direct visit, account login (3rd purchase)", time: "Day 1, 18:20" },
      { ch: "Web", action: "Re-ordered Dyson filter + checkout", time: "Day 1, 18:24" },
    ],
  },
];

/* ---------- BRANCHES ---------- */

export const BRANCHES = [
  { name: "Umhlanga", region: "KZN", storeRev: 28_400_000, digitalInfluenced: 18_900_000, whatsapp: 2_140_000, target: 27_500_000, alerts: 0, topSource: "Organic + WhatsApp", delta: 6.4 },
  { name: "Sandton", region: "GP", storeRev: 26_700_000, digitalInfluenced: 17_320_000, whatsapp: 2_010_000, target: 26_000_000, alerts: 0, topSource: "Paid + Concept store", delta: 4.8 },
  { name: "Gateway", region: "KZN", storeRev: 24_100_000, digitalInfluenced: 15_650_000, whatsapp: 1_820_000, target: 24_500_000, alerts: 1, topSource: "Paid + Reserve-in-store", delta: 2.1 },
  { name: "Cavendish", region: "WC", storeRev: 22_300_000, digitalInfluenced: 12_840_000, whatsapp: 1_490_000, target: 21_000_000, alerts: 0, topSource: "Brand search", delta: 8.9 },
  { name: "Mall of Africa", region: "GP", storeRev: 19_400_000, digitalInfluenced: 11_640_000, whatsapp: 1_390_000, target: 19_800_000, alerts: 0, topSource: "WhatsApp + Direct", delta: 3.4 },
  { name: "Canal Walk", region: "WC", storeRev: 18_900_000, digitalInfluenced: 10_240_000, whatsapp: 1_180_000, target: 19_500_000, alerts: 1, topSource: "Organic", delta: -1.2 },
  { name: "Pavilion", region: "KZN", storeRev: 13_980_000, digitalInfluenced: 7_120_000, whatsapp: 820_000, target: 14_500_000, alerts: 2, topSource: "Organic", delta: -4.1 },
  { name: "Ballito", region: "KZN", storeRev: 9_800_000, digitalInfluenced: 5_980_000, whatsapp: 940_000, target: 9_500_000, alerts: 0, topSource: "WhatsApp", delta: 7.2 },
];

/* ---------- WHATSAPP ---------- */

export const WA_FUNNEL = [
  { stage: "Conversations started", value: 14_820, delta: 12.4 },
  { stage: "Qualified product interest", value: 9_240, delta: 18.1 },
  { stage: "Quote / option shared", value: 4_180, delta: 8.6 },
  { stage: "Branch handoff", value: 2_410, delta: 21.3 },
  { stage: "Closed sale", value: 1_980, delta: 14.2 },
];

export const WA_SLA = {
  avgFirstResponse: { value: 14, target: 15, unit: "min" },
  avgResolution: { value: 38, target: 45, unit: "min" },
  outsideHours: { value: 12.4, target: 10, unit: "%" },
  satisfaction: { value: 4.7, target: 4.5, unit: "/5" },
};

export const WA_BRANCHES = [
  { branch: "Umhlanga", conversations: 2840, qualified: 1820, closed: 412, revenue: 2_140_000, avgResponse: 11 },
  { branch: "Sandton", conversations: 2610, qualified: 1640, closed: 388, revenue: 2_010_000, avgResponse: 13 },
  { branch: "Gateway", conversations: 2390, qualified: 1480, closed: 352, revenue: 1_820_000, avgResponse: 16 },
  { branch: "Cavendish", conversations: 1980, qualified: 1240, closed: 287, revenue: 1_490_000, avgResponse: 12 },
  { branch: "Mall of Africa", conversations: 1840, qualified: 1120, closed: 268, revenue: 1_390_000, avgResponse: 18 },
  { branch: "Canal Walk", conversations: 1520, qualified: 940, closed: 228, revenue: 1_180_000, avgResponse: 47 },
];

export const WA_TOPICS = [
  { topic: "Stock availability", pct: 28.4 },
  { topic: "Pricing & finance", pct: 21.6 },
  { topic: "Delivery & collection", pct: 17.2 },
  { topic: "Product comparison", pct: 14.8 },
  { topic: "Service & warranty", pct: 9.4 },
  { topic: "Order status", pct: 8.6 },
];

/* ---------- INTELLIGENCE PLAYS ---------- */

export const PLAYS = [
  { id: "P-01", title: "Lapsed reactivation (3yr+)", status: "Live pilot", audience: 18_420, contacted: 1_240, responded: 286, converted: 84, revenue: 1_184_000, opportunity: 52_400_000, owner: "CRM team" },
  { id: "P-02", title: "Warranty attach gap", status: "Live pilot", audience: 3_140, contacted: 940, responded: 312, converted: 142, revenue: 284_000, opportunity: 6_280_000, owner: "Service" },
  { id: "P-03", title: "Replacement cycle (5yr+)", status: "Scheduled", audience: 9_800, contacted: 0, responded: 0, converted: 0, revenue: 0, opportunity: 38_200_000, owner: "CRM team" },
  { id: "P-04", title: "Abandoned high-AOV carts", status: "Live", audience: 412, contacted: 412, responded: 198, converted: 64, revenue: 962_000, opportunity: 6_180_000, owner: "Personal Shopper" },
  { id: "P-05", title: "TV + accessory cross-sell", status: "Live", audience: 1_240, contacted: 1_180, responded: 421, converted: 184, revenue: 442_000, opportunity: 2_980_000, owner: "Branch experts" },
  { id: "P-06", title: "Service recovery", status: "Live pilot", audience: 286, contacted: 286, responded: 184, converted: 91, revenue: 364_000, opportunity: 1_140_000, owner: "Service" },
];

export const PLAY_TIMELINE = [
  { day: 1, contacted: 80, converted: 4 },
  { day: 4, contacted: 240, converted: 14 },
  { day: 7, contacted: 410, converted: 31 },
  { day: 10, contacted: 580, converted: 52 },
  { day: 14, contacted: 720, converted: 78 },
  { day: 18, contacted: 880, converted: 112 },
  { day: 21, contacted: 1020, converted: 146 },
  { day: 24, contacted: 1140, converted: 184 },
  { day: 28, contacted: 1240, converted: 222 },
  { day: 30, contacted: 1318, converted: 244 },
];

/* ---------- FORMATTERS ---------- */

export const ZAR = (n: number) => {
  if (n >= 1_000_000) return `R${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `R${(n / 1_000).toFixed(0)}k`;
  return `R${n}`;
};

export const ZAR_FULL = (n: number) =>
  new Intl.NumberFormat("en-ZA", { style: "currency", currency: "ZAR", maximumFractionDigits: 0 }).format(n);

export const NUM = (n: number) => new Intl.NumberFormat("en-ZA").format(n);

export const PCT = (n: number, decimals = 1) => `${n.toFixed(decimals)}%`;

export const DELTA = (n: number, decimals = 1) => `${n > 0 ? "+" : ""}${n.toFixed(decimals)}%`;
