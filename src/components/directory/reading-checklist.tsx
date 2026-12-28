'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Checkbox } from '@/components/ui/form-controls';
import { Card } from '@/components/ui/surfaces';
import { Button } from '@/components/ui/button';

export function ReadingChecklist({ steps }: { steps: string[] }) {
  const t = useTranslations('Reading');
  const [done, setDone] = useState<number[]>([]);
  return (
    <section className="mt-9" aria-labelledby="try-it">
      <Card padding={5}>
        <h2 id="try-it" className="text-xl font-semibold">
          {t('check')}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">{t('local')}</p>
        <div className="mt-4 space-y-4">
          {steps.map((step, i) => (
            <Checkbox
              key={step}
              label={step}
              checked={done.includes(i)}
              onChange={(event) => {
                const checked = event.currentTarget.checked;
                setDone((values) => (checked ? [...values, i] : values.filter((n) => n !== i)));
              }}
            />
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-3">
          <span role="status" className="text-sm font-medium">
            {t('progress', { count: done.length, total: steps.length })}
          </span>
          <Button variant="ghost" disabled={!done.length} onClick={() => setDone([])}>
            {t('reset')}
          </Button>
        </div>
      </Card>
    </section>
  );
}
