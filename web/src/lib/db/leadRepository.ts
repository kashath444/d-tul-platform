import { FLAGS } from '../flags';
import { sql } from '@vercel/postgres';
import fs from 'fs';
import path from 'path';

export interface Lead {
  id: string; // The email used for identification
  organization?: string;
  firstSeen: string;
  lastActive: string;
}

const LOCAL_DB_PATH = path.join(process.cwd(), '.local_db.json');

function getLocalData() {
  if (!fs.existsSync(LOCAL_DB_PATH)) return { scans: [], interactions: [], leads: [] };
  return JSON.parse(fs.readFileSync(LOCAL_DB_PATH, 'utf-8'));
}

function saveLocalData(data: any) {
  fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(data, null, 2));
}

export const leadRepository = {
  async saveLead(email: string, organization?: string): Promise<Lead> {
    const lead: Lead = {
      id: email,
      organization: organization,
      firstSeen: new Date().toISOString(),
      lastActive: new Date().toISOString(),
    };

    // 1. Local Fallback / Mock
    if (!process.env.POSTGRES_URL || FLAGS.MOCK_DB_MODE) {
      const db = getLocalData();
      const existingIdx = db.leads.findIndex((l: any) => l.id === email);
      if (existingIdx >= 0) {
        db.leads[existingIdx] = { ...db.leads[existingIdx], organization, lastActive: lead.lastActive };
      } else {
        db.leads.push(lead);
      }
      saveLocalData(db);
      return lead;
    }

    // 2. Production: Vercel Postgres
    const { rows } = await sql`
      INSERT INTO leads (id, organization, last_active)
      VALUES (${email}, ${organization}, CURRENT_TIMESTAMP)
      ON CONFLICT (id) DO UPDATE SET
        organization = EXCLUDED.organization,
        last_active = EXCLUDED.last_active
      RETURNING id, organization, first_seen, last_active
    `;
    
    const row = rows[0];
    return {
      id: row.id,
      organization: row.organization,
      firstSeen: row.first_seen.toISOString(),
      lastActive: row.last_active.toISOString(),
    };
  },

  async getLead(email: string): Promise<Lead | null> {
    if (!process.env.POSTGRES_URL || FLAGS.MOCK_DB_MODE) {
      const db = getLocalData();
      return db.leads.find((l: any) => l.id === email) || null;
    }

    const { rows } = await sql`SELECT * FROM leads WHERE id = ${email}`;
    if (rows.length === 0) return null;
    
    const row = rows[0];
    return {
      id: row.id,
      organization: row.organization,
      firstSeen: row.first_seen.toISOString(),
      lastActive: row.last_active.toISOString(),
    };
  },

  async getAllLeads(): Promise<Lead[]> {
    if (!process.env.POSTGRES_URL || FLAGS.MOCK_DB_MODE) {
      const db = getLocalData();
      return db.leads;
    }

    const { rows } = await sql`SELECT * FROM leads ORDER BY last_active DESC`;
    return rows.map(row => ({
      id: row.id,
      organization: row.organization,
      firstSeen: row.first_seen.toISOString(),
      lastActive: row.last_active.toISOString(),
    }));
  }
};




