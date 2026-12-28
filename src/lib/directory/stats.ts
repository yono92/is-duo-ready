import {
  categories,
  statuses,
  type CategoryStats,
  type DirectoryApp,
  type DirectoryStats,
} from './types';

export function categoryBreakdown(apps: DirectoryApp[]): CategoryStats[] {
  return categories.flatMap((category) => {
    const members = apps.filter(
      (app) => app.publication === 'published' && app.country === 'KR' && app.category === category,
    );
    return members.length
      ? [
          {
            category,
            total: members.length,
            supported: members.filter((app) => app.status === 'supported').length,
          },
        ]
      : [];
  });
}

export function publicDirectoryStats(stats: DirectoryStats) {
  assertDirectoryStats(stats);
  return {
    total: stats.total,
    supported: stats.supported,
    partial: stats.partial,
    planned: stats.planned,
    unknown: stats.unknown + stats.unsupported,
  };
}

export function assertDirectoryStats(stats: DirectoryStats) {
  if (
    [stats.total, ...statuses.map((status) => stats[status])].some(
      (value) => !Number.isSafeInteger(value) || value < 0,
    ) ||
    statuses.reduce((sum, status) => sum + stats[status], 0) !== stats.total
  )
    throw new Error('Directory statistics do not reconcile.');
  return stats;
}

export function directoryStats(apps: DirectoryApp[]) {
  const stats: DirectoryStats = {
    total: 0,
    supported: 0,
    partial: 0,
    planned: 0,
    unknown: 0,
    unsupported: 0,
  };
  for (const app of apps) {
    if (app.publication !== 'published' || app.country !== 'KR') continue;
    stats.total++;
    stats[app.status]++;
  }
  return assertDirectoryStats(stats);
}
