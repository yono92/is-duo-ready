'use client';

import { useState } from 'react';
import { useFormatter, useTranslations } from 'next-intl';
import { ArrowUpRight } from 'lucide-react';
import { Card } from '@/components/ui/surfaces';
import { Button } from '@/components/ui/button';
import { Link } from '@/components/ui/link';
import { Select } from '@/components/ui/form-controls';
import type { CategoryStats } from '@/lib/directory/types';

const previewSize = 5;

export function CategoryComparison({
  rows,
  fictional,
}: {
  rows: CategoryStats[];
  fictional: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const [sort, setSort] = useState('count');
  const t = useTranslations('CategoryComparison');
  const c = useTranslations('Categories');
  const format = useFormatter();
  const sorted = [...rows].sort((a, b) => {
    const rate = b.supported / b.total - a.supported / a.total;
    const count = b.supported - a.supported;
    return (
      (sort === 'rate' ? rate || count : count || rate) ||
      b.total - a.total ||
      a.category.localeCompare(b.category)
    );
  });
  const total = rows.reduce((sum, row) => sum + row.total, 0);
  const confirmed = rows.reduce((sum, row) => sum + row.supported, 0);
  const overall = total ? confirmed / total : 0;
  const leading = sorted.slice(0, previewSize).reduce((sum, row) => sum + row.supported, 0);
  const insight =
    sort === 'count' && rows.length > previewSize && confirmed > 0
      ? t('concentration', { confirmed, leading })
      : t('aboveAverage', {
          rate: format.number(overall, { style: 'percent', maximumFractionDigits: 1 }),
          count: rows.filter((row) => row.supported / row.total > overall).length,
          total: rows.length,
        });
  return (
    <section
      aria-labelledby="category-comparison"
      className="mt-3 break-keep [overflow-wrap:anywhere]"
    >
      <Card padding={5}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 id="category-comparison" className="text-lg font-semibold">
            {t(fictional ? 'sampleTitle' : 'title')}
          </h3>
          <Select
            label={t('sort')}
            isLabelHidden
            value={sort}
            onChange={setSort}
            options={['count', 'rate'].map((value) => ({ value, label: t(value) }))}
          />
        </div>
        <p className="mt-4 text-base font-medium leading-relaxed">{insight}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t('description')}</p>
        <table
          className="mt-4 w-full table-fixed text-sm tabular-nums"
          aria-labelledby="category-comparison"
        >
          <thead className="text-muted-foreground">
            <tr>
              <th scope="col" className="w-[44%] py-2 text-left font-medium">
                {t('category')}
              </th>
              <th scope="col" className="w-[33%] text-right font-medium">
                {t('fraction')}
              </th>
              <th scope="col" className="text-right font-medium">
                {t('share')}
              </th>
            </tr>
          </thead>
          <tbody id="category-rows">
            {sorted
              .slice(0, expanded ? rows.length : previewSize)
              .map(({ category, supported, total }) => (
                <tr key={category} className="border-t">
                  <th scope="row" className="text-left font-medium [overflow-wrap:anywhere]">
                    {supported ? (
                      <Link
                        href={`/?category=${category}&status=supported#directory-heading`}
                        className="text-primary"
                      >
                        <span className="inline-flex min-h-11 items-center gap-1 py-2">
                          <span>
                            {c(category)}
                            <span className="sr-only"> · {t('browse')}</span>
                          </span>
                          <ArrowUpRight size={13} aria-hidden="true" className="shrink-0" />
                        </span>
                      </Link>
                    ) : (
                      <span className="inline-block py-3">{c(category)}</span>
                    )}
                  </th>
                  <td className="text-right">
                    {format.number(supported)}{' '}
                    <span className="text-muted-foreground">/ {format.number(total)}</span>
                  </td>
                  <td className="text-right font-semibold">
                    {format.number(supported / total, {
                      style: 'percent',
                      maximumFractionDigits: 1,
                    })}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
        {rows.length > previewSize && (
          <div className="mt-2 flex justify-center">
            <Button
              variant="ghost"
              aria-expanded={expanded}
              aria-controls="category-rows"
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? t('less') : t('more', { count: rows.length })}
            </Button>
          </div>
        )}
      </Card>
    </section>
  );
}
