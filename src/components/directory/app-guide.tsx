import { ArrowRight } from 'lucide-react';
import { getFormatter, getTranslations } from 'next-intl/server';
import { Link } from '@/components/ui/link';
import { Card } from '@/components/ui/surfaces';
import { reportByDate } from '@/lib/directory/reports';
import { getPublishedAppsBySlugs } from '@/lib/data/directory';
import { storeId } from '@/lib/directory/content';
import type { Locale } from '@/lib/directory/types';
import { scenes } from '@/messages/guide';
import { ReadingLinks } from './reading-links';

export async function AppGuide({ locale }: { locale: Locale }) {
  const slugs = scenes.flatMap((scene) =>
    scene.examples.flatMap(
      ({ date, appStoreId }) =>
        reportByDate(date)?.apps.find((entry) => entry.appStoreId === appStoreId)?.slug ?? [],
    ),
  );
  const live = await getPublishedAppsBySlugs(slugs).catch(() => {
    console.error('Unable to resolve current guide entries.');
    return [];
  });
  const [t, reports, format] = await Promise.all([
    getTranslations('Guide'),
    getTranslations('Reports'),
    getFormatter(),
  ]);
  return (
    <article className="mx-auto my-8 max-w-3xl break-keep [overflow-wrap:anywhere]">
      <h1 className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
        {t('title')}
      </h1>
      <p className="mt-5 text-lg leading-relaxed">{t('intro')}</p>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t('scope')}</p>
      <ReadingLinks locale={locale} />
      <nav
        aria-label={t('topics')}
        className="mt-5 grid grid-cols-2 gap-x-2 sm:flex sm:flex-wrap sm:gap-x-6"
      >
        {scenes.map(({ id, label }) => (
          <Link
            key={id}
            href={`#${id}`}
            className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4"
          >
            {label[locale]}
          </Link>
        ))}
      </nav>
      {scenes.map((scene) => (
        <section
          id={scene.id}
          key={scene.id}
          aria-labelledby={`${scene.id}-title`}
          className="mt-9 scroll-mt-32 border-t pt-9"
        >
          <p className="text-sm font-medium text-muted-foreground">{scene.label[locale]}</p>
          <h2 id={`${scene.id}-title`} className="mt-2 text-2xl leading-snug font-semibold">
            {scene.question[locale]}
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {scene.examples.map(({ date, appStoreId, reading }) => {
              const app = reportByDate(date)?.apps.find((a) => a.appStoreId === appStoreId);
              if (!app) throw new Error(`Missing guide source: ${date}/${appStoreId}`);
              const current = live.find(
                (entry) => !entry.fictional && storeId(entry) === appStoreId,
              );
              return (
                <Card key={appStoreId} padding={5} className="flex flex-col">
                  <h3 className="text-lg font-semibold">
                    {current ? (
                      <Link href={`/apps/${current.slug}`} className="underline underline-offset-4">
                        {app.name}
                      </Link>
                    ) : (
                      app.name
                    )}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {app.supportVersion
                      ? reports('supportVersion', { version: app.supportVersion })
                      : reports('versionUndisclosed')}
                  </p>
                  <p className="mt-4 mb-3 flex-1 leading-relaxed">{reading[locale]}</p>
                  <Link
                    href={`/reports/${date}#app-${appStoreId}`}
                    className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4"
                  >
                    {t('source', {
                      date: format.dateTime(new Date(date), { dateStyle: 'medium' }),
                    })}
                    <span className="sr-only"> · {app.name}</span>
                  </Link>
                </Card>
              );
            })}
          </div>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            <strong className="mb-1 block font-semibold text-foreground">{t('takeaway')}</strong>
            {scene.takeaway[locale]}
          </p>
        </section>
      ))}
      <section className="mt-10 border-t pt-9">
        <h2 className="text-xl font-semibold">{t('more')}</h2>
        <p className="mt-3 leading-relaxed">{t('next')}</p>
        <div className="mt-4 flex flex-wrap gap-x-6">
          <Link href="/?status=supported#directory-heading" className="hero-link">
            <span className="inline-flex items-center gap-2">
              {t('browse')} <ArrowRight size={14} aria-hidden="true" />
            </span>
          </Link>
          <Link href="/methodology" className="hero-link">
            {t('methodology')}
          </Link>
        </div>
      </section>
    </article>
  );
}
