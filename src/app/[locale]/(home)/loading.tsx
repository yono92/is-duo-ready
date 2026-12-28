// Scoped to the home route group on purpose: a loading boundary above detail, report and section
// pages starts streaming with HTTP 200 before their notFound()/redirect checks run (soft 404).
import { Skeleton } from '@/components/ui/skeleton';
import { getTranslations } from 'next-intl/server';
import { Spotlight, HomeReadingLinks } from '@/components/directory/spotlight';

export default async function Loading() {
  const t = await getTranslations('Reading');
  return (
    <main id="main" className="site-width py-16">
      <noscript>
        <h1 className="mb-3 text-2xl font-semibold">{t('selection')}</h1>
        <p className="mb-6 leading-relaxed">{t('withoutScripts')}</p>
        <Spotlight />
        <HomeReadingLinks />
      </noscript>
      <div className="directory-loading" aria-busy="true">
        <Skeleton className="mb-8 h-40 w-full" />
        <div className="app-grid">
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-64" />
          ))}
        </div>
      </div>
    </main>
  );
}
