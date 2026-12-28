import index from '@/data/version-index.json';

export type StoreVersion = [version: string, day: string, named?: 1];
export type VersionIndex = Record<string, { observed: string; releases: StoreVersion[] }>;
export function versionIndexFor(id: string | undefined) {
  return id && Object.hasOwn(index, id) ? (index as unknown as VersionIndex)[id] : null;
}
