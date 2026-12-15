import db from "~/lib/db";
import { sql } from "drizzle-orm";
import type { B2bHiringInput } from "~/lib/b2b-hiring";

/**
 * B2B HIRING LIST (15 Dec 2026): companies on the waitlist at /b2b/hiring.
 *
 * Same lazy ensureTable as sensei-demo.server.ts and consultation.server.ts (this site runs no migrations). One row
 * per work email: a company that fills the form again updates its row instead of counting twice.
 */

let tableCreated = false;

async function ensureTable() {
  if (tableCreated) return;
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS b2b_hiring_waitlist (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      title TEXT NOT NULL,
      work_email TEXT NOT NULL,
      website TEXT NOT NULL,
      company_size TEXT NOT NULL,
      roles JSONB NOT NULL DEFAULT '[]'::jsonb,
      levels JSONB NOT NULL DEFAULT '[]'::jsonb,
      hires_per_year TEXT NOT NULL,
      locations JSONB NOT NULL DEFAULT '[]'::jsonb,
      other_city TEXT,
      next_hire TEXT NOT NULL,
      consent BOOLEAN NOT NULL DEFAULT FALSE,
      source TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
  await db.execute(sql`
    CREATE UNIQUE INDEX IF NOT EXISTS uq_b2b_hiring_waitlist_email ON b2b_hiring_waitlist (work_email)
  `);
  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS idx_b2b_hiring_waitlist_created_at ON b2b_hiring_waitlist (created_at DESC)
  `);
  tableCreated = true;
}

export async function saveB2bHiring(p: B2bHiringInput, source: string) {
  await ensureTable();
  await db.execute(sql`
    INSERT INTO b2b_hiring_waitlist
      (name, title, work_email, website, company_size, roles, levels, hires_per_year, locations, other_city,
       next_hire, consent, source)
    VALUES (
      ${p.name}, ${p.title}, ${p.workEmail}, ${p.website}, ${p.companySize},
      ${JSON.stringify(p.roles)}::jsonb, ${JSON.stringify(p.levels)}::jsonb, ${p.hiresPerYear},
      ${JSON.stringify(p.locations)}::jsonb, ${p.otherCity || null},
      ${p.nextHire}, ${p.consent}, ${source}
    )
    ON CONFLICT (work_email) DO UPDATE SET
      name = EXCLUDED.name, title = EXCLUDED.title, website = EXCLUDED.website,
      company_size = EXCLUDED.company_size, roles = EXCLUDED.roles, levels = EXCLUDED.levels,
      hires_per_year = EXCLUDED.hires_per_year, locations = EXCLUDED.locations, other_city = EXCLUDED.other_city,
      next_hire = EXCLUDED.next_hire, consent = EXCLUDED.consent, source = EXCLUDED.source, updated_at = NOW()
  `);
}
