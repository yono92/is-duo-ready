'use client';

import { useEffect, useId, useState, useSyncExternalStore } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Dialog, DialogHeader } from '@astryxdesign/core/Dialog';
import { Star, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from '@/components/ui/link';
import {
  compareFavorites,
  favoritesKey,
  readFavorites,
  type Favorite,
  type PublicAppStatus,
} from '@/lib/directory/favorites';
import type { Locale } from '@/lib/directory/types';

const eventName = 'duo-favorites-changed';
function subscribe(update: () => void) {
  window.addEventListener('storage', update);
  window.addEventListener(eventName, update);
  return () => {
    window.removeEventListener('storage', update);
    window.removeEventListener(eventName, update);
  };
}

function useFavorites(fictional: boolean) {
  const key = favoritesKey(fictional);
  const [writeError, setWriteError] = useState(false);
  function snapshot() {
    try {
      return localStorage.getItem(key) ?? '[]';
    } catch {
      return null;
    }
  }
  const raw = useSyncExternalStore(subscribe, snapshot, () => '[]');
  const items = readFavorites(raw, fictional);
  function update(item: Favorite, action: 'save' | 'remove' | 'seen') {
    const current = readFavorites(snapshot(), fictional);
    if (!current) {
      setWriteError(true);
      return;
    }
    const next =
      action === 'remove'
        ? current.filter((saved) => saved.id !== item.id)
        : action === 'seen'
          ? current.map((saved) => (saved.id === item.id ? item : saved))
          : [item, ...current.filter((saved) => saved.id !== item.id)];
    try {
      if (next.length) localStorage.setItem(key, JSON.stringify(next));
      else localStorage.removeItem(key);
      setWriteError(false);
      window.dispatchEvent(new Event(eventName));
    } catch {
      setWriteError(true);
    }
  }
  return { items: items ?? [], error: !items || writeError, update };
}

export function FavoriteButton({ item, fictional }: { item: Favorite; fictional: boolean }) {
  const t = useTranslations('Favorites');
  const { items, error, update } = useFavorites(fictional);
  const saved = items.some((entry) => entry.id === item.id);
  return (
    <div className="min-w-0">
      <Button
        variant="outline"
        aria-pressed={saved}
        onClick={() => update(item, saved ? 'remove' : 'save')}
      >
        <Star size={16} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
        {t(saved ? 'remove' : 'save')}
      </Button>
      {error && (
        <p role="alert" className="mt-2 text-sm">
          {t('storageError')}
        </p>
      )}
      {saved && !error && (
        <p role="status" className="mt-2 max-w-xs text-sm text-muted-foreground">
          {t('hint')}
        </p>
      )}
    </div>
  );
}

function usePublicStatuses(enabled: boolean, fictional: boolean) {
  const [index, setIndex] = useState<PublicAppStatus[] | null>(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  function retry() {
    setError(false);
    setIndex(null);
    setAttempt((value) => value + 1);
  }
  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    async function check() {
      try {
        const response = await fetch('/api/directory/statuses', {
          signal: controller.signal,
          cache: 'no-store',
          credentials: 'omit',
          referrerPolicy: 'no-referrer',
        });
        if (!response.ok) throw new Error();
        const result = await response.json();
        if (result.fictional !== fictional || !Array.isArray(result.apps)) throw new Error();
        if (!controller.signal.aborted) {
          setIndex(result.apps);
          setError(false);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError(true);
          setIndex(null);
        }
      }
    }
    void check();
    function restore(event: PageTransitionEvent) {
      if (event.persisted) retry();
    }
    window.addEventListener('pageshow', restore);
    return () => {
      controller.abort();
      window.removeEventListener('pageshow', restore);
    };
  }, [enabled, fictional, attempt]);
  return { index, error, retry };
}

export function FavoritesDialog({ fictional }: { fictional: boolean }) {
  const t = useTranslations('Favorites');
  const status = useTranslations('Status');
  const locale = useLocale() as Locale;
  const [open, setOpen] = useState(false);
  const description = useId();
  const { items, error, update } = useFavorites(fictional);
  const live = usePublicStatuses(items.length > 0, fictional);
  const rows = compareFavorites(items, live.index);
  const count = rows.filter((row) => row.changed).length;
  return (
    <>
      <Button
        variant={count ? 'default' : 'outline'}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <Star size={16} aria-hidden="true" fill={items.length ? 'currentColor' : 'none'} />
        {count
          ? t('changed', { count })
          : items.length
            ? t('saved', { count: items.length })
            : t('title')}
      </Button>
      <Dialog
        isOpen={open}
        onOpenChange={setOpen}
        width="min(92vw,520px)"
        maxHeight="85dvh"
        padding={4}
        aria-label={t('title')}
        aria-describedby={description}
      >
        <div className="min-w-0 break-keep p-3 [overflow-wrap:anywhere]">
          <DialogHeader
            title={t('title')}
            endContent={
              <Button
                variant="ghost"
                size="icon"
                aria-label={t('close')}
                onClick={() => setOpen(false)}
              >
                <X />
              </Button>
            }
          />
          <p id={description} className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {t('hint')} {fictional && t('sample')}
          </p>
          {error && (
            <p role="alert" className="mt-4">
              {t('storageError')}
            </p>
          )}
          {!error && !items.length && <p className="mt-5">{t('empty')}</p>}
          {!!items.length && !live.index && (
            <p role="status" className="mt-4 text-sm">
              {t(live.error ? 'error' : 'loading')}
            </p>
          )}
          {!!items.length && live.error && (
            <Button variant="ghost" onClick={live.retry}>
              {t('retry')}
            </Button>
          )}
          <ul className="mt-4">
            {rows.map(({ saved, app, changed }) => (
              <li key={saved.id} className="flex items-start gap-2 border-t py-3">
                <div className="min-w-0 flex-1">
                  {app ? (
                    <Link
                      href={`/apps/${app.slug}`}
                      className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
                    >
                      {saved.names[locale]}
                    </Link>
                  ) : (
                    <p className="font-semibold">{saved.names[locale]}</p>
                  )}
                  <p
                    className={
                      changed ? 'mb-2 text-sm font-semibold' : 'text-sm text-muted-foreground'
                    }
                  >
                    {app
                      ? changed
                        ? t('change', { before: status(saved.status), after: status(app.status) })
                        : status(app.status)
                      : live.index
                        ? t('offline')
                        : t('previous', { status: status(saved.status) })}
                  </p>
                  {changed && app && (
                    <Button
                      variant="outline"
                      onClick={() => update({ ...saved, status: app.status }, 'seen')}
                    >
                      {t('acknowledge')}
                    </Button>
                  )}
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  aria-label={t('removeApp', { name: saved.names[locale] })}
                  onClick={() => update(saved, 'remove')}
                >
                  <X size={18} />
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </Dialog>
    </>
  );
}
