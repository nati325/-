import { loadJson, saveJson } from './kvStore';
import {
  getArticlesCollection,
  getStatsCollection,
  isMongoEnabled,
} from './mongo';

export async function loadData<T>(
  key: 'articles' | 'stats',
  filename: string,
  fallback: T
): Promise<T> {
  if (isMongoEnabled()) {
    try {
      if (key === 'articles') {
        const col = await getArticlesCollection();
        const docs = await col.find({}).toArray();
        if (!docs.length) {
          const seed = fallback as unknown[];
          if (Array.isArray(seed) && seed.length) {
            await col.insertMany(seed.map((a) => ({ ...(a as object) })));
          }
          return fallback;
        }
        return docs.map(({ _id, ...rest }) => rest) as T;
      }

      const col = await getStatsCollection();
      const byKey = await col.findOne({ key: 'main' });
      if (!byKey) {
        await col.updateOne(
          { key: 'main' },
          { $set: { key: 'main', ...(fallback as object) } },
          { upsert: true }
        );
        return fallback;
      }
      const { _id, key: _k, ...rest } = byKey as Record<string, unknown>;
      return rest as T;
    } catch (err) {
      console.error('[dataStore] Mongo load failed, using fallback:', err);
      return fallback;
    }
  }

  return loadJson(key, filename, fallback);
}

export async function saveData(
  key: 'articles' | 'stats',
  filename: string,
  data: unknown
): Promise<void> {
  if (isMongoEnabled()) {
    try {
      if (key === 'articles') {
        const col = await getArticlesCollection();
        const articles = data as Array<{ slug: string }>;
        const slugs = articles.map((a) => a.slug);
        await col.deleteMany({ slug: { $nin: slugs } });
        for (const article of articles) {
          await col.updateOne(
            { slug: article.slug },
            { $set: article },
            { upsert: true }
          );
        }
        return;
      }

      const col = await getStatsCollection();
      await col.updateOne(
        { key: 'main' },
        { $set: { key: 'main', ...(data as object) } },
        { upsert: true }
      );
      return;
    } catch (err) {
      console.error('[dataStore] Mongo save failed:', err);
      throw err;
    }
  }

  await saveJson(key, filename, data);
}
