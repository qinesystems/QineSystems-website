import express from 'express';
import multer from 'multer';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  dbAll,
  dbGet,
  dbRun,
  initDatabase,
  verifyPassword,
  getKv,
  setKv,
  saveStoredFile,
  getStoredFile,
} from './db.mjs';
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

await initDatabase();

const app = express();
const PORT = Number(process.env.PORT || 4000);
const TOKEN_SECRET = process.env.AUTH_SECRET || 'qinesystems-dev-secret-change-in-prod';

app.use(express.json({ limit: '5mb' }));

// Persistent /uploads handler: checks disk first, falls back to DB stored_files
app.get('/uploads/:filename', async (req, res) => {
  const safeFile = path.basename(req.params.filename);
  const diskPath = path.join(uploadsDir, safeFile);
  if (fs.existsSync(diskPath)) {
    return res.sendFile(diskPath);
  }
  const stored = await getStoredFile(safeFile);
  if (stored && stored.data) {
    res.setHeader('Content-Type', stored.mimetype || 'application/octet-stream');
    return res.send(Buffer.from(stored.data));
  }
  return res.status(404).send('File not found');
});

// Memory storage so files persist in DB (surviving ephemeral Render restarts) and disk
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

async function persistUploadedFile(file) {
  const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
  const filename = `${Date.now()}-${safeName}`;
  await saveStoredFile(filename, file.mimetype || 'application/octet-stream', file.buffer);
  try {
    fs.writeFileSync(path.join(uploadsDir, filename), file.buffer);
  } catch {
    // Ignore if disk is read-only
  }
  return { filename, url: `/uploads/${filename}`, originalname: file.originalname };
}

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
  res.json({ ok: true, service: 'qinesystems-api', database: process.env.DATABASE_URL ? 'postgresql' : 'sqlite' });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }
  const user = await dbGet('SELECT * FROM admin_users WHERE lower(email) = lower(?)', [email.trim()]);
  const passOk = user ? verifyPassword(String(password).trim(), user.password_hash) : false;
  if (!user || !passOk) {
    console.warn(
      `Admin login failed for "${email.trim()}": userFound=${Boolean(user)}, inputLen=${String(password).trim().length}, envPassLen=${(process.env.ADMIN_PASSWORD || 'QineAdmin2026!').trim().length}`
    );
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
app.get('/api/bootstrap', async (_req, res) => {
  res.json({
    companyInfo: await getKv('companyInfo', null),
    projects: await getKv('projects', null),
    articles: await getKv('articles', null),
    courses: await getKv('courses', null),
    announcements: await getKv('announcements', null),
    paymentMethods: await getKv('paymentMethods', null),
    team: await getKv('team', null),
    instructors: await getKv('instructors', null),
    posts: await getKv('posts', null),
  });
});

// ==================== PUBLIC CERTIFICATES ====================
app.get('/api/certificates/verify/:certificateId', async (req, res) => {
  const cert = await dbGet(
    'SELECT * FROM certificates WHERE lower(certificate_id) = lower(?)',
    [req.params.certificateId.trim()]
  );
  if (!cert) {
    return res.status(404).json({ verified: false, status: 'NOT_VERIFIED' });
  }
  res.json({ verified: cert.status === 'VALID', certificate: mapCertificate(cert) });
});

// ==================== PUBLIC REGISTRATIONS ====================
app.post('/api/registrations', async (req, res) => {
  const b = req.body || {};
  if (!b.fullName || !b.email || !b.phone || !b.courseId || !b.courseTitle) {
    return res.status(400).json({ error: 'Missing required registration fields.' });
  }
  const countRow = await dbGet('SELECT COUNT(*) AS count FROM registrations');
  const seq = String(Number(countRow?.count || 0) + 102);
  const id = `reg-${Date.now()}`;
  const referenceCode = `QSA-APP-2026-${seq}`;
  const submittedAt = new Date().toISOString().slice(0, 10);
  const status = b.paymentReference ? 'Payment Submitted' : 'Submitted';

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
      id, referenceCode, b.courseId, b.courseTitle, b.preferredCohort || 'Cohort 01',
      b.fullName, b.email, b.phone, b.country || 'Ethiopia', b.city || '', b.organization || null,
      b.educationLevel || 'Undergraduate', b.fieldOfStudy || 'General', b.institution || null, b.previousExperience || 'None',
      b.experienceLevel || 'Beginner', b.motivation || '', b.expectations || '', b.discoverySource || 'Website',
      b.additionalNotes || null, b.consentAccepted ? 1 : 0, b.paymentMethod || 'Pending Selection', b.paymentReference || '',
      null, null, 0, status, submittedAt,
    ]
  );

  const created = await dbGet('SELECT * FROM registrations WHERE id = ?', [id]);
  sendTelegramNotification(
    `<b>New Academy Registration</b>\n` +
    `Ref: <code>${escapeHtml(referenceCode)}</code>\n` +
    `Student: ${escapeHtml(b.fullName)}\n` +
    `Course: ${escapeHtml(b.courseTitle)}\n` +
    `Phone: ${escapeHtml(b.phone)}\n` +
    `Email: ${escapeHtml(b.email)}`
  );
  res.status(201).json(mapRegistration(created));
});

app.get('/api/registrations/track/:referenceCode', async (req, res) => {
  const row = await dbGet(
    'SELECT * FROM registrations WHERE lower(reference_code) = lower(?)',
    [req.params.referenceCode.trim()]
  );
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
  const row = await dbGet(
    'SELECT * FROM registrations WHERE lower(reference_code) = lower(?)',
    [req.params.referenceCode.trim()]
  );
  if (!row) return res.status(404).json({ error: 'Application not found.' });

  const { paymentMethod, paymentReference } = req.body || {};
  let fileName = row.receipt_file_name;
  let fileUrl = row.receipt_url;

  if (req.file) {
    const saved = await persistUploadedFile(req.file);
    fileName = saved.originalname;
    fileUrl = saved.url;
  }

  await dbRun(
    `UPDATE registrations
     SET payment_method = ?, payment_reference = ?, receipt_file_name = ?, receipt_url = ?, status = 'Payment Submitted'
     WHERE id = ?`,
    [paymentMethod || 'Bank Transfer (CBE)', paymentReference || '', fileName, fileUrl, row.id]
  );

  const updated = await dbGet('SELECT * FROM registrations WHERE id = ?', [row.id]);
  const caption =
    `<b>Payment Receipt Submitted</b>\n` +
    `Ref: <code>${escapeHtml(row.reference_code)}</code>\n` +
    `Student: ${escapeHtml(row.full_name)}\n` +
    `Method: ${escapeHtml(paymentMethod || 'Bank Transfer')}\n` +
    `TXN Ref: <code>${escapeHtml(paymentReference || 'N/A')}</code>`;

  if (req.file?.buffer) {
    await sendTelegramDocument(req.file.buffer, caption, req.file.originalname);
  } else {
    await sendTelegramNotification(caption);
  }
  res.json(mapRegistration(updated));
});

// ==================== PUBLIC WAITLIST, INQUIRIES, NEWSLETTER ====================
app.post('/api/waitlist', async (req, res) => {
  const b = req.body || {};
  if (!b.courseId || !b.courseTitle || !b.fullName || !b.email) {
    return res.status(400).json({ error: 'Missing required fields.' });
  }
  const id = `wl-${Date.now()}`;
  const submittedAt = new Date().toISOString().slice(0, 10);
  await dbRun(
    'INSERT INTO waitlist (id, course_id, course_title, full_name, email, phone, submitted_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [id, b.courseId, b.courseTitle, b.fullName, b.email, b.phone || null, submittedAt]
  );
  sendTelegramNotification(
    `<b>Academy Waitlist Interest</b>\n` +
    `Course: ${escapeHtml(b.courseTitle)}\n` +
    `Name: ${escapeHtml(b.fullName)}\n` +
    `Email: ${escapeHtml(b.email)}`
  );
  res.status(201).json({ id, ...b, submittedAt });
});

app.post('/api/inquiries', async (req, res) => {
  const b = req.body || {};
  if (!b.fullName || !b.email || !b.message) {
    return res.status(400).json({ error: 'Missing required fields.' });
  }
  const id = `inq-${Date.now()}`;
  const submittedAt = new Date().toISOString().slice(0, 10);
  await dbRun(
    `INSERT INTO inquiries (id, mode, full_name, email, phone, organization, inquiry_type, subject, message, project_name, timeline, budget, status, submitted_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id, b.mode || 'General', b.fullName, b.email, b.phone || null, b.organization || null,
      b.inquiryType || 'General Inquiry', b.subject || 'Inquiry', b.message,
      b.projectName || null, b.timeline || null, b.budget || null, 'New', submittedAt,
    ]
  );
  const created = await dbGet('SELECT * FROM inquiries WHERE id = ?', [id]);
  sendTelegramNotification(
    `<b>New ${escapeHtml(b.mode || 'General')} Inquiry</b>\n` +
    `From: ${escapeHtml(b.fullName)} (${escapeHtml(b.email)})\n` +
    `Type: ${escapeHtml(b.inquiryType || 'General')}\n` +
    `Subject: ${escapeHtml(b.subject || 'Inquiry')}\n` +
    `Message: ${escapeHtml(String(b.message).slice(0, 300))}`
  );
  res.status(201).json(mapInquiry(created));
});

app.post('/api/newsletter', async (req, res) => {
  const email = (req.body?.email || '').trim().toLowerCase();
  if (!email) return res.status(400).json({ error: 'Email required.' });
  const info = await dbRun(
    'INSERT INTO newsletter (email, subscribed_at) VALUES (?, ?) ON CONFLICT(email) DO NOTHING',
    [email, new Date().toISOString().slice(0, 10)]
  );
  if (info.changes > 0) {
    sendTelegramNotification(
      `<b>New Newsletter Subscriber</b>\nEmail: <code>${escapeHtml(email)}</code>`
    );
  }
  res.status(201).json({ ok: true, email });
});

// ==================== PUBLIC POST REACTIONS ====================
app.post('/api/posts/:id/react', async (req, res) => {
  const { type = 'like', delta = 1, snapshot } = req.body || {};
  if (!['like', 'celebrate', 'insightful'].includes(type)) {
    return res.status(400).json({ error: 'Invalid reaction type.' });
  }
  let posts = await getKv('posts', null);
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
  await setKv('posts', updatedPosts);
  const updated = updatedPosts.find((p) => p.id === req.params.id);
  res.json({ ok: true, post: updated });
});

// ==================== PROTECTED ADMIN ENDPOINTS ====================
app.get('/api/admin/dashboard', requireAdmin, async (_req, res) => {
  const regRows = await dbAll('SELECT * FROM registrations ORDER BY submitted_at DESC, id DESC');
  const wlRows = await dbAll('SELECT * FROM waitlist ORDER BY submitted_at DESC, id DESC');
  const inqRows = await dbAll('SELECT * FROM inquiries ORDER BY submitted_at DESC, id DESC');
  const certRows = await dbAll('SELECT * FROM certificates ORDER BY issue_date DESC, id DESC');
  const newsRows = await dbAll('SELECT email FROM newsletter');
  res.json({
    registrations: regRows.map(mapRegistration),
    waitlist: wlRows.map(mapWaitlist),
    inquiries: inqRows.map(mapInquiry),
    certificates: certRows.map(mapCertificate),
    newsletterEmails: newsRows.map((r) => r.email),
  });
});

app.patch('/api/admin/registrations/:id/status', requireAdmin, async (req, res) => {
  await dbRun('UPDATE registrations SET status = ? WHERE id = ?', [req.body.status, req.params.id]);
  const row = await dbGet('SELECT * FROM registrations WHERE id = ?', [req.params.id]);
  if (!row) return res.status(404).json({ error: 'Not found' });
  res.json(mapRegistration(row));
});

app.patch('/api/admin/registrations/:id/verify-payment', requireAdmin, async (req, res) => {
  const approved = Boolean(req.body.approved);
  const note = (req.body.note || '').trim();
  const nextStatus = approved ? 'Enrollment Confirmed' : 'Payment Rejected';
  const defaultNote = approved
    ? 'Payment verified! Your enrollment is confirmed.'
    : 'Your payment could not be verified. Please check your transaction reference and upload a clear receipt.';
  await dbRun('UPDATE registrations SET payment_verified = ?, status = ?, admin_note = ? WHERE id = ?', [
    approved ? 1 : 0,
    nextStatus,
    note || defaultNote,
    req.params.id,
  ]);
  const row = await dbGet('SELECT * FROM registrations WHERE id = ?', [req.params.id]);
  if (!row) return res.status(404).json({ error: 'Not found' });
  if (approved) {
    sendTelegramNotification(
      `<b>Enrollment Confirmed</b>\n` +
      `Ref: <code>${escapeHtml(row.reference_code)}</code>\n` +
      `Student: ${escapeHtml(row.full_name)}\n` +
      `Course: ${escapeHtml(row.course_title)}`
    );
  } else {
    sendTelegramNotification(
      `<b>Payment Rejected</b>\n` +
      `Ref: <code>${escapeHtml(row.reference_code)}</code>\n` +
      `Student: ${escapeHtml(row.full_name)}\n` +
      `Reason: ${escapeHtml(note || defaultNote)}`
    );
  }
  res.json(mapRegistration(row));
});

app.get('/api/certificates/signatures', async (_req, res) => {
  res.json(
    await getKv('certificateSignatures', {
      techLeadUrl: '',
      ceoUrl: '',
      techLeadName: '',
      ceoName: '',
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
  async (req, res) => {
    const current = await getKv('certificateSignatures', {
      techLeadUrl: '',
      ceoUrl: '',
      techLeadName: '',
      ceoName: '',
      techLeadTitle: 'Technical Lead',
      ceoTitle: 'Founder & CEO',
    });
    const files = req.files || {};
    let techLeadUrl = current.techLeadUrl;
    let ceoUrl = current.ceoUrl;
    if (files.techLead?.[0]) {
      const saved = await persistUploadedFile(files.techLead[0]);
      techLeadUrl = saved.url;
    }
    if (files.ceo?.[0]) {
      const saved = await persistUploadedFile(files.ceo[0]);
      ceoUrl = saved.url;
    }
    const next = {
      techLeadUrl,
      ceoUrl,
      techLeadName: req.body?.techLeadName ?? current.techLeadName ?? '',
      ceoName: req.body?.ceoName ?? current.ceoName ?? '',
      techLeadTitle: req.body?.techLeadTitle || current.techLeadTitle,
      ceoTitle: req.body?.ceoTitle || current.ceoTitle,
    };
    await setKv('certificateSignatures', next);
    res.json(next);
  }
);

app.post('/api/admin/certificates', requireAdmin, async (req, res) => {
  const b = req.body || {};
  const countRow = await dbGet('SELECT COUNT(*) AS count FROM certificates');
  const seq = String(Number(countRow?.count || 0) + 1).padStart(3, '0');
  const id = `cert-${Date.now()}`;
  const certificateId = `QSA-${new Date().getFullYear()}-${seq}`;
  await dbRun(
    `INSERT INTO certificates (id, certificate_id, student_name, course_title, certificate_type, issue_date, issuing_organization, authorized_signatory, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id, certificateId, b.studentName, b.courseTitle,
      b.certificateType || 'Certificate of Completion',
      b.issueDate || new Date().toISOString().slice(0, 10),
      b.issuingOrganization || 'QineSystems Academy',
      b.authorizedSignatory || 'Dawit Mekonnen · Academy Director',
      'VALID',
    ]
  );
  const created = await dbGet('SELECT * FROM certificates WHERE id = ?', [id]);
  sendTelegramNotification(
    `<b>Certificate Issued</b>\n` +
    `ID: <code>${escapeHtml(certificateId)}</code>\n` +
    `Student: ${escapeHtml(b.studentName)}\n` +
    `Course: ${escapeHtml(b.courseTitle)}`
  );
  res.status(201).json(mapCertificate(created));
});

app.patch('/api/admin/certificates/:id/toggle', requireAdmin, async (req, res) => {
  const row = await dbGet('SELECT * FROM certificates WHERE id = ?', [req.params.id]);
  if (!row) return res.status(404).json({ error: 'Not found' });
  const nextStatus = row.status === 'VALID' ? 'REVOKED' : 'VALID';
  await dbRun('UPDATE certificates SET status = ? WHERE id = ?', [nextStatus, row.id]);
  res.json(mapCertificate({ ...row, status: nextStatus }));
});

app.patch('/api/admin/inquiries/:id/status', requireAdmin, async (req, res) => {
  await dbRun('UPDATE inquiries SET status = ? WHERE id = ?', [req.body.status, req.params.id]);
  const row = await dbGet('SELECT * FROM inquiries WHERE id = ?', [req.params.id]);
  if (!row) return res.status(404).json({ error: 'Not found' });
  res.json(mapInquiry(row));
});

app.put('/api/admin/collections/:key', requireAdmin, async (req, res) => {
  const allowed = ['companyInfo', 'projects', 'articles', 'courses', 'announcements', 'paymentMethods', 'team', 'instructors', 'posts'];
  if (!allowed.includes(req.params.key)) {
    return res.status(400).json({ error: 'Invalid collection key' });
  }
  await setKv(req.params.key, req.body.value);
  res.json({ ok: true });
});

app.post('/api/admin/upload-image', requireAdmin, upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No image file provided.' });
  const saved = await persistUploadedFile(req.file);
  res.json({ ok: true, url: saved.url, filename: saved.originalname });
});

// ==================== TELEGRAM BOT ADMIN ENDPOINTS ====================
app.get('/api/admin/telegram/status', requireAdmin, async (_req, res) => {
  const bot = await getTelegramBotInfo();
  const chatId = await getTelegramChatId();
  res.json({ bot, chatId });
});

app.post('/api/admin/telegram/detect', requireAdmin, async (_req, res) => {
  const chats = await detectRecentChats();
  res.json({ chats });
});

app.put('/api/admin/telegram/chat-id', requireAdmin, async (req, res) => {
  await setTelegramChatId(req.body?.chatId || '');
  res.json({ ok: true, chatId: await getTelegramChatId() });
});

app.post('/api/admin/telegram/test', requireAdmin, async (req, res) => {
  if (req.body?.chatId) {
    await setTelegramChatId(req.body.chatId);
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
