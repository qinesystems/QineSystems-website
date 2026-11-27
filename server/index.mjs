import express from 'express';
import multer from 'multer';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { db, initDatabase, verifyPassword, getKv, setKv } from './db.mjs';
import {
  getTelegramBotInfo,
  getTelegramChatId,
  setTelegramChatId,
  detectRecentChats,
  sendTelegramNotification,
  sendTelegramDocument,
  escapeHtml,
} from './telegram.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = process.env.DATA_DIR || __dirname;
const uploadsDir = path.join(dataDir, 'uploads');
fs.mkdirSync(uploadsDir, { recursive: true });

initDatabase();

const app = express();
const PORT = Number(process.env.PORT || 4000);
const TOKEN_SECRET = process.env.AUTH_SECRET || 'qinesystems-dev-secret-change-in-prod';

app.use(express.json({ limit: '5mb' }));
app.use('/uploads', express.static(uploadsDir));

// Multer storage for payment receipts
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
    cb(null, `${Date.now()}-${safeName}`);
  },
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

// Token helpers
function signToken(payload) {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(data).digest('base64url');
  return `${data}.${sig}`;
}

function verifyToken(token) {
  if (!token || !token.includes('.')) return null;
  const [data, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', TOKEN_SECRET).update(data).digest('base64url');
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const parsed = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
    if (parsed.exp && Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

function requireAdmin(req, res, next) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  const user = verifyToken(token);
  if (!user) {
    return res.status(401).json({ error: 'Unauthorized. Please sign in as an administrator.' });
  }
  req.adminUser = user;
  next();
}

// Row mappers
function mapRegistration(r) {
  return {
    id: r.id,
    referenceCode: r.reference_code,
    courseId: r.course_id,
    courseTitle: r.course_title,
    preferredCohort: r.preferred_cohort,
    fullName: r.full_name,
    email: r.email,
    phone: r.phone,
    country: r.country,
    city: r.city,
    organization: r.organization || undefined,
    educationLevel: r.education_level,
    fieldOfStudy: r.field_of_study,
    institution: r.institution || undefined,
    previousExperience: r.previous_experience,
    experienceLevel: r.experience_level,
    motivation: r.motivation,
    expectations: r.expectations || '',
    discoverySource: r.discovery_source,
    additionalNotes: r.additional_notes || undefined,
    consentAccepted: Boolean(r.consent_accepted),
    paymentMethod: r.payment_method,
    paymentReference: r.payment_reference || '',
    receiptFileName: r.receipt_file_name || undefined,
    receiptUrl: r.receipt_url || undefined,
    paymentVerified: Boolean(r.payment_verified),
    status: r.status,
    adminNote: r.admin_note || '',
    submittedAt: r.submitted_at,
  };
}

function mapCertificate(c) {
  return {
    id: c.id,
    certificateId: c.certificate_id,
    studentName: c.student_name,
    courseTitle: c.course_title,
    certificateType: c.certificate_type,
    issueDate: c.issue_date,
    issuingOrganization: c.issuing_organization,
    authorizedSignatory: c.authorized_signatory,
    status: c.status,
  };
}

function mapInquiry(i) {
  return {
    id: i.id,
    mode: i.mode,
    fullName: i.full_name,
    email: i.email,
    phone: i.phone || undefined,
    organization: i.organization || undefined,
    inquiryType: i.inquiry_type,
    subject: i.subject,
    message: i.message,
    projectName: i.project_name || undefined,
    timeline: i.timeline || undefined,
    budget: i.budget || undefined,
    status: i.status,
    submittedAt: i.submitted_at,
  };
}

function mapWaitlist(w) {
  return {
    id: w.id,
    courseId: w.course_id,
    courseTitle: w.course_title,
    fullName: w.full_name,
    email: w.email,
    phone: w.phone || undefined,
    submittedAt: w.submitted_at,
  };
}

// ==================== HEALTH & AUTH ====================
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'qinesystems-api' });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }
  const user = db.prepare('SELECT * FROM admin_users WHERE lower(email) = lower(?)').get(email.trim());
  if (!user || !verifyPassword(password, user.password_hash)) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }
  const token = signToken({
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  });
  res.json({
    token,
    user: { id: user.id, email: user.email, name: user.name, role: user.role },
  });
});

app.get('/api/auth/me', requireAdmin, (req, res) => {
  res.json({ user: req.adminUser });
});

// ==================== PUBLIC BOOTSTRAP ====================
app.get('/api/bootstrap', (_req, res) => {
  res.json({
    companyInfo: getKv('companyInfo', null),
    projects: getKv('projects', null),
    articles: getKv('articles', null),
    courses: getKv('courses', null),
    announcements: getKv('announcements', null),
    paymentMethods: getKv('paymentMethods', null),
    team: getKv('team', null),
    instructors: getKv('instructors', null),
    posts: getKv('posts', null),
  });
});

// ==================== PUBLIC CERTIFICATES ====================
app.get('/api/certificates/verify/:certificateId', (req, res) => {
  const cert = db
    .prepare('SELECT * FROM certificates WHERE lower(certificate_id) = lower(?)')
    .get(req.params.certificateId.trim());
  if (!cert) {
    return res.status(404).json({ verified: false, status: 'NOT_VERIFIED' });
  }
  res.json({ verified: cert.status === 'VALID', certificate: mapCertificate(cert) });
});

// ==================== PUBLIC REGISTRATIONS ====================
app.post('/api/registrations', (req, res) => {
  const b = req.body || {};
  if (!b.fullName || !b.email || !b.phone || !b.courseId || !b.courseTitle) {
    return res.status(400).json({ error: 'Missing required registration fields.' });
  }
  const count = db.prepare('SELECT COUNT(*) AS count FROM registrations').get().count;
  const seq = String(count + 102);
  const id = `reg-${Date.now()}`;
  const referenceCode = `QSA-APP-2026-${seq}`;
  const submittedAt = new Date().toISOString().slice(0, 10);
  const status = b.paymentReference ? 'Payment Submitted' : 'Submitted';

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
    id, referenceCode, b.courseId, b.courseTitle, b.preferredCohort || 'Cohort 01',
    b.fullName, b.email, b.phone, b.country || 'Ethiopia', b.city || '', b.organization || null,
    b.educationLevel || 'Undergraduate', b.fieldOfStudy || 'General', b.institution || null, b.previousExperience || 'None',
    b.experienceLevel || 'Beginner', b.motivation || '', b.expectations || '', b.discoverySource || 'Website',
    b.additionalNotes || null, b.consentAccepted ? 1 : 0, b.paymentMethod || 'Pending Selection', b.paymentReference || '',
    null, null, 0, status, submittedAt
  );

  const created = db.prepare('SELECT * FROM registrations WHERE id = ?').get(id);
  sendTelegramNotification(
    `<b>New Academy Registration</b>\n` +
    `Ref: <code>${referenceCode}</code>\n` +
    `Student: ${b.fullName}\n` +
    `Course: ${b.courseTitle}\n` +
    `Phone: ${b.phone}\n` +
    `Email: ${b.email}`
  );
  res.status(201).json(mapRegistration(created));
});

app.get('/api/registrations/track/:referenceCode', (req, res) => {
  const row = db
    .prepare('SELECT * FROM registrations WHERE lower(reference_code) = lower(?)')
    .get(req.params.referenceCode.trim());
  if (!row) return res.status(404).json({ error: 'Application not found.' });
  res.json({
    referenceCode: row.reference_code,
    fullName: row.full_name,
    courseTitle: row.course_title,
    preferredCohort: row.preferred_cohort,
    status: row.status,
    paymentVerified: Boolean(row.payment_verified),
    paymentMethod: row.payment_method,
    paymentReference: row.payment_reference,
    receiptFileName: row.receipt_file_name,
    adminNote: row.admin_note || '',
    submittedAt: row.submitted_at,
  });
});

app.post('/api/registrations/:referenceCode/receipt', upload.single('receipt'), async (req, res) => {
  const row = db
    .prepare('SELECT * FROM registrations WHERE lower(reference_code) = lower(?)')
    .get(req.params.referenceCode.trim());
  if (!row) return res.status(404).json({ error: 'Application not found.' });

  const { paymentMethod, paymentReference } = req.body || {};
  const fileName = req.file ? req.file.originalname : row.receipt_file_name;
  const fileUrl = req.file ? `/uploads/${req.file.filename}` : row.receipt_url;

  db.prepare(`
    UPDATE registrations
    SET payment_method = ?, payment_reference = ?, receipt_file_name = ?, receipt_url = ?, status = 'Payment Submitted'
    WHERE id = ?
  `).run(paymentMethod || 'Bank Transfer (CBE)', paymentReference || '', fileName, fileUrl, row.id);

  const updated = db.prepare('SELECT * FROM registrations WHERE id = ?').get(row.id);
  const caption =
    `<b>Payment Receipt Submitted</b>\n` +
    `Ref: <code>${escapeHtml(row.reference_code)}</code>\n` +
    `Student: ${escapeHtml(row.full_name)}\n` +
    `Method: ${escapeHtml(paymentMethod || 'Bank Transfer')}\n` +
    `TXN Ref: <code>${escapeHtml(paymentReference || 'N/A')}</code>`;

  if (req.file?.path) {
    await sendTelegramDocument(req.file.path, caption);
  } else {
    await sendTelegramNotification(caption);
  }
  res.json(mapRegistration(updated));
});

// ==================== PUBLIC WAITLIST, INQUIRIES, NEWSLETTER ====================
app.post('/api/waitlist', (req, res) => {
  const b = req.body || {};
  if (!b.courseId || !b.courseTitle || !b.fullName || !b.email) {
    return res.status(400).json({ error: 'Missing required fields.' });
  }
  const id = `wl-${Date.now()}`;
  const submittedAt = new Date().toISOString().slice(0, 10);
  db.prepare(
    'INSERT INTO waitlist (id, course_id, course_title, full_name, email, phone, submitted_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run(id, b.courseId, b.courseTitle, b.fullName, b.email, b.phone || null, submittedAt);
  sendTelegramNotification(
    `<b>Academy Waitlist Interest</b>\n` +
    `Course: ${b.courseTitle}\n` +
    `Name: ${b.fullName}\n` +
    `Email: ${b.email}`
  );
  res.status(201).json({ id, ...b, submittedAt });
});

app.post('/api/inquiries', (req, res) => {
  const b = req.body || {};
  if (!b.fullName || !b.email || !b.message) {
    return res.status(400).json({ error: 'Missing required fields.' });
  }
  const id = `inq-${Date.now()}`;
  const submittedAt = new Date().toISOString().slice(0, 10);
  db.prepare(`
    INSERT INTO inquiries (id, mode, full_name, email, phone, organization, inquiry_type, subject, message, project_name, timeline, budget, status, submitted_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id, b.mode || 'General', b.fullName, b.email, b.phone || null, b.organization || null,
    b.inquiryType || 'General Inquiry', b.subject || 'Inquiry', b.message,
    b.projectName || null, b.timeline || null, b.budget || null, 'New', submittedAt
  );
  const created = db.prepare('SELECT * FROM inquiries WHERE id = ?').get(id);
  sendTelegramNotification(
    `<b>New ${b.mode || 'General'} Inquiry</b>\n` +
    `From: ${b.fullName} (${b.email})\n` +
    `Type: ${b.inquiryType || 'General'}\n` +
    `Subject: ${b.subject || 'Inquiry'}\n` +
    `Message: ${String(b.message).slice(0, 300)}`
  );
  res.status(201).json(mapInquiry(created));
});

app.post('/api/newsletter', (req, res) => {
  const email = (req.body?.email || '').trim().toLowerCase();
  if (!email) return res.status(400).json({ error: 'Email required.' });
  const info = db
    .prepare('INSERT OR IGNORE INTO newsletter (email, subscribed_at) VALUES (?, ?)')
    .run(email, new Date().toISOString().slice(0, 10));
  if (info.changes > 0) {
    sendTelegramNotification(
      `<b>New Newsletter Subscriber</b>\nEmail: <code>${escapeHtml(email)}</code>`
    );
  }
  res.status(201).json({ ok: true, email });
});

// ==================== PUBLIC POST REACTIONS ====================
app.post('/api/posts/:id/react', (req, res) => {
  const { type = 'like', delta = 1, snapshot } = req.body || {};
  if (!['like', 'celebrate', 'insightful'].includes(type)) {
    return res.status(400).json({ error: 'Invalid reaction type.' });
  }
  let posts = getKv('posts', null);
  if (!Array.isArray(posts) && Array.isArray(snapshot)) {
    posts = snapshot;
  }
  if (!Array.isArray(posts)) {
    return res.status(404).json({ error: 'Posts collection not initialized.' });
  }
  const change = delta < 0 ? -1 : 1;
  const updatedPosts = posts.map((p) => {
    if (p.id !== req.params.id) return p;
    const prev = p.reactions || { like: 0, celebrate: 0, insightful: 0 };
    return {
      ...p,
      reactions: {
        ...prev,
        [type]: Math.max(0, (prev[type] || 0) + change),
      },
    };
  });
  setKv('posts', updatedPosts);
  const updated = updatedPosts.find((p) => p.id === req.params.id);
  res.json({ ok: true, post: updated });
});

// ==================== PROTECTED ADMIN ENDPOINTS ====================
app.get('/api/admin/dashboard', requireAdmin, (_req, res) => {
  const registrations = db.prepare('SELECT * FROM registrations ORDER BY rowid DESC').all().map(mapRegistration);
  const waitlist = db.prepare('SELECT * FROM waitlist ORDER BY rowid DESC').all().map(mapWaitlist);
  const inquiries = db.prepare('SELECT * FROM inquiries ORDER BY rowid DESC').all().map(mapInquiry);
  const certificates = db.prepare('SELECT * FROM certificates ORDER BY rowid DESC').all().map(mapCertificate);
  const newsletterEmails = db.prepare('SELECT email FROM newsletter').all().map((r) => r.email);
  res.json({ registrations, waitlist, inquiries, certificates, newsletterEmails });
});

app.patch('/api/admin/registrations/:id/status', requireAdmin, (req, res) => {
  db.prepare('UPDATE registrations SET status = ? WHERE id = ?').run(req.body.status, req.params.id);
  const row = db.prepare('SELECT * FROM registrations WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Not found' });
  if (approved) {
    sendTelegramNotification(
      `<b>Enrollment Confirmed</b>\n` +
      `Ref: <code>${row.reference_code}</code>\n` +
      `Student: ${row.full_name}\n` +
      `Course: ${row.course_title}`
    );
  }
  res.json(mapRegistration(row));
});

app.patch('/api/admin/registrations/:id/verify-payment', requireAdmin, (req, res) => {
  const approved = Boolean(req.body.approved);
  const note = (req.body.note || '').trim();
  const nextStatus = approved ? 'Enrollment Confirmed' : 'Payment Rejected';
  const defaultNote = approved
    ? 'Payment verified! Your enrollment is confirmed.'
    : 'Your payment could not be verified. Please check your transaction reference and upload a clear receipt.';
  db.prepare('UPDATE registrations SET payment_verified = ?, status = ?, admin_note = ? WHERE id = ?').run(
    approved ? 1 : 0,
    nextStatus,
    note || defaultNote,
    req.params.id
  );
  const row = db.prepare('SELECT * FROM registrations WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Not found' });
  if (approved) {
    sendTelegramNotification(
      `<b>Enrollment Confirmed</b>\n` +
      `Ref: <code>${row.reference_code}</code>\n` +
      `Student: ${row.full_name}\n` +
      `Course: ${row.course_title}`
    );
  } else {
    sendTelegramNotification(
      `<b>Payment Rejected</b>\n` +
      `Ref: <code>${row.reference_code}</code>\n` +
      `Student: ${row.full_name}\n` +
      `Reason: ${note || defaultNote}`
    );
  }
  res.json(mapRegistration(row));
});

app.get('/api/certificates/signatures', (_req, res) => {
  res.json(
    getKv('certificateSignatures', {
      techLeadUrl: '',
      ceoUrl: '',
      techLeadTitle: 'Technical Lead',
      ceoTitle: 'Founder & CEO',
    })
  );
});

app.post(
  '/api/admin/certificates/signatures',
  requireAdmin,
  upload.fields([
    { name: 'techLead', maxCount: 1 },
    { name: 'ceo', maxCount: 1 },
  ]),
  (req, res) => {
    const current = getKv('certificateSignatures', {
      techLeadUrl: '',
      ceoUrl: '',
      techLeadTitle: 'Technical Lead',
      ceoTitle: 'Founder & CEO',
    });
    const files = req.files || {};
    const next = {
      techLeadUrl: files.techLead?.[0]
        ? `/uploads/${files.techLead[0].filename}`
        : current.techLeadUrl,
      ceoUrl: files.ceo?.[0] ? `/uploads/${files.ceo[0].filename}` : current.ceoUrl,
      techLeadTitle: req.body?.techLeadTitle || current.techLeadTitle,
      ceoTitle: req.body?.ceoTitle || current.ceoTitle,
    };
    setKv('certificateSignatures', next);
    res.json(next);
  }
);

app.post('/api/admin/certificates', requireAdmin, (req, res) => {
  const b = req.body || {};
  const count = db.prepare('SELECT COUNT(*) AS count FROM certificates').get().count;
  const seq = String(count + 1).padStart(3, '0');
  const id = `cert-${Date.now()}`;
  const certificateId = `QSA-${new Date().getFullYear()}-${seq}`;
  db.prepare(`
    INSERT INTO certificates (id, certificate_id, student_name, course_title, certificate_type, issue_date, issuing_organization, authorized_signatory, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id, certificateId, b.studentName, b.courseTitle,
    b.certificateType || 'Certificate of Completion',
    b.issueDate || new Date().toISOString().slice(0, 10),
    b.issuingOrganization || 'QineSystems Academy',
    b.authorizedSignatory || 'Dawit Mekonnen · Academy Director',
    'VALID'
  );
  const created = db.prepare('SELECT * FROM certificates WHERE id = ?').get(id);
  sendTelegramNotification(
    `<b>Certificate Issued</b>\n` +
    `ID: <code>${certificateId}</code>\n` +
    `Student: ${b.studentName}\n` +
    `Course: ${b.courseTitle}`
  );
  res.status(201).json(mapCertificate(created));
});

app.patch('/api/admin/certificates/:id/toggle', requireAdmin, (req, res) => {
  const row = db.prepare('SELECT * FROM certificates WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Not found' });
  const nextStatus = row.status === 'VALID' ? 'REVOKED' : 'VALID';
  db.prepare('UPDATE certificates SET status = ? WHERE id = ?').run(nextStatus, row.id);
  res.json(mapCertificate({ ...row, status: nextStatus }));
});

app.patch('/api/admin/inquiries/:id/status', requireAdmin, (req, res) => {
  db.prepare('UPDATE inquiries SET status = ? WHERE id = ?').run(req.body.status, req.params.id);
  const row = db.prepare('SELECT * FROM inquiries WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Not found' });
  res.json(mapInquiry(row));
});

app.put('/api/admin/collections/:key', requireAdmin, (req, res) => {
  const allowed = ['companyInfo', 'projects', 'articles', 'courses', 'announcements', 'paymentMethods', 'team', 'instructors', 'posts'];
  if (!allowed.includes(req.params.key)) {
    return res.status(400).json({ error: 'Invalid collection key' });
  }
  setKv(req.params.key, req.body.value);
  res.json({ ok: true });
});

app.post('/api/admin/upload-image', requireAdmin, upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No image file provided.' });
  res.json({ ok: true, url: `/uploads/${req.file.filename}`, filename: req.file.originalname });
});

// ==================== TELEGRAM BOT ADMIN ENDPOINTS ====================
app.get('/api/admin/telegram/status', requireAdmin, async (_req, res) => {
  const bot = await getTelegramBotInfo();
  const chatId = getTelegramChatId();
  res.json({ bot, chatId });
});

app.post('/api/admin/telegram/detect', requireAdmin, async (_req, res) => {
  const chats = await detectRecentChats();
  res.json({ chats });
});

app.put('/api/admin/telegram/chat-id', requireAdmin, (req, res) => {
  setTelegramChatId(req.body?.chatId || '');
  res.json({ ok: true, chatId: getTelegramChatId() });
});

app.post('/api/admin/telegram/test', requireAdmin, async (req, res) => {
  if (req.body?.chatId) {
    setTelegramChatId(req.body.chatId);
  }
  const result = await sendTelegramNotification(
    '<b>QineSystems Bot Connected</b>\nTest notification from QineSystems Administration Portal.'
  );
  res.json({
    ok: result.ok,
    description: result.data?.description || result.reason || '',
  });
});

// Serve production frontend if built
const distDir = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('/{*splat}', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) return next();
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`QineSystems API server running on http://localhost:${PORT}`);
});
