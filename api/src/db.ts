import { Collection, Db, MongoClient } from 'mongodb';

export interface RecordDocument {
  activity: string;
  quantity: number;
  eventTimestamp: Date;
  registeredAt: Date;
}

const DEFAULT_DB_NAME = 'tracker';
let clientPromise: Promise<MongoClient> | undefined;

function getClient(): Promise<MongoClient> {
  if (!clientPromise) {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      return Promise.reject(new Error('MONGODB_URI is not configured'));
    }
    clientPromise = new MongoClient(uri).connect().catch(err => {
      clientPromise = undefined;
      throw err;
    });
  }
  return clientPromise;
}

export async function getDb(): Promise<Db> {
  const client = await getClient();
  return client.db(DEFAULT_DB_NAME);
}

export async function getRecordsCollection(): Promise<Collection<RecordDocument>> {
  const db = await getDb();
  return db.collection<RecordDocument>('records');
}
