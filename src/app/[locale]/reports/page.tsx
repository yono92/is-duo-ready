import type { Metadata } from 'next';
import { getFormatter, getTranslations } from 'next-intl/server';
import { ClickableCard } from '@/components/ui/surfaces';
import { Link } from '@/components/ui/link';
import { getPublicHistory } from '@/lib/data/directory';
import { supportReports } from '@/lib/directory/reports';
import type { Locale } from '@/lib/directory/types';
import { pageMetadata } from '@/lib/data/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, 'reports');
}

export default async function Reports({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const [t, guide, format, history] = await Promise.all([
    getTranslations('Reports'),
    getTranslations('Guide'),
    getFormatter(),
    getPublicHistory().catch(() => {
      console.error('Unable to load report index change history.');
      return null;
    }),
  ]);
  const latest = history?.items[0];
  return (
    <main id="main" className="site-width py-12">
      <section className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-semibold">{t('title')}</h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">{t('description')}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-6">
          <Link href="/guide" className="hero-link">
            {guide('link')}
          </Link>
          <Link href="/updates" className="hero-link">
            {t('changes')}
            {latest && (
              <time dateTime={latest.changedAt}>
                {' '}
                · {format.dateTime(new Date(latest.changedAt), { dateStyle: 'medium' })}
              </time>
            )}
          </Link>
        </div>
        <h2 className="mt-9 mb-4 text-xl font-semibold">{t('archive')}</h2>
        <ul className="space-y-4">
          {supportReports.map((report) => (
            <li key={report.date}>
              <ClickableCard
                padding={5}
                href={`/reports/${report.date}`}
                label={report.title[locale]}
                data-testid="report-card"
              >
                <time dateTime={report.date} className="text-sm text-muted-foreground">
                  {format.dateTime(new Date(`${report.date}T00:00:00+09:00`), {
                    dateStyle: 'long',
                    timeZone: 'Asia/Seoul',
                  })}
                </time>
                <h3 className="mt-2 text-lg font-semibold">{report.title[locale]}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {report.summary[locale]}
                </p>
                <span className="mt-3 inline-block text-sm text-primary">{t('read')}</span>
              </ClickableCard>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
