import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const usePg = Boolean(process.env.DATABASE_URL);

let sqliteDb = null;
let pgPool = null;

if (usePg) {
  pgPool = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_URL.includes('localhost')
      ? false
      : { rejectUnauthorized: false },
  });
} else {
  const dataDir = process.env.DATA_DIR || __dirname;
  fs.mkdirSync(dataDir, { recursive: true });
  sqliteDb = new DatabaseSync(path.join(dataDir, 'qinesys.db'));
}

function toPgSql(sql) {
  let idx = 0;
  return sql.replace(/\?/g, () => `$${++idx}`);
}

export async function dbAll(sql, params = []) {
  if (usePg) {
    const res = await pgPool.query(toPgSql(sql), params);
    return res.rows;
  }
  return sqliteDb.prepare(sql).all(...params);
}

export async function dbGet(sql, params = []) {
  if (usePg) {
    const res = await pgPool.query(toPgSql(sql), params);
    return res.rows[0];
  }
  return sqliteDb.prepare(sql).get(...params);
}

export async function dbRun(sql, params = []) {
  if (usePg) {
    const res = await pgPool.query(toPgSql(sql), params);
    return { changes: res.rowCount || 0 };
  }
  const info = sqliteDb.prepare(sql).run(...params);
  return { changes: info.changes || 0 };
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password, stored) {
  const [salt, hash] = stored.split(':');
  if (!salt || !hash) return false;
  const candidate = crypto.scryptSync(password, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(candidate, 'hex'));
}

export async function initDatabase() {
  const blobType = usePg ? 'BYTEA' : 'BLOB';
  const schemaStatements = [
    `CREATE TABLE IF NOT EXISTS admin_users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      password_hash TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS kv_collections (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS registrations (
      id TEXT PRIMARY KEY,
      reference_code TEXT UNIQUE NOT NULL,
      course_id TEXT NOT NULL,
      course_title TEXT NOT NULL,
      preferred_cohort TEXT NOT NULL,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      country TEXT NOT NULL,
      city TEXT NOT NULL,
      organization TEXT,
      education_level TEXT NOT NULL,
      field_of_study TEXT NOT NULL,
      institution TEXT,
      previous_experience TEXT NOT NULL,
      experience_level TEXT NOT NULL,
      motivation TEXT NOT NULL,
      expectations TEXT,
      discovery_source TEXT NOT NULL,
      additional_notes TEXT,
      consent_accepted INTEGER NOT NULL DEFAULT 1,
      payment_method TEXT NOT NULL,
      payment_reference TEXT,
      receipt_file_name TEXT,
      receipt_url TEXT,
      payment_verified INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL,
      admin_note TEXT,
      submitted_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS waitlist (
      id TEXT PRIMARY KEY,
      course_id TEXT NOT NULL,
      course_title TEXT NOT NULL,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      submitted_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS inquiries (
      id TEXT PRIMARY KEY,
      mode TEXT NOT NULL,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      organization TEXT,
      inquiry_type TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      project_name TEXT,
      timeline TEXT,
      budget TEXT,
      status TEXT NOT NULL,
      submitted_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS certificates (
      id TEXT PRIMARY KEY,
      certificate_id TEXT UNIQUE NOT NULL,
      student_name TEXT NOT NULL,
      course_title TEXT NOT NULL,
      certificate_type TEXT NOT NULL,
      issue_date TEXT NOT NULL,
      issuing_organization TEXT NOT NULL,
      authorized_signatory TEXT NOT NULL,
      status TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS newsletter (
      email TEXT PRIMARY KEY,
      subscribed_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS stored_files (
      filename TEXT PRIMARY KEY,
      mimetype TEXT NOT NULL,
      data ${blobType} NOT NULL,
      created_at TEXT NOT NULL
    )`,
  ];

  for (const stmt of schemaStatements) {
    await dbRun(stmt);
  }

  // Safe migration for existing DBs
  try {
    await dbRun('ALTER TABLE registrations ADD COLUMN admin_note TEXT');
  } catch {
    // Column already exists
  }

  // Sync primary admin user from environment variables (or default)
  const targetEmail = (process.env.ADMIN_EMAIL || 'admin@qinesystems.com').trim();
  const targetPassword = (process.env.ADMIN_PASSWORD || 'QineAdmin2026!').trim();
  await dbRun(
    `INSERT INTO admin_users (id, email, name, role, password_hash)
     VALUES ('adm-1', ?, 'QineSystems Administrator', 'Super Admin', ?)
     ON CONFLICT(id) DO UPDATE SET
       email = excluded.email,
       password_hash = excluded.password_hash`,
    [targetEmail, hashPassword(targetPassword)]
  );
  console.log(
    `Database ready (${usePg ? 'PostgreSQL' : 'SQLite'}) · Admin: ${targetEmail} (ADMIN_EMAIL set: ${Boolean(process.env.ADMIN_EMAIL)}, ADMIN_PASSWORD set: ${Boolean(process.env.ADMIN_PASSWORD)})`
  );

  // Seed initial certificates if empty
  const certCountRow = await dbGet('SELECT COUNT(*) AS count FROM certificates');
  if (Number(certCountRow?.count || 0) === 0) {
    const insertCertSql = `
      INSERT INTO certificates (id, certificate_id, student_name, course_title, certificate_type, issue_date, issuing_organization, authorized_signatory, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    await dbRun(insertCertSql, ['cert-1', 'QSA-2026-FE-001', 'Bereket Hailu', 'Frontend Development', 'Certificate of Completion', '2026-10-20', 'QineSystems Academy', 'Dawit Mekonnen · Academy Director', 'VALID']);
    await dbRun(insertCertSql, ['cert-2', 'QSA-2026-FE-002', 'Rahel Tesfaye', 'Frontend Development', 'Certificate of Completion with Distinction', '2026-10-20', 'QineSystems Academy', 'Dawit Mekonnen · Academy Director', 'VALID']);
    await dbRun(insertCertSql, ['cert-3', 'QSA-2026-FE-000', 'Test Revoked Record', 'Frontend Development', 'Certificate of Completion', '2026-09-01', 'QineSystems Academy', 'Dawit Mekonnen · Academy Director', 'REVOKED']);
  }

  // Seed sample registration if empty
  const regCountRow = await dbGet('SELECT COUNT(*) AS count FROM registrations');
  if (Number(regCountRow?.count || 0) === 0) {
    await dbRun(
      `INSERT INTO registrations (
        id, reference_code, course_id, course_title, preferred_cohort,
        full_name, email, phone, country, city, organization,
        education_level, field_of_study, institution, previous_experience,
        experience_level, motivation, expectations, discovery_source,
        additional_notes, consent_accepted, payment_method, payment_reference,
        receipt_file_name, receipt_url, payment_verified, status, submitted_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        'reg-demo-1', 'QSA-APP-2026-101', 'crs-frontend', 'Frontend Development', 'Frontend Cohort 01 · Winter 2026',
        'Samuel Girma', 'samuel.girma@example.com', '+251 911 234 567', 'Ethiopia', 'Addis Ababa', null,
        'Bachelor Degree', 'Information Systems', null, 'Self-study basics',
        'Beginner', 'Building production web interfaces and mastering Git workflows.', 'Hands-on portfolio projects and live code reviews.', 'LinkedIn',
        null, 1, 'Bank Transfer (CBE)', 'TXN-894210',
        'cbe-receipt-894210.pdf', null, 1, 'Enrollment Confirmed', '2026-11-24',
      ]
    );
  }

  // Seed sample waitlist if empty
  const wlCountRow = await dbGet('SELECT COUNT(*) AS count FROM waitlist');
  if (Number(wlCountRow?.count || 0) === 0) {
    await dbRun(
      'INSERT INTO waitlist (id, course_id, course_title, full_name, email, phone, submitted_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
      ['wl-demo-1', 'crs-backend', 'Backend Development', 'Lidya Solomon', 'lidya.s@example.com', '+251 912 889 900', '2026-11-25']
    );
  }

  // Seed sample inquiry if empty
  const inqCountRow = await dbGet('SELECT COUNT(*) AS count FROM inquiries');
  if (Number(inqCountRow?.count || 0) === 0) {
    await dbRun(
      `INSERT INTO inquiries (id, mode, full_name, email, phone, organization, inquiry_type, subject, message, project_name, timeline, budget, status, submitted_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        'inq-demo-1', 'Project', 'Meridian Logistics', 'ops@meridian.example.com', null,
        'Meridian Logistics', 'Software Development', 'Custom Fleet Dispatch Portal',
        'Looking for a web-based dispatch and client tracking portal.',
        'Meridian Dispatch v2', '3–4 Months', '$10,000 – $25,000', 'New', '2026-11-25',
      ]
    );
  }
}

export async function getKv(key, fallback = null) {
  const row = await dbGet('SELECT value FROM kv_collections WHERE key = ?', [key]);
  if (!row) return fallback;
  try {
    return JSON.parse(row.value);
  } catch {
    return fallback;
  }
}

export async function setKv(key, value) {
  await dbRun(
    'INSERT INTO kv_collections (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
    [key, JSON.stringify(value)]
  );
}

export async function saveStoredFile(filename, mimetype, buffer) {
  await dbRun(
    'INSERT INTO stored_files (filename, mimetype, data, created_at) VALUES (?, ?, ?, ?) ON CONFLICT(filename) DO UPDATE SET data = excluded.data, mimetype = excluded.mimetype',
    [filename, mimetype, buffer, new Date().toISOString()]
  );
}

export async function getStoredFile(filename) {
  return dbGet('SELECT mimetype, data FROM stored_files WHERE filename = ?', [filename]);
}
