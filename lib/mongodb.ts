import { MongoClient, type Collection, type Db, type ObjectId } from "mongodb";

// Server-only. Giữ 1 MongoClient cho mỗi instance (dev hot-reload và serverless trên Vercel)
// để không mở kết nối mới ở mỗi request.
const globalForMongo = globalThis as unknown as {
  mongoClientPromise?: Promise<MongoClient>;
  mongoIndexesReady?: Promise<unknown>;
  mongoPostIndexesReady?: Promise<unknown>;
};

export type PostTranslation = {
  title: string;
  summary: string;
  body: string[];
};

export type PostDoc = {
  _id?: ObjectId;
  slug: string;
  /** YYYY-MM-DD */
  date: string;
  tags: string[];
  published: boolean;
  /** URL ảnh bìa (Vercel Blob hoặc URL https bất kỳ). Thiếu hoặc null = không có ảnh. */
  cover?: string | null;
  vi: PostTranslation;
  /** Bản tiếng Anh không bắt buộc: thiếu thì bài chỉ hiện ở /vi. */
  en: PostTranslation | null;
  createdAt: Date;
  updatedAt: Date;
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

export async function getPostsCollection(): Promise<Collection<PostDoc> | null> {
  const db = await getDb();
  if (!db) return null;

  const collection = db.collection<PostDoc>("posts");
  globalForMongo.mongoPostIndexesReady ??= Promise.all([
    collection.createIndex({ slug: 1 }, { unique: true }),
    collection.createIndex({ published: 1, date: -1 }),
  ]).catch(() => {
    globalForMongo.mongoPostIndexesReady = undefined;
  });
  await globalForMongo.mongoPostIndexesReady;

  return collection;
}
