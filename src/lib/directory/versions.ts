import type { RealDirectoryApp } from './types';

// Only versions cited for support count. The latest App Store version is independent.
export function citedVersions(app: RealDirectoryApp) {
  if (app.status !== 'supported' || !app.evidence.length) return [];
  return Array.from(
    new Set(
      [app.supportVersion, ...app.evidence.map((item) => item.supportVersion)].flatMap((value) =>
        value?.trim() ? [value.trim()] : [],
      ),
    ),
  );
}

export function matchingVersion(input: string, versions: string[]) {
  const clean = input.trim().replace(/^v\s*(?=\d)/i, '');
  return versions.find((version) => version.replace(/^v\s*(?=\d)/i, '') === clean);
}
