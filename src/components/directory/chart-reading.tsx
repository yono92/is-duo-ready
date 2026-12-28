import { getTranslations, getFormatter } from 'next-intl/server';
import { Card } from '@/components/ui/surfaces';
import { Link } from '@/components/ui/link';
import type { SupportReport } from '@/lib/directory/reports';
import type { Locale } from '@/lib/directory/types';
import { december } from '@/messages/issue';

export async function ChartReading({
  charts,
  locale,
}: {
  charts: NonNullable<SupportReport['charts']>;
  locale: Locale;
}) {
  const [t, f] = await Promise.all([getTranslations('Reports'), getFormatter()]);
  const text = december[locale];
  return (
    <section aria-labelledby="charts-title" className="mt-10">
      <h2 id="charts-title" className="text-2xl font-semibold">
        {text.heading}
      </h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {charts.map((chart) => (
          <Card key={chart.kind} padding={5}>
            <h3 className="font-semibold">{text[chart.kind]}</h3>
            <p className="mt-2 text-3xl font-semibold tabular-nums text-primary">
              {f.number(chart.confirmed / chart.count, {
                style: 'percent',
                maximumFractionDigits: 1,
              })}
            </p>
            <p className="mt-2 text-sm">
              {t('proportion', { count: chart.confirmed, total: chart.count })}
            </p>
            <Link
              href={chart.source}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary underline underline-offset-4"
            >
              <span className="inline-flex min-h-11 items-center">
                {t('chartSource', {
                  date: f.dateTime(new Date(chart.observedAt), { dateStyle: 'medium' }),
                })}
              </span>
            </Link>
          </Card>
        ))}
      </div>
      <p className="mt-5 leading-relaxed">{text.reading}</p>
      <p className="mt-4 leading-relaxed">{text.limit}</p>
      <h3 className="mt-7 text-lg font-semibold">{text.list}</h3>
      <ul className="mt-3 grid gap-x-6 sm:grid-cols-2">
        {charts
          .find((c) => c.kind === 'top-free')
          ?.examples.map((app) => (
            <li key={app.id} className="border-t">
              <Link
                className="text-sm"
                href={`https://apps.apple.com/kr/app/id${app.id}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="flex min-h-11 items-center gap-3 py-2">
                  <span className="w-8 shrink-0 text-primary tabular-nums">
                    {t('rank', { rank: app.rank })}
                  </span>
                  {app.name}
                </span>
              </Link>
            </li>
          ))}
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text.scope}</p>
      <h2 className="mt-10 text-2xl font-semibold">{text.change}</h2>
      <p className="mt-3 leading-relaxed">{text.delta}</p>
    </section>
  );
}
