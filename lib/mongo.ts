import { MongoClient, Db, Binary, ObjectId } from 'mongodb';

const uri = process.env.MONGODB_URI || '';

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

export function isMongoEnabled() {
  return Boolean(uri);
}

function getClientPromise() {
  if (!uri) {
    throw new Error('MONGODB_URI is not set');
  }

  if (!global._mongoClientPromise) {
    const client = new MongoClient(uri, {
      // Avoid IPv6 / dual-stack TLS handshake failures on some serverless hosts (Vercel)
      autoSelectFamily: false,
      maxPoolSize: 1,
      minPoolSize: 0,
      serverSelectionTimeoutMS: 8000,
      connectTimeoutMS: 8000,
      socketTimeoutMS: 20000,
      maxIdleTimeMS: 10000,
    });
    global._mongoClientPromise = client.connect();
  }

  return global._mongoClientPromise;
}

export async function getDb(): Promise<Db> {
  const client = await getClientPromise();
  return client.db(process.env.MONGODB_DB || 'idan_website');
}

export async function getArticlesCollection() {
  const db = await getDb();
  const col = db.collection('articles');
  await col.createIndex({ slug: 1 }, { unique: true });
  return col;
}

export async function getStatsCollection() {
  const db = await getDb();
  return db.collection('stats');
}

export async function getMediaCollection() {
  const db = await getDb();
  return db.collection('media');
}

export { Binary, ObjectId };
