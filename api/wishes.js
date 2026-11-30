/**
 * api/wishes.js — Vercel Serverless Function (Node.js ESM)
 * Mengelola GET & POST harapan pada MongoDB Atlas (database: birthday_app, collection: wishes)
 * Menggunakan connection caching untuk efisiensi kuota Free Tier.
 */
import { MongoClient } from 'mongodb';

const DB_NAME = 'birthday_app';
const COLLECTION_NAME = 'wishes';

// Cache koneksi antar-invocation serverless
let cachedClient = null;
let cachedDb = null;

async function connectToDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI environment variable is not configured.');
  }

  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  const client = new MongoClient(uri, {
    maxPoolSize: 5,
    serverSelectionTimeoutMS: 5000,
  });

  await client.connect();
  const db = client.db(DB_NAME);

  cachedClient = client;
  cachedDb = db;

  return { client, db };
}

export default async function handler(req, res) {
  // Hanya izinkan GET dan POST
  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { db } = await connectToDatabase();
    const collection = db.collection(COLLECTION_NAME);

    if (req.method === 'GET') {
      const wishes = await collection
        .find({})
        .sort({ createdAt: -1 })
        .limit(20)
        .toArray();

      return res.status(200).json({ data: wishes });
    }

    if (req.method === 'POST') {
      const body =
        typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};

      const rawWishText = typeof body.wishText === 'string' ? body.wishText : '';
      const wishText = rawWishText.trim();

      if (!wishText) {
        return res.status(400).json({
          error: 'Teks harapan (wishText) tidak boleh kosong.',
        });
      }

      if (wishText.length > 240) {
        return res.status(400).json({
          error: 'Teks harapan maksimal 240 karakter.',
        });
      }

      const recipientName =
        typeof body.recipientName === 'string' && body.recipientName.trim()
          ? body.recipientName.trim().slice(0, 80)
          : 'Sahabat';

      const newWish = {
        recipientName,
        wishText,
        createdAt: new Date(),
      };

      const result = await collection.insertOne(newWish);

      return res.status(201).json({
        data: {
          _id: result.insertedId,
          ...newWish,
        },
      });
    }
  } catch (err) {
    console.error('[api/wishes] Error:', err?.message || err);
    return res.status(500).json({
      error: 'Terjadi kesalahan saat memproses data harapan.',
    });
  }
}
