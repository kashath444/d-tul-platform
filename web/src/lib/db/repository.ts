import { FLAGS } from '../flags';
import { sql } from '@vercel/postgres';
import fs from 'fs';
import path from 'path';
import crypto from 'node:crypto';

export interface ScanResultRow {
  id: string;
  url: string;
  score: number;
  exposure: number;
  instrument: string;
  timestamp: string;
  uid?: string;
  userId?: string; // Auth.js UUID
  data: Record<string, unknown>; // The "JS Mapping"
}

const LOCAL_DB_PATH = path.join(process.cwd(), '.local_db.json');

function getLocalData() {
  if (!fs.existsSync(LOCAL_DB_PATH)) return { scans: [], interactions: [], leads: [] };
  return JSON.parse(fs.readFileSync(LOCAL_DB_PATH, 'utf-8'));
}

function saveLocalData(data: any) {
  fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(data, null, 2));
}

export const repository = {
  async saveScanResult(result: Omit<ScanResultRow, 'id' | 'timestamp'>): Promise<ScanResultRow> {
    if (FLAGS.FORCE_CRASH_MODE) {
      throw new Error("Simulated database crash via feature flag.");
    }

    const newRecord: ScanResultRow = {
      ...result,
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
    };

    // 1. Local Fallback / Mock
    if (!process.env.POSTGRES_URL || FLAGS.MOCK_DB_MODE) {
      const db = getLocalData();
      db.scans.push(newRecord);
      saveLocalData(db);
      return newRecord;
    }

    // 2. Production: Vercel Postgres — Hybrid JSONB
    const { rows } = await sql`
      INSERT INTO scans (url, score, exposure, instrument, uid, user_id, data)
      VALUES (${result.url}, ${result.score}, ${result.exposure}, ${result.instrument}, ${result.uid}, ${result.userId}, ${JSON.stringify(result.data)})
      RETURNING id, url, score, exposure, instrument, timestamp, uid, user_id, data
    `;
    
    const row = rows[0];
    return {
      id: row.id,
      url: row.url,
      score: row.score,
      exposure: Number(row.exposure),
      instrument: row.instrument,
      timestamp: row.timestamp.toISOString(),
      uid: row.uid,
      userId: row.user_id,
      data: row.data as Record<string, unknown>
    };
  },

  async getScanResult(id: string): Promise<ScanResultRow | null> {
    if (!process.env.POSTGRES_URL || FLAGS.MOCK_DB_MODE) {
      const db = getLocalData();
      return db.scans.find((s: any) => s.id === id) || null;
    }

    const { rows } = await sql`SELECT * FROM scans WHERE id = ${id}`;
    if (rows.length === 0) return null;
    
    const row = rows[0];
    return {
      id: row.id,
      url: row.url,
      score: row.score,
      exposure: Number(row.exposure),
      instrument: row.instrument,
      timestamp: row.timestamp.toISOString(),
      uid: row.uid,
      userId: row.user_id,
      data: row.data as Record<string, unknown>
    };
  },

  async getScanResultsByLead(uid: string): Promise<ScanResultRow[]> {
    if (!process.env.POSTGRES_URL || FLAGS.MOCK_DB_MODE) {
      const db = getLocalData();
      return db.scans.filter((s: any) => s.uid === uid);
    }

    const { rows } = await sql`SELECT * FROM scans WHERE uid = ${uid} ORDER BY timestamp DESC`;
    return rows.map(row => ({
      id: row.id,
      url: row.url,
      score: row.score,
      exposure: Number(row.exposure),
      instrument: row.instrument,
      timestamp: row.timestamp.toISOString(),
      uid: row.uid,
      userId: row.user_id,
      data: row.data as Record<string, unknown>
    }));
  },

  async getScanResultsByUser(userId: string): Promise<ScanResultRow[]> {
    if (!process.env.POSTGRES_URL || FLAGS.MOCK_DB_MODE) {
      const db = getLocalData();
      return db.scans.filter((s: any) => s.userId === userId);
    }

    const { rows } = await sql`SELECT * FROM scans WHERE user_id = ${userId} ORDER BY timestamp DESC`;
    return rows.map(row => ({
      id: row.id,
      url: row.url,
      score: row.score,
      exposure: Number(row.exposure),
      instrument: row.instrument,
      timestamp: row.timestamp.toISOString(),
      uid: row.uid,
      userId: row.user_id,
      data: row.data as Record<string, unknown>
    }));
  },

  async getAll(): Promise<ScanResultRow[]> {
    if (!process.env.POSTGRES_URL || FLAGS.MOCK_DB_MODE) {
      const db = getLocalData();
      return db.scans;
    }

    const { rows } = await sql`SELECT * FROM scans ORDER BY timestamp DESC`;
    return rows.map(row => ({
      id: row.id,
      url: row.url,
      score: row.score,
      exposure: Number(row.exposure),
      instrument: row.instrument,
      timestamp: row.timestamp.toISOString(),
      uid: row.uid,
      userId: row.user_id,
      data: row.data as Record<string, unknown>
    }));
  }
};
