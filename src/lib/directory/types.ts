export const locales = ['ko', 'en'] as const;
export type Locale = (typeof locales)[number];
// App Store category names; this is the subset represented in the local directory.
// Slugs are our URL identifiers, not Apple category IDs. See docs/references/app-store-categories.md.
export const categories = [
  'productivity',
  'graphics-design',
  'music',
  'books',
  'travel',
  'navigation',
  'photo-video',
  'entertainment',
  'lifestyle',
  'reference',
  'sports',
  'utilities',
  'games',
  'food-drink',
  'shopping',
  'finance',
  'education',
  'business',
  'health-fitness',
  'weather',
  'news',
  'social-networking',
  'developer-tools',
  'medical',
  'magazines-newspapers',
] as const;
export type Category = (typeof categories)[number];
export const statuses = ['supported', 'partial', 'planned', 'unknown', 'unsupported'] as const;
export type SupportStatus = (typeof statuses)[number];
// Legacy stored states remain intact; the public directory uses four categories.
export const publicStatuses = ['supported', 'partial', 'planned', 'unknown'] as const;
export type PublicSupportStatus = (typeof publicStatuses)[number];
export function publicSupportStatus(status: SupportStatus): PublicSupportStatus {
  return status === 'unsupported' ? 'unknown' : status;
}
type DirectoryBase = {
  slug: string;
  publication: 'published' | 'draft';
  country: 'KR';
  names: Record<Locale, string>;
  aliases: string[];
  developer: string;
  category: Category;
  status: SupportStatus;
  icon: string;
  originalLocale: Locale;
  translations: Partial<Record<Locale, { summary: string; state: 'current' | 'needs-review' }>>;
  reviewedAt: string | null;
  supportChangedAt: string | null;
  // Discovery membership computed independently from support evidence.
  core?: boolean;
  // Rank in the selected chart (free for familiar order); absent for other sorts.
  chartRank?: number | null;
};
export type Evidence = {
  id: string;
  url: string;
  title: string;
  kind: 'app_store' | 'developer' | 'apple';
  quote: string;
  supportVersion: string | null;
  country: 'KR';
};
export type RealDirectoryApp = DirectoryBase & {
  fictional: false;
  iconUrl?: string | null;
  evidence: Evidence[];
  features: { key: string; description: string; evidenceId: string }[];
  storeUrl: string;
  currentVersion: string | null;
  supportVersion: string | null;
  investigationReason: string | null;
  previousSlugs: string[];
};
export type DirectoryApp =
  (DirectoryBase & { fictional: true; evidence: readonly [] }) | RealDirectoryApp;
export type DirectoryStats = { total: number } & Record<SupportStatus, number>;
export type CategoryStats = { category: Category; total: number; supported: number };
export type DirectoryResult = {
  apps: DirectoryApp[];
  total: number;
  page: number;
  pages: number;
  stats: DirectoryStats;
  categoryStats: CategoryStats[];
  ranking?: { sourceUrl: string; observedAt: string } | null;
};
export type PublicHistory = {
  id: string;
  slug: string;
  names: Record<Locale, string>;
  beforeStatus: SupportStatus | null;
  afterStatus: SupportStatus;
  reason: string;
  changedAt: string;
};
export type DirectoryQuery = {
  q: string;
  category: Category | 'all';
  status: PublicSupportStatus | 'all';
  sort: 'familiar' | 'top-free' | 'top-paid' | 'recommended' | 'updated' | 'name';
  page: number;
};
export const STORE_COUNTRY = 'KR' as const;
