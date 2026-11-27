import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = process.env.DATA_DIR || __dirname;
fs.mkdirSync(dataDir, { recursive: true });
const dbPath = path.join(dataDir, 'qinesys.db');

export const db = new DatabaseSync(dbPath);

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

export function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      password_hash TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS kv_collections (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS registrations (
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
    );

    CREATE TABLE IF NOT EXISTS waitlist (
      id TEXT PRIMARY KEY,
      course_id TEXT NOT NULL,
      course_title TEXT NOT NULL,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      submitted_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS inquiries (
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
    );

    CREATE TABLE IF NOT EXISTS certificates (
      id TEXT PRIMARY KEY,
      certificate_id TEXT UNIQUE NOT NULL,
      student_name TEXT NOT NULL,
      course_title TEXT NOT NULL,
      certificate_type TEXT NOT NULL,
      issue_date TEXT NOT NULL,
      issuing_organization TEXT NOT NULL,
      authorized_signatory TEXT NOT NULL,
      status TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS newsletter (
      email TEXT PRIMARY KEY,
      subscribed_at TEXT NOT NULL
    );
  `);

  // Safe migration for existing DBs
  try {
    db.exec('ALTER TABLE registrations ADD COLUMN admin_note TEXT');
  } catch {
    // Column already exists
  }

  // Sync primary admin user from environment variables (or seed default if none exists)
  const adminCount = db.prepare('SELECT COUNT(*) AS count FROM admin_users').get().count;
  const envEmail = process.env.ADMIN_EMAIL;
  const envPassword = process.env.ADMIN_PASSWORD;
  if (envEmail && envPassword) {
    db.prepare(`
      INSERT INTO admin_users (id, email, name, role, password_hash)
      VALUES ('adm-1', ?, 'QineSystems Administrator', 'Super Admin', ?)
      ON CONFLICT(id) DO UPDATE SET
        email = excluded.email,
        password_hash = excluded.password_hash
    `).run(envEmail.trim(), hashPassword(envPassword));
  } else if (adminCount === 0) {
    db.prepare(
      'INSERT INTO admin_users (id, email, name, role, password_hash) VALUES (?, ?, ?, ?, ?)'
    ).run(
      'adm-1',
      envEmail || 'admin@qinesystems.com',
      'QineSystems Administrator',
      'Super Admin',
      hashPassword(envPassword || 'QineAdmin2026!')
    );
  }

  // Seed initial certificates if empty
  const certCount = db.prepare('SELECT COUNT(*) AS count FROM certificates').get().count;
  if (certCount === 0) {
    const insertCert = db.prepare(`
      INSERT INTO certificates (id, certificate_id, student_name, course_title, certificate_type, issue_date, issuing_organization, authorized_signatory, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insertCert.run('cert-1', 'QSA-2026-FE-001', 'Bereket Hailu', 'Frontend Development', 'Certificate of Completion', '2026-10-20', 'QineSystems Academy', 'Dawit Mekonnen · Academy Director', 'VALID');
    insertCert.run('cert-2', 'QSA-2026-FE-002', 'Rahel Tesfaye', 'Frontend Development', 'Certificate of Completion with Distinction', '2026-10-20', 'QineSystems Academy', 'Dawit Mekonnen · Academy Director', 'VALID');
    insertCert.run('cert-3', 'QSA-2026-FE-000', 'Test Revoked Record', 'Frontend Development', 'Certificate of Completion', '2026-09-01', 'QineSystems Academy', 'Dawit Mekonnen · Academy Director', 'REVOKED');
  }

  // Seed sample registration if empty
  const regCount = db.prepare('SELECT COUNT(*) AS count FROM registrations').get().count;
  if (regCount === 0) {
    db.prepare(`
      INSERT INTO registrations (
        id, reference_code, course_id, course_title, preferred_cohort,
        full_name, email, phone, country, city, organization,
        education_level, field_of_study, institution, previous_experience,
        experience_level, motivation, expectations, discovery_source,
        additional_notes, consent_accepted, payment_method, payment_reference,
        receipt_file_name, receipt_url, payment_verified, status, submitted_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      'reg-demo-1', 'QSA-APP-2026-101', 'crs-frontend', 'Frontend Development', 'Frontend Cohort 01 · Winter 2026',
      'Samuel Girma', 'samuel.girma@example.com', '+251 911 234 567', 'Ethiopia', 'Addis Ababa', null,
      'Bachelor Degree', 'Information Systems', null, 'Self-study basics',
      'Beginner', 'Building production web interfaces and mastering Git workflows.', 'Hands-on portfolio projects and live code reviews.', 'LinkedIn',
      null, 1, 'Bank Transfer (CBE)', 'TXN-894210',
      'cbe-receipt-894210.pdf', null, 1, 'Enrollment Confirmed', '2026-11-24'
    );
  }

  // Seed sample waitlist if empty
  const wlCount = db.prepare('SELECT COUNT(*) AS count FROM waitlist').get().count;
  if (wlCount === 0) {
    db.prepare(
      'INSERT INTO waitlist (id, course_id, course_title, full_name, email, phone, submitted_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
    ).run('wl-demo-1', 'crs-backend', 'Backend Development', 'Lidya Solomon', 'lidya.s@example.com', '+251 912 889 900', '2026-11-25');
  }

  // Seed sample inquiry if empty
  const inqCount = db.prepare('SELECT COUNT(*) AS count FROM inquiries').get().count;
  if (inqCount === 0) {
    db.prepare(`
      INSERT INTO inquiries (id, mode, full_name, email, phone, organization, inquiry_type, subject, message, project_name, timeline, budget, status, submitted_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      'inq-demo-1', 'Project', 'Meridian Logistics', 'ops@meridian.example.com', null,
      'Meridian Logistics', 'Software Development', 'Custom Fleet Dispatch Portal',
      'Looking for a web-based dispatch and client tracking portal.',
      'Meridian Dispatch v2', '3–4 Months', '$10,000 – $25,000', 'New', '2026-11-25'
    );
  }
}

export function getKv(key, fallback = null) {
  const row = db.prepare('SELECT value FROM kv_collections WHERE key = ?').get(key);
  if (!row) return fallback;
  try {
    return JSON.parse(row.value);
  } catch {
    return fallback;
  }
}

export function setKv(key, value) {
  db.prepare(
    'INSERT INTO kv_collections (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value'
  ).run(key, JSON.stringify(value));
}
