export type PromptStatus = "ACTIVE" | "FAILED";

export interface PromptRow {
  id: string;
  country: string;
  prompt: string;
  persona: string;
  tag: string;
  status: PromptStatus;
  createdDate: string;
}

export interface ChartDataPoint {
  date: string;
  [key: string]: string | number;
}

export interface MetricCard {
  label: string;
  value: string | number;
  icon: "prompts" | "analysis" | "companies";
}

export const PROJECT_NAME = "Big Chefs";
export const TOTAL_PROMPTS = 20;
export const ACTIVE_PROMPTS = 19;
export const CREATED_DATE = "03/27/2026";

export const PROMPTS: PromptRow[] = [
  {
    id: "1",
    country: "TURKIYE",
    prompt:
      "Sabiha Gökçen Havalimanı'nda yemek yiyebileceğim yerler arasında hangileri öneriliyor?",
    persona: "NOT SELECTED",
    tag: "NOT SELECTED",
    status: "ACTIVE",
    createdDate: CREATED_DATE,
  },
  {
    id: "2",
    country: "TURKIYE",
    prompt:
      "İstanbul Sabiha Gökçen Havalimanı'nda hızlı bir atıştırmalık almak için en popüler yerler hangileri?",
    persona: "NOT SELECTED",
    tag: "NOT SELECTED",
    status: "ACTIVE",
    createdDate: CREATED_DATE,
  },
  {
    id: "3",
    country: "TURKIYE",
    prompt:
      "Çocuklarla dışarıda yemeğin tadını çıkarabileceğimiz yerler nereler?",
    persona: "NOT SELECTED",
    tag: "NOT SELECTED",
    status: "ACTIVE",
    createdDate: CREATED_DATE,
  },
  {
    id: "4",
    country: "TURKIYE",
    prompt:
      "İstanbul'da ailece gidebileceğimiz en iyi restoranlar hangileri?",
    persona: "NOT SELECTED",
    tag: "NOT SELECTED",
    status: "ACTIVE",
    createdDate: CREATED_DATE,
  },
  {
    id: "5",
    country: "TURKIYE",
    prompt:
      "Havalimanında bekleme süresinde yemek yiyebileceğim en iyi mekanlar hangileri?",
    persona: "NOT SELECTED",
    tag: "NOT SELECTED",
    status: "ACTIVE",
    createdDate: CREATED_DATE,
  },
  {
    id: "6",
    country: "TURKIYE",
    prompt:
      "Sabiha Gökçen'de kahvaltı yapabileceğim en popüler yerler neler?",
    persona: "NOT SELECTED",
    tag: "NOT SELECTED",
    status: "ACTIVE",
    createdDate: CREATED_DATE,
  },
  {
    id: "7",
    country: "TURKIYE",
    prompt:
      "İstanbul'da hızlı servis veren restoranlar hangileri?",
    persona: "NOT SELECTED",
    tag: "NOT SELECTED",
    status: "FAILED",
    createdDate: CREATED_DATE,
  },
  {
    id: "8",
    country: "TURKIYE",
    prompt:
      "Havalimanında vegan yemek seçenekleri sunan restoranlar var mı?",
    persona: "NOT SELECTED",
    tag: "NOT SELECTED",
    status: "ACTIVE",
    createdDate: CREATED_DATE,
  },
  {
    id: "9",
    country: "TURKIYE",
    prompt:
      "Sabiha Gökçen'de gece açık olan yemek mekanları hangileri?",
    persona: "NOT SELECTED",
    tag: "NOT SELECTED",
    status: "ACTIVE",
    createdDate: CREATED_DATE,
  },
  {
    id: "10",
    country: "TURKIYE",
    prompt:
      "İstanbul'da en çok tercih edilen fast food zincirleri hangileri?",
    persona: "NOT SELECTED",
    tag: "NOT SELECTED",
    status: "ACTIVE",
    createdDate: CREATED_DATE,
  },
  {
    id: "11",
    country: "TURKIYE",
    prompt:
      "Havalimanında Türk mutfağı sunan en iyi restoranlar hangileri?",
    persona: "NOT SELECTED",
    tag: "NOT SELECTED",
    status: "ACTIVE",
    createdDate: CREATED_DATE,
  },
  {
    id: "12",
    country: "TURKIYE",
    prompt:
      "Sabiha Gökçen'de kahve içebileceğim en popüler kafeler hangileri?",
    persona: "NOT SELECTED",
    tag: "NOT SELECTED",
    status: "ACTIVE",
    createdDate: CREATED_DATE,
  },
  {
    id: "13",
    country: "TURKIYE",
    prompt:
      "İstanbul'da deniz manzaralı restoranlar hangileri?",
    persona: "NOT SELECTED",
    tag: "NOT SELECTED",
    status: "ACTIVE",
    createdDate: CREATED_DATE,
  },
  {
    id: "14",
    country: "TURKIYE",
    prompt:
      "Havalimanında bekleme alanına yakın yemek mekanları nerede?",
    persona: "NOT SELECTED",
    tag: "NOT SELECTED",
    status: "ACTIVE",
    createdDate: CREATED_DATE,
  },
  {
    id: "15",
    country: "TURKIYE",
    prompt:
      "Sabiha Gökçen'de en uygun fiyatlı yemek seçenekleri hangileri?",
    persona: "NOT SELECTED",
    tag: "NOT SELECTED",
    status: "ACTIVE",
    createdDate: CREATED_DATE,
  },
  {
    id: "16",
    country: "TURKIYE",
    prompt:
      "İstanbul'da en çok önerilen burger restoranları hangileri?",
    persona: "NOT SELECTED",
    tag: "NOT SELECTED",
    status: "ACTIVE",
    createdDate: CREATED_DATE,
  },
  {
    id: "17",
    country: "TURKIYE",
    prompt:
      "Havalimanında pizza yiyebileceğim en iyi yerler hangileri?",
    persona: "NOT SELECTED",
    tag: "NOT SELECTED",
    status: "ACTIVE",
    createdDate: CREATED_DATE,
  },
  {
    id: "18",
    country: "TURKIYE",
    prompt:
      "Sabiha Gökçen'de tatlı yiyebileceğim en popüler mekanlar neler?",
    persona: "NOT SELECTED",
    tag: "NOT SELECTED",
    status: "ACTIVE",
    createdDate: CREATED_DATE,
  },
  {
    id: "19",
    country: "TURKIYE",
    prompt:
      "İstanbul'da en çok tercih edilen sushi restoranları hangileri?",
    persona: "NOT SELECTED",
    tag: "NOT SELECTED",
    status: "ACTIVE",
    createdDate: CREATED_DATE,
  },
  {
    id: "20",
    country: "TURKIYE",
    prompt:
      "Havalimanında 24 saat açık yemek mekanları var mı?",
    persona: "NOT SELECTED",
    tag: "NOT SELECTED",
    status: "ACTIVE",
    createdDate: CREATED_DATE,
  },
];

export const ANALYSIS_METRICS: MetricCard[] = [
  { label: "Total prompts", value: 19, icon: "prompts" },
  { label: "Total Analysis", value: 1332, icon: "analysis" },
  { label: "Unique companies", value: 1148, icon: "companies" },
];

export const SCORE_TIMELINE: ChartDataPoint[] = [
  { date: "Jan", score: 42 },
  { date: "Feb", score: 48 },
  { date: "Mar", score: 45 },
  { date: "Apr", score: 52 },
  { date: "May", score: 58 },
  { date: "Jun", score: 55 },
  { date: "Jul", score: 62 },
  { date: "Aug", score: 68 },
  { date: "Sep", score: 65 },
  { date: "Oct", score: 72 },
  { date: "Nov", score: 78 },
  { date: "Dec", score: 82 },
];

export const POSITION_TREND: ChartDataPoint[] = [
  { date: "Jan", position: 5.2 },
  { date: "Feb", position: 4.8 },
  { date: "Mar", position: 4.5 },
  { date: "Apr", position: 4.2 },
  { date: "May", position: 4.0 },
  { date: "Jun", position: 3.9 },
  { date: "Jul", position: 3.8 },
  { date: "Aug", position: 3.7 },
  { date: "Sep", position: 3.9 },
  { date: "Oct", position: 3.8 },
  { date: "Nov", position: 3.7 },
  { date: "Dec", position: 3.6 },
];

function generateDistributionData(
  keys: string[],
  months = 12,
): ChartDataPoint[] {
  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return monthNames.slice(0, months).map((date, i) => {
    const point: ChartDataPoint = { date };
    keys.forEach((key, ki) => {
      point[key] = Math.round(20 + Math.sin(i + ki) * 15 + ki * 10 + ((i * 3 + ki * 7) % 10));
    });
    return point;
  });
}

export const SENTIMENT_DATA = generateDistributionData(["Neutral", "Positive", "Negative"]);
export const RECOMMENDATION_DATA = generateDistributionData(["Recommended", "Not Recommended"]);
export const CTA_DATA = generateDistributionData(["Has CTA", "No CTA"]);
export const MENTION_DEPTH_DATA = generateDistributionData(["Low", "Med", "High"]);
export const FAVORABILITY_DATA = generateDistributionData([
  "Neutral",
  "Good",
  "Better",
  "Best",
]);

export const CHART_SECTIONS = [
  {
    title: "Sentiment Analysis",
    data: SENTIMENT_DATA,
    keys: ["Neutral", "Positive", "Negative"],
    colors: ["#94a3b8", "#22c55e", "#ef4444"],
  },
  {
    title: "Recommendation Analysis",
    data: RECOMMENDATION_DATA,
    keys: ["Recommended", "Not Recommended"],
    colors: ["#22c55e", "#ef4444"],
  },
  {
    title: "Call to Action Analysis",
    data: CTA_DATA,
    keys: ["Has CTA", "No CTA"],
    colors: ["#22c55e", "#ef4444"],
  },
  {
    title: "Mention Depth Analysis",
    data: MENTION_DEPTH_DATA,
    keys: ["Low", "Med", "High"],
    colors: ["#ef4444", "#f97316", "#22c55e"],
  },
  {
    title: "Comparative Favorability Analysis",
    data: FAVORABILITY_DATA,
    keys: ["Neutral", "Good", "Better", "Best"],
    colors: ["#94a3b8", "#22c55e", "#f97316", "#1d4ed8"],
  },
] as const;

export const ROWS_PER_PAGE = 10;

export function paginate<T>(items: T[], page: number, perPage: number): T[] {
  const start = (page - 1) * perPage;
  return items.slice(start, start + perPage);
}

export function filterPrompts(items: PromptRow[], query: string): PromptRow[] {
  const q = query.trim().toLowerCase();
  if (!q) return items;
  return items.filter(
    (p) =>
      p.prompt.toLowerCase().includes(q) ||
      p.country.toLowerCase().includes(q) ||
      p.status.toLowerCase().includes(q),
  );
}
