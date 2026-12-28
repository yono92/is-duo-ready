import { ArrowUpRight, BriefcaseBusiness, Headphones, PenLine } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/components/ui/link';
import { readings } from '@/messages/readings';
import type { Locale } from '@/lib/directory/types';

const icons = { travel: BriefcaseBusiness, writing: PenLine, playback: Headphones };
export async function ReadingLinks({ locale, except }: { locale: Locale; except?: string }) {
  const t = await getTranslations('Reading');
  return (
    <nav className="my-7" aria-label={t('selection')}>
      <h2 className="mb-3 text-lg font-semibold">{t('selection')}</h2>
      <div className="divide-y border-y">
        {readings
          .filter((item) => item.slug !== except)
          .map((item) => {
            const Icon = icons[item.slug as keyof typeof icons];
            return (
              <div key={item.slug}>
                <Link href={`/guide/${item.slug}`} className="block w-full">
                  <span className="flex min-h-14 w-full items-center gap-3 py-3 text-left">
                    <Icon size={18} className="shrink-0 text-primary" aria-hidden="true" />
                    <span className="flex-1 leading-relaxed">{item.title[locale]}</span>
                    <ArrowUpRight size={15} aria-hidden="true" className="shrink-0 text-primary" />
                  </span>
                </Link>
              </div>
            );
          })}
      </div>
    </nav>
  );
}
