import { MongoClient, type Collection, type Db } from "mongodb";

// Server-only. Giữ 1 MongoClient cho mỗi instance (dev hot-reload và serverless trên Vercel)
// để không mở kết nối mới ở mỗi request.
const globalForMongo = globalThis as unknown as {
  mongoClientPromise?: Promise<MongoClient>;
  mongoIndexesReady?: Promise<unknown>;
};

export type ContactMessageDoc = {
  name: string;
  email: string;
  message: string;
  mailSent: boolean;
  createdAt: Date;
};

export async function getDb(): Promise<Db | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (!globalForMongo.mongoClientPromise) {
    globalForMongo.mongoClientPromise = new MongoClient(uri, {
      appName: "devprofile",
      maxPoolSize: 5,
      serverSelectionTimeoutMS: 5000,
    })
      .connect()
      .catch((error) => {
        // Không cache promise lỗi, để request sau thử kết nối lại.
        globalForMongo.mongoClientPromise = undefined;
        throw error;
      });
  }

  const client = await globalForMongo.mongoClientPromise;
  return client.db(process.env.MONGODB_DB || "devprofile");
}

export async function getContactMessages(): Promise<Collection<ContactMessageDoc> | null> {
  const db = await getDb();
  if (!db) return null;

  const collection = db.collection<ContactMessageDoc>("contact_messages");
  globalForMongo.mongoIndexesReady ??= collection
    .createIndex({ email: 1, createdAt: -1 })
    .catch(() => {
      globalForMongo.mongoIndexesReady = undefined;
    });
  await globalForMongo.mongoIndexesReady;

  return collection;
}
