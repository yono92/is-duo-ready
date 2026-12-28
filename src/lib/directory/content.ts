import {
  publicSupportStatus,
  type DirectoryApp,
  type Locale,
  type RealDirectoryApp,
} from './types';
import { appChecks } from '@/messages/app-checks';
import ko from '@/messages/ko.json';
import en from '@/messages/en.json';
const messages = { ko, en };
const unknownTemplates = new Set(
  Object.values(messages).flatMap((m) => [
    m.InitialPublication.summary,
    m.PopularImport.summary,
    m.Directory.unknownDescription,
  ]),
);

// Preserve individual findings, including original-language fallbacks.
export function hasGenericSummary(app: DirectoryApp, summary: string | null) {
  return (
    !app.fictional &&
    publicSupportStatus(app.status) === 'unknown' &&
    (!summary || unknownTemplates.has(summary.trim()))
  );
}

export function readerCheck(app: DirectoryApp, locale: Locale, summary: string | null) {
  if (app.fictional || app.publication !== 'published' || !hasGenericSummary(app, summary))
    return null;
  const id = storeId(app);
  return id ? (appChecks[id as keyof typeof appChecks]?.[locale] ?? null) : null;
}

export function storeId(app: RealDirectoryApp) {
  return /^https:\/\/apps\.apple\.com\/kr\/app\/(?:[^/]+\/)?id([0-9]+)$/.exec(app.storeUrl)?.[1];
}

export function publicInvestigation(app: RealDirectoryApp, locale: Locale) {
  const note = app.investigationReason?.trim();
  if (!note || unknownTemplates.has(note)) return null;
  if (note === ko.PopularImport.investigation || note === en.PopularImport.investigation)
    return publicSupportStatus(app.status) === 'unknown'
      ? messages[locale].Detail.importScope
      : null;
  return app.investigationReason;
}

export function appContent(app: DirectoryApp, locale: Locale) {
  const requested = app.translations[locale];
  const useOriginal = !requested || requested.state !== 'current';
  const summary = (useOriginal ? app.translations[app.originalLocale] : requested)?.summary ?? null;
  if (summary && hasGenericSummary(app, summary))
    return { summary: messages[locale].Directory.unknownDescription, original: false };
  return {
    summary,
    original: useOriginal,
  };
}
