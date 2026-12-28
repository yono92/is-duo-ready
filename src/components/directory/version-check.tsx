'use client';

import { useState } from 'react';
import { useFormatter, useTranslations } from 'next-intl';
import { Input } from '@/components/ui/input';
import { Card, Collapsible } from '@/components/ui/surfaces';
import type { VersionIndex } from '@/lib/directory/version-index';
import { Link } from '@/components/ui/link';
import { matchingVersion } from '@/lib/directory/versions';

export function VersionCheck({
  versions,
  sources,
  archive,
  name,
}: {
  name: string;
  archive: VersionIndex[string] | null;
  versions: string[];
  sources: { id: string; version: string | null }[];
}) {
  const [value, setValue] = useState('');
  const t = useTranslations('AppScope');
  const a = useTranslations('VersionArchive');
  const format = useFormatter();
  const date = (value: string) => format.dateTime(new Date(value), { dateStyle: 'long' });
  const rows = archive?.releases ?? [];
  const key = matchingVersion(
    value,
    rows.map((row) => row[0]),
  );
  const release = rows.find((row) => row[0] === key);
  const match = matchingVersion(value, versions);
  const source = sources.find((item) => item.version?.trim() === match && match);
  return (
    <section aria-labelledby="compare-version" className="mt-6">
      <Card padding={5}>
        <h2 id="compare-version" className="text-lg font-semibold">
          {versions.length ? t('title') : a('title', { name })}
        </h2>
        {archive && (
          <div className="mt-3">
            <p className="text-sm text-muted-foreground">
              {a('examined', { date: date(archive.observed) })}
            </p>
            {rows.length > 0 ? (
              <>
                <p className="mt-2 font-semibold tabular-nums">
                  {a('range', { first: rows.at(-1)![0], last: rows[0][0], count: rows.length })}
                </p>
                <p className="mt-1 text-sm leading-relaxed">
                  {a('dates', {
                    start: date(rows.at(-1)![1]),
                    end: date(rows[0][1]),
                    count: rows.filter((row) => row[2]).length,
                  })}
                </p>
              </>
            ) : (
              <p className="mt-2 text-sm">{a('empty')}</p>
            )}
          </div>
        )}
        {(versions.length > 0 || rows.length > 0) && (
          <>
            <p
              id="version-instructions"
              className="mt-2 text-sm leading-relaxed text-muted-foreground"
            >
              {versions.length ? t('prompt') : a('prompt')}
            </p>
            <div className="mt-4 grid items-center gap-4 sm:grid-cols-2">
              <Input
                label={t('label')}
                aria-describedby="version-instructions"
                maxLength={60}
                autoComplete="off"
                value={value}
                onChange={(event) => setValue(event.currentTarget.value)}
              />
              {versions.length > 0 && (
                <div>
                  <p className="text-sm text-muted-foreground">{t('versions')}</p>
                  <p className="mt-1 font-medium break-words">{versions.join(' · ')}</p>
                </div>
              )}
            </div>
            <div role="status" className="space-y-2 text-sm leading-relaxed not-empty:mt-4">
              {value.trim() && versions.length > 0 && (
                <p>{match ? t('match', { version: match }) : t('different')}</p>
              )}
              {value.trim() && rows.length > 0 && (
                <p>
                  {release
                    ? a(release[2] ? 'foundNamed' : 'found', {
                        version: release[0],
                        date: date(release[1]),
                      })
                    : a('missing')}
                </p>
              )}
            </div>
            {versions.length > 0 && (
              <Link
                href={source ? `#evidence-${source.id}` : '#sources'}
                className="mt-2 inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4"
              >
                {t('source')}
              </Link>
            )}
          </>
        )}
        {rows.length > 0 && (
          <div className="mt-3">
            <Collapsible defaultIsOpen={false} trigger={a('open', { count: rows.length })}>
              <table className="mt-3 w-full table-fixed text-left text-sm tabular-nums">
                <thead>
                  <tr>
                    <th className="w-1/3 py-2" scope="col">
                      {a('version')}
                    </th>
                    <th scope="col">{a('release')}</th>
                    <th className="w-1/4 text-right" scope="col">
                      {a('wording')}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([version, day, named], i) => (
                    <tr key={i} className="border-t">
                      <th className="py-2 pr-2 font-medium" scope="row">
                        {version}
                      </th>
                      <td>
                        <time dateTime={day}>
                          {format.dateTime(new Date(day), { dateStyle: 'medium' })}
                        </time>
                      </td>
                      <td className="text-right">{a(named ? 'yes' : 'no')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Collapsible>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{a('method')}</p>
          </div>
        )}
      </Card>
    </section>
  );
}
