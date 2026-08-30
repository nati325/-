import { loadData, saveData } from './dataStore';

export interface StatsData {
  totalPageViews: number;
  totalWhatsAppClicks: number;
  uniqueVisitors: string[];
  pages: Record<string, number>;
  whatsappByDay: Record<string, number>;
  viewsByDay: Record<string, number>;
  lastUpdated: string | null;
}

const FILE = 'stats.json';

const EMPTY: StatsData = {
  totalPageViews: 0,
  totalWhatsAppClicks: 0,
  uniqueVisitors: [],
  pages: {},
  whatsappByDay: {},
  viewsByDay: {},
  lastUpdated: null,
};

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

export async function getStats(): Promise<StatsData> {
  return loadData<StatsData>('stats', FILE, EMPTY);
}

export async function trackPageView(path: string, visitorId?: string) {
  const stats = await getStats();
  const day = todayKey();
  const cleanPath = path.split('?')[0] || '/';

  stats.totalPageViews += 1;
  stats.pages[cleanPath] = (stats.pages[cleanPath] || 0) + 1;
  stats.viewsByDay[day] = (stats.viewsByDay[day] || 0) + 1;

  if (visitorId && !stats.uniqueVisitors.includes(visitorId)) {
    stats.uniqueVisitors.push(visitorId);
    if (stats.uniqueVisitors.length > 5000) {
      stats.uniqueVisitors = stats.uniqueVisitors.slice(-4000);
    }
  }

  stats.lastUpdated = new Date().toISOString();
  await saveData('stats', FILE, stats);
  return stats;
}

export async function trackWhatsAppClick(visitorId?: string) {
  const stats = await getStats();
  const day = todayKey();

  stats.totalWhatsAppClicks += 1;
  stats.whatsappByDay[day] = (stats.whatsappByDay[day] || 0) + 1;

  if (visitorId && !stats.uniqueVisitors.includes(visitorId)) {
    stats.uniqueVisitors.push(visitorId);
  }

  stats.lastUpdated = new Date().toISOString();
  await saveData('stats', FILE, stats);
  return stats;
}

export async function getStatsSummary() {
  const stats = await getStats();
  const topPages = Object.entries(stats.pages)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([path, views]) => ({ path, views }));

  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = d.toISOString().slice(0, 10);
    return {
      date: key,
      views: stats.viewsByDay[key] || 0,
      whatsapp: stats.whatsappByDay[key] || 0,
    };
  });

  return {
    totalPageViews: stats.totalPageViews,
    totalWhatsAppClicks: stats.totalWhatsAppClicks,
    uniqueVisitors: stats.uniqueVisitors.length,
    topPages,
    last7Days,
    lastUpdated: stats.lastUpdated,
  };
}
