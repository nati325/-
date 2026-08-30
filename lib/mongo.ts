import { MongoClient, Db, Binary, ObjectId } from 'mongodb';

const uri = process.env.MONGODB_URI || '';

let clientPromise: Promise<MongoClient> | null = null;

export function isMongoEnabled() {
  return Boolean(uri);
}

function getClientPromise() {
  if (!uri) {
    throw new Error('MONGODB_URI is not set');
  }
  if (!clientPromise) {
    const client = new MongoClient(uri);
    clientPromise = client.connect();
  }
  return clientPromise;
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
