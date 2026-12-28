import { publicStatuses, type Locale, type PublicSupportStatus } from './types';

export type Favorite = {
  id: string;
  names: Record<Locale, string>;
  status: PublicSupportStatus;
};

export type PublicAppStatus = {
  id: string;
  slug: string;
  status: PublicSupportStatus;
};

export function favoritesKey(fictional: boolean) {
  return fictional ? 'duo-ready-sample-favorites-v1' : 'duo-ready-favorites-v1';
}

export function readFavorites(raw: string | null, fictional: boolean): Favorite[] | null {
  if (raw === null) return null;
  try {
    const items = JSON.parse(raw);
    const pattern = fictional ? /^sample-\d+$/ : /^\d+$/;
    if (
      !Array.isArray(items) ||
      !items.every(
        (item) =>
          typeof item?.id === 'string' &&
          pattern.test(item.id) &&
          typeof item.names?.ko === 'string' &&
          typeof item.names?.en === 'string' &&
          publicStatuses.includes(item.status),
      ) ||
      new Set(items.map((item) => item.id)).size !== items.length
    )
      return null;
    return items;
  } catch {
    return null;
  }
}

export function compareFavorites(items: Favorite[], index: PublicAppStatus[] | null) {
  const current = new Map(index?.map((entry) => [entry.id, entry]));
  return items
    .map((saved) => {
      const app = current.get(saved.id);
      return { saved, app, changed: !!app && saved.status !== app.status };
    })
    .sort((a, b) => Number(b.changed) - Number(a.changed));
}
