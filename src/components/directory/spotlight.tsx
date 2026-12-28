import { ArrowRight, ArrowUpRight, Map, Headphones, PenLine } from 'lucide-react';
import { getFormatter, getTranslations } from 'next-intl/server';
import { Link } from '@/components/ui/link';
import { Card } from '@/components/ui/surfaces';
import { issueDate, readings } from '@/messages/readings';
import { reportByDate } from '@/lib/directory/reports';

export async function Spotlight() {
  const [t, f] = await Promise.all([getTranslations('Reading'), getFormatter()]);
  const issue = reportByDate(issueDate);
  const free = issue?.charts?.find((row) => row.kind === 'top-free');
  if (!free) return null;
  const ranks = new Set(free.examples.map((item) => item.rank));
  return (
    <section className="issue-lead" aria-label={t('issue')}>
      <Card className="issue-link" padding={0}>
        <div className="issue-body">
          <div>
            <p className="text-xs font-semibold text-primary">
              {t('issue')} ·{' '}
              <time dateTime={issueDate}>
                {f.dateTime(new Date(issueDate), { dateStyle: 'medium' })}
              </time>
            </p>
            <h2 className="mt-2 text-xl leading-snug font-semibold tracking-tight">
              <Link
                className="issue-headline"
                type="inherit"
                color="inherit"
                href={`/reports/${issueDate}`}
              >
                {t('feature')}
              </Link>
            </h2>
            <p className="mt-2 text-sm leading-relaxed">
              <strong className="mr-2 font-semibold text-primary">{t('finding')}</strong>
              {t('context')}
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
              {t('more')}
              <ArrowRight size={15} aria-hidden="true" />
            </span>
          </div>
          <div className="rank-print" role="img" aria-label={t('art')}>
            {Array.from({ length: free.count }, (_, index) => (
              <i key={index} data-confirmed={ranks.has(index + 1)} />
            ))}
          </div>
        </div>
      </Card>
    </section>
  );
}

const icons = { travel: Map, writing: PenLine, playback: Headphones };
export async function HomeReadingLinks() {
  const t = await getTranslations('Reading');
  return (
    <nav className="task-links" aria-label={t('selection')}>
      {readings.map((item) => {
        const key = item.slug as keyof typeof icons;
        const Icon = icons[key];
        return (
          <Link key={item.slug} href={`/guide/${item.slug}`} className="task-link">
            <span className="flex min-h-12 items-center gap-2.5 text-sm font-medium">
              <Icon size={18} className="shrink-0 text-primary" aria-hidden="true" />
              <span>{t(key)}</span>
              <ArrowUpRight size={14} className="shrink-0 text-primary" aria-hidden="true" />
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
