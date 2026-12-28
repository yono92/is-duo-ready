import { notFound } from 'next/navigation';
import { getTranslations, getFormatter } from 'next-intl/server';
import { ReadingChecklist } from '@/components/directory/reading-checklist';
import { ReadingLinks } from '@/components/directory/reading-links';
import { Link } from '@/components/ui/link';
import { issueDate, readingBySlug } from '@/messages/readings';
import { reportByDate } from '@/lib/directory/reports';
import { getPublishedAppsBySlugs } from '@/lib/data/directory';
import { storeId } from '@/lib/directory/content';
import { readingMetadata } from '@/lib/data/seo';
import type { Locale } from '@/lib/directory/types';

type Props = { params: Promise<{ locale: Locale; topic: string }> };
export async function generateMetadata({ params }: Props) {
  const { locale, topic } = await params;
  const article = readingBySlug(topic);
  if (!article) notFound();
  return readingMetadata(locale, article);
}

export default async function ReadingPage({ params }: Props) {
  const { locale, topic } = await params;
  const article = readingBySlug(topic);
  const issue = reportByDate(issueDate);
  if (!article || !issue) notFound();
  const cases = article.cases.map((item) => {
    const source = issue.apps.find((entry) => entry.appStoreId === item.id);
    if (!source) throw new Error('Missing article source');
    return { ...item, source };
  });
  const [t, rt, f, current] = await Promise.all([
    getTranslations('Reading'),
    getTranslations('Reports'),
    getFormatter(),
    getPublishedAppsBySlugs(cases.map((item) => item.source.slug)).catch(() => {
      console.error('Failed to resolve current listings');
      return [];
    }),
  ]);
  return (
    <main id="main" className="site-width py-9">
      <article className="mx-auto max-w-3xl break-keep [overflow-wrap:anywhere]">
        <Link href="/guide" className="hero-link">
          {t('all')}
        </Link>
        <p className="mt-7 text-sm font-semibold text-primary">
          {article.short[locale]} ·{' '}
          <time dateTime={issueDate}>{f.dateTime(new Date(issueDate), { dateStyle: 'long' })}</time>
        </p>
        <h1 className="mt-3 text-3xl leading-tight font-semibold tracking-tight sm:text-[42px]">
          {article.title[locale]}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          {article.intro[locale]}
        </p>
        <p className="my-7 border-l-2 border-primary pl-5 text-lg leading-relaxed font-medium">
          {article.decision[locale]}
        </p>
        <nav aria-label={t('jump')} className="flex flex-wrap gap-x-5">
          {cases.map((c) => (
            <Link key={c.id} href={`#case-${c.id}`} className="hero-link">
              {c.name}
            </Link>
          ))}
        </nav>
        {cases.map(({ id, source, name, headline, body, limit }, i) => {
          const app = current.find((item) => !item.fictional && storeId(item) === id);
          return (
            <section key={id} id={`case-${id}`} className="mt-8 scroll-mt-32 border-t pt-8">
              <p className="text-sm font-medium text-primary">
                {String(i + 1).padStart(2, '0')} · {name}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">{headline[locale]}</h2>
              <p className="mt-4 leading-7">{body[locale]}</p>
              <p className="mt-3 leading-7 text-muted-foreground">{limit[locale]}</p>
              <div className="mt-5 rounded-2xl bg-muted px-5 py-3">
                <p className="text-sm font-medium">
                  {source.supportVersion
                    ? rt('supportVersion', { version: source.supportVersion })
                    : rt('versionUndisclosed')}
                </p>
                <div className="flex flex-wrap gap-x-6">
                  <Link className="hero-link" href={`/reports/${issueDate}#app-${id}`}>
                    {t('report')}
                  </Link>
                  <Link
                    className="hero-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={source.sourceUrl}
                  >
                    {rt('originalQuote')}
                  </Link>
                  {app && (
                    <Link className="hero-link" href={`/apps/${app.slug}`}>
                      {t('current')}
                    </Link>
                  )}
                </div>
              </div>
            </section>
          );
        })}
        <ReadingChecklist key={article.slug} steps={article.steps.map((step) => step[locale])} />
        <p className="mt-7 text-lg leading-relaxed">{article.conclusion[locale]}</p>
        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{t('byline')}</p>
        <ReadingLinks locale={locale} except={article.slug} />
      </article>
    </main>
  );
}
