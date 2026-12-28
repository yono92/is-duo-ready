import { Card } from '@/components/ui/surfaces';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { getTranslations, getFormatter } from 'next-intl/server';
import { ArrowLeft } from 'lucide-react';
import { Link } from '@/components/ui/link';
import { getPublishedApp, getPublicHistory } from '@/lib/data/directory';
import {
  appContent,
  hasGenericSummary,
  publicInvestigation,
  readerCheck,
  storeId,
} from '@/lib/directory/content';
import { scenes } from '@/messages/guide';
import { issueDate, readingForApp } from '@/messages/readings';
import { citedVersions } from '@/lib/directory/versions';
import { VersionCheck } from '@/components/directory/version-check';
import { versionIndexFor } from '@/lib/directory/version-index';
import { FavoriteButton } from '@/components/directory/favorites';
import { publicSupportStatus } from '@/lib/directory/types';
import { parseQuery, queryString, type RawQuery } from '@/lib/directory/query';
import type { Locale } from '@/lib/directory/types';
import { FixtureNotice } from '@/components/fixture-notice';
import { AppIcon } from '@/components/app-icon';
import { StatusBadge } from '@/components/status-badge';
import { HistoryList } from '@/components/directory/history-list';
import { AppStoreBadge } from '@/components/app-store-badge';
import { appMetadata } from '@/lib/data/seo';
import { AutoAds } from '@/components/auto-ads';
import { ResearchHistory } from '@/components/directory/research-history';
import { UsageReports } from '@/components/directory/usage-reports';
import { SourceScan } from '@/components/directory/source-scan';
import { Alternatives } from '@/components/directory/alternatives';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const result = await getPublishedApp(slug);
  if (!result) notFound();
  if ('redirect' in result) return {};
  return appMetadata(locale, result.app);
}

export default async function AppDetail({
  params,
  searchParams,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
  searchParams: Promise<RawQuery>;
}) {
  const { locale, slug } = await params;
  const result = await getPublishedApp(slug);
  const qs = queryString(parseQuery(await searchParams));
  if (!result) notFound();
  if ('redirect' in result)
    permanentRedirect(`/${locale}/apps/${result.redirect}${qs ? `?${qs}` : ''}`);
  const app = result.app;
  const [t, d, h, format] = await Promise.all([
    getTranslations('Detail'),
    getTranslations('Directory'),
    getTranslations('Home'),
    getFormatter(),
  ]);
  const content = appContent(app, locale);
  const scope = await getTranslations('AppScope');
  const guide = await getTranslations('Guide');
  const id = app.fictional ? app.slug : storeId(app);
  const reading = app.fictional ? undefined : readingForApp(id);
  const caseNote = reading?.cases.find((item) => item.id === id);
  const articleText = await getTranslations('Reading');
  const scene =
    !app.fictional && app.status === 'supported' && app.evidence.length
      ? scenes.find((item) => item.examples.some((example) => example.appStoreId === id))
      : undefined;
  const example = scene?.examples.find((item) => item.appStoreId === id);
  const versions = app.fictional ? [] : citedVersions(app);
  const archive = app.fictional ? null : versionIndexFor(id);
  const check = readerCheck(app, locale, content.summary);
  const investigation = app.fictional ? null : publicInvestigation(app, locale);
  const history = !app.fictional && result.id ? await getPublicHistory(1, result.id) : null;
  const date = (value: string) =>
    format.dateTime(new Date(value), { year: 'numeric', month: 'short', day: 'numeric' });
  return (
    <main id="main" className="site-width pt-4 pb-10 sm:pt-8">
      <AutoAds hasRealContent={!app.fictional} pagePath={`/${locale}/apps/${app.slug}`} />
      <Link
        href={`/${qs ? `?${qs}` : ''}`}
        className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground"
      >
        <span className="inline-flex items-center gap-2">
          <ArrowLeft size={16} aria-hidden="true" />
          {d('back')}
        </span>
      </Link>
      {app.fictional && <FixtureNotice />}
      <article className="mx-auto mt-4 max-w-3xl [overflow-wrap:anywhere]">
        <div className="flex items-center gap-4">
          <AppIcon name={app.icon} src={!app.fictional ? app.iconUrl : null} />
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">{app.names[locale]}</h1>
            <p className="mt-1 text-muted-foreground">{app.developer}</p>
          </div>
        </div>
        <div className="mt-6 mb-4 flex flex-wrap items-center justify-between gap-3">
          <StatusBadge status={app.status} fictional={app.fictional} />
          {id && (
            <FavoriteButton
              fictional={app.fictional}
              item={{ id, names: app.names, status: publicSupportStatus(app.status) }}
            />
          )}
        </div>
        <h2 className="mt-5 text-lg font-semibold">{t('summary')}</h2>
        <p
          lang={content.original ? app.originalLocale : locale}
          className="mt-3 whitespace-pre-wrap leading-relaxed text-muted-foreground"
        >
          {content.summary ?? d('noSummary')}
        </p>
        {content.original && <p className="mt-2 text-sm text-muted-foreground">{d('original')}</p>}
        {!app.fictional &&
          app.evidence.length > 0 &&
          (app.status === 'partial' || app.status === 'planned') && (
            <p className="mt-4 border-l-2 pl-4 leading-relaxed">{scope(app.status)}</p>
          )}
        {check && (
          <section className="mt-6" aria-labelledby="reader-check">
            <Card padding={5}>
              <h2 id="reader-check" className="text-sm font-medium text-muted-foreground">
                {t('checkTitle')}
              </h2>
              <p className="mt-2 text-lg font-semibold">{check.question}</p>
              <p className="mt-3 leading-relaxed">{check.steps}</p>
              <Link
                href={`/submit?app=${encodeURIComponent(app.slug)}&kind=usage`}
                className="mt-3 inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4"
              >
                {t('shareCheck')}
              </Link>
            </Card>
          </section>
        )}
        {!app.fictional &&
          (app.iconUrl ? (
            <div className="-ml-2.5 mt-4">
              <AppStoreBadge url={app.storeUrl} name={app.names[locale]} />
            </div>
          ) : (
            <Link
              className="mt-6 inline-flex min-h-11 items-center text-primary underline underline-offset-4"
              href={app.storeUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              {t('openStore')}
            </Link>
          ))}
        <Card padding={5} className="mt-3">
          <dl className="grid grid-cols-2 gap-x-3 gap-y-5 break-keep sm:gap-6">
            {[
              [t('region'), h('region')],
              [
                t('version'),
                !app.fictional
                  ? (app.supportVersion ?? t('versionUndisclosed'))
                  : t('notAvailable'),
              ],
              ...(!app.fictional
                ? [[t('currentVersion'), app.currentVersion ?? t('versionUndisclosed')]]
                : []),
              [t('review'), app.reviewedAt ? date(app.reviewedAt) : t('notReviewed')],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="mt-2 text-sm font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </Card>
        {reading && caseNote && (
          <section className="mt-6">
            <Card padding={5}>
              <p className="text-sm text-muted-foreground">
                {scope('case', { date: date(issueDate) })}
              </p>
              <h2 className="mt-2 text-lg font-semibold">{caseNote.headline[locale]}</h2>
              <p className="mt-3 leading-relaxed">{caseNote.limit[locale]}</p>
              <Link className="hero-link mt-2" href={`/guide/${reading.slug}#case-${id}`}>
                {articleText('readCase', { topic: reading.short[locale] })}
              </Link>
            </Card>
          </section>
        )}
        {scene && example && (
          <section className="mt-6" aria-labelledby="app-case">
            <Card padding={5}>
              <p className="text-sm text-muted-foreground">
                {scope('case', { date: date(example.date) })}
              </p>
              <h2 id="app-case" className="mt-2 text-lg font-semibold">
                {scene.question[locale]}
              </h2>
              <p className="mt-3 leading-relaxed">{example.reading[locale]}</p>
              <div className="mt-3 flex flex-wrap gap-x-6">
                <Link
                  className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4"
                  href={`/guide#${scene.id}`}
                >
                  {scope('compare')}
                </Link>
                <Link
                  className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4"
                  href={`/reports/${example.date}#app-${example.appStoreId}`}
                >
                  {guide('source', { date: date(example.date) })}
                </Link>
              </div>
            </Card>
          </section>
        )}
        {!app.fictional && (versions.length > 0 || archive) && (
          <VersionCheck
            key={app.slug}
            archive={archive}
            name={app.names[locale]}
            versions={versions}
            sources={app.evidence.map((item) => ({ id: item.id, version: item.supportVersion }))}
          />
        )}
        {investigation && (
          <section className="mt-8 border-t pt-8">
            <h2 className="text-lg font-semibold">{t('investigation')}</h2>
            <p className="mt-3 whitespace-pre-wrap text-muted-foreground">{investigation}</p>
          </section>
        )}
        {!app.fictional && app.features.length > 0 && (
          <section className="mt-8 border-t pt-8">
            <h2 className="text-lg font-semibold">{t('features')}</h2>
            <ul className="mt-4 space-y-3">
              {app.features.map((feature) => (
                <li key={feature.key}>
                  <p>{feature.description}</p>
                  <Link
                    href={`#evidence-${feature.evidenceId}`}
                    className="text-sm text-primary underline underline-offset-4"
                  >
                    {t('featureEvidence')}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        {(app.evidence.length > 0 ||
          !content.summary ||
          !hasGenericSummary(app, content.summary)) && (
          <section className="mt-8 border-t pt-8">
            <h2 className="scroll-mt-32 text-lg font-semibold" id="sources">
              {t('evidenceTitle')}
            </h2>
            {app.evidence.length === 0 ? (
              <p className="mt-3 text-muted-foreground">
                {t(app.fictional ? 'evidenceEmpty' : 'realEvidenceEmpty')}
              </p>
            ) : (
              <ul className="mt-5 space-y-5">
                {app.evidence.map((source) => (
                  <li key={source.id} id={`evidence-${source.id}`} className="scroll-mt-32">
                    <Card padding={5} className=" ">
                      <Link
                        className="font-medium text-primary underline underline-offset-4"
                        href={source.url}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {source.title}
                      </Link>
                      {source.supportVersion && (
                        <p className="mt-2 text-sm text-muted-foreground">
                          {scope('evidenceVersion', { version: source.supportVersion })}
                        </p>
                      )}
                      <blockquote className="mt-4 whitespace-pre-wrap border-l-2 pl-4 text-sm leading-relaxed">
                        {source.quote}
                      </blockquote>
                      <p className="mt-3 text-xs text-muted-foreground">{t('originalQuote')}</p>
                    </Card>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}
        {!app.fictional && (
          <SourceScan storeUrl={app.storeUrl} locale={locale} reviewedAt={app.reviewedAt} />
        )}
        {!app.fictional && (
          <ResearchHistory storeUrl={app.storeUrl} slug={app.slug} locale={locale} />
        )}
        {!app.fictional && result.id && (
          <UsageReports appId={result.id} slug={app.slug} locale={locale} />
        )}
        {history && history.items.length > 0 && (
          <section className="mt-8 border-t pt-8">
            <h2 className="mb-5 text-lg font-semibold">{t('history')}</h2>
            <HistoryList items={history.items} locale={locale} />
            {history.pages > 1 && (
              <Link className="text-primary" href="/updates">
                {t('moreHistory')}
              </Link>
            )}
          </section>
        )}
        {!app.fictional && (
          <Link
            className="mt-8 inline-flex min-h-11 items-center text-primary underline underline-offset-4"
            href={`/submit?app=${encodeURIComponent(app.slug)}`}
          >
            {t('suggestCorrection')}
          </Link>
        )}
        {!app.fictional && <Alternatives category={app.category} slug={app.slug} locale={locale} />}
      </article>
    </main>
  );
}
