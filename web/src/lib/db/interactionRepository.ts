import { FLAGS } from '../flags';
import { sql } from '@vercel/postgres';
import fs from 'fs';
import path from 'path';

export interface InteractionEvent {
  id: string;
  sid: string;
  ev: string;
  ts: number;
  url: string;
  el?: string;
  uid?: string;
  userId?: string; // Auth.js UUID
  meta?: Record<string, unknown>;
}

const LOCAL_DB_PATH = path.join(process.cwd(), '.local_db.json');

function getLocalData() {
  if (!fs.existsSync(LOCAL_DB_PATH)) return { scans: [], interactions: [], leads: [] };
  return JSON.parse(fs.readFileSync(LOCAL_DB_PATH, 'utf-8'));
}

function saveLocalData(data: any) {
  fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(data, null, 2));
}

export const interactionRepository = {
  async saveEvents(events: InteractionEvent[]): Promise<void> {
    // 1. Local Fallback / Mock
    if (!process.env.POSTGRES_URL || FLAGS.MOCK_DB_MODE) {
      const db = getLocalData();
      db.interactions.push(...events);
      saveLocalData(db);
      return;
    }

    // 2. Production: Vercel Postgres — Hybrid JSONB Batch
    await Promise.all(events.map(event => sql`
      INSERT INTO interactions (sid, ev, ts, url, el, uid, user_id, meta)
      VALUES (${event.sid}, ${event.ev}, ${event.ts}, ${event.url}, ${event.el}, ${event.uid}, ${event.userId}, ${JSON.stringify(event.meta)})
    `));
  },

  async getEventsBySession(sid: string): Promise<InteractionEvent[]> {
    if (!process.env.POSTGRES_URL || FLAGS.MOCK_DB_MODE) {
      const db = getLocalData();
      return db.interactions.filter((e: any) => e.sid === sid);
    }

    const { rows } = await sql`SELECT * FROM interactions WHERE sid = ${sid} ORDER BY ts ASC`;
    return rows.map(r => ({
      id: r.id,
      sid: r.sid,
      ev: r.ev,
      ts: Number(r.ts),
      url: r.url,
      el: r.el,
      uid: r.uid,
      userId: r.user_id,
      meta: r.meta as Record<string, unknown>
    }));
  },

  async getEventsByUser(uid: string): Promise<InteractionEvent[]> {
    if (!process.env.POSTGRES_URL || FLAGS.MOCK_DB_MODE) {
      const db = getLocalData();
      return db.interactions.filter((e: any) => e.uid === uid);
    }

    const { rows } = await sql`
      SELECT * FROM interactions 
      WHERE uid = ${uid} 
      ORDER BY ts ASC
    `;
    return rows.map(r => ({
      id: r.id,
      sid: r.sid,
      ev: r.ev,
      ts: Number(r.ts),
      url: r.url,
      el: r.el,
      uid: r.uid,
      userId: r.user_id,
      meta: r.meta as Record<string, unknown>
    }));
  },

  async getAll(): Promise<InteractionEvent[]> {
    if (!process.env.POSTGRES_URL || FLAGS.MOCK_DB_MODE) {
      const db = getLocalData();
      return db.interactions;
    }

    const { rows } = await sql`SELECT * FROM interactions ORDER BY timestamp DESC`;
    return rows.map(r => ({
      id: r.id,
      sid: r.sid,
      ev: r.ev,
      ts: Number(r.ts),
      url: r.url,
      el: r.el,
      uid: r.uid,
      userId: r.user_id,
      meta: r.meta as Record<string, unknown>
    }));
  }
};

