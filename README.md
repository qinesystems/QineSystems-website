# QineSystems — Official Corporate Website & Academy Platform

Official full-stack web platform for **QineSystems**, an independent technology company building digital solutions, custom software products, AI & automation systems, and professional technology education through **QineSystems Academy**.

---

## Key Features

### Corporate Website (QineSystems)
- **Main Navigation**: Clean 8-item header (`Home`, `About Us`, `Services`, `Projects`, `Academy`, `Insights`, `Posts`, `Contact`) plus global `Ctrl+K` search across all content.
- **Services & Details (`/services`, `/services/:slug`)**: Dedicated practices for Website Development, Web Application Development, Mobile Application Development, Custom Software Development, UI/UX Design, Artificial Intelligence & Automation, and IT Consulting.
- **Projects Portfolio (`/projects`, `/projects/:slug`)**: Filterable showcase across Websites, Web Applications, Mobile Applications, Software Solutions, AI Projects, Experimental Projects, and Company Products.
- **Insights (`/insights`, `/insights/:slug`)**: Categorized technical publications, engineering guides, and company updates.
- **Posts & Updates (`/posts`)**: Dedicated feed for announcements, product releases, and Academy updates with persisted user reactions (**Like**, **Celebrate**, **Insightful**).
- **Contact & Inquiries (`/contact`)**: Mode switcher for General Inquiries, Project Scoping, and Partnerships & Collaboration.
- **Newsletter**: Footer subscription backed by SQLite and Telegram notifications.

### QineSystems Academy (`/academy`)
- **Hybrid Delivery Model**: Information, roadmaps, registration, payment verification, and certification center supporting external delivery via Google Meet, private Telegram groups, and recorded video resources.
- **7 Interactive Learning Roadmaps**: `Absolute Beginner`, `Frontend`, `Backend`, `Full-Stack`, `Python`, `Artificial Intelligence`, and `Cybersecurity` with expandable stages, topic progress tracking, curated resources, and checkpoints.
- **Course Catalog & Waitlist**: Featured **Frontend Development** (`HTML`, `CSS`, `JavaScript`, `Git & GitHub`, `Practical Projects`) with active registration, plus upcoming programs with **Notify Me / Express Interest** waitlists.
- **Registration & Status Tracker**: Streamlined application form, unique reference generation (`QSA-APP-2026-XXX`), payment receipt upload, and live status tracking (supporting approval, rejection reasons, and receipt re-submission).
- **Public Certificate Verification (`/verify-certificate`)**: Official black-and-gold QineSystems Academy certificate viewer with scannable QR codes, unique Certificate IDs, custom uploaded signatory images, and `VALID` / `REVOKED` / `NOT VERIFIED` states.

### Standalone Admin Console (`/admin`)
- Isolated administrative shell protected by scrypt-hashed credentials and HMAC-signed Bearer tokens.
- Full CRUD with image uploads and delete confirmations for **Projects**, **Insights**, **Posts**, **Courses**, **Team Profiles**, **Instructors**, and **Payment Methods & Accounts**.
- **Registrations & Payment Verification** (Approve / Reject with custom reason, receipt viewer, CSV export), **Certificate Issuance & Revocation**, **Newsletter Subscriber Export**, and **Telegram Bot Alert Configuration**.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, React Router, Lucide Icons, `qrcode.react`
- **Backend**: Node.js (`>= 22.13.0`), Express, Multer (file uploads)
- **Database**: Built-in `node:sqlite` (`DatabaseSync`) storing data in `server/qinesys.db`

---

## Project Structure

```text
qinesys/
├── public/images/          # Official logo and visual assets
├── server/
│   ├── db.mjs              # SQLite schema, migrations, and initial seeding
│   ├── index.mjs           # Express API server & static dist hosting
│   ├── telegram.mjs        # Telegram Bot notification & document sender
│   └── uploads/            # Uploaded payment receipts, signatures, and media
├── src/
│   ├── components/         # Navbar, Footer, Logo, SearchModal, ServiceIcon
│   ├── context/            # StoreContext (API hydration & state management)
│   ├── data/               # Structured corporate, project, insights, and Academy data
│   └── pages/              # Public pages, Academy, VerifyCertificate, and AdminPage
├── index.html
├── package.json
└── vite.config.ts
```

---

## Local Development

### Prerequisites
- **Node.js `>= 22.13.0`** (required for built-in `node:sqlite`)
- **npm**

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the project root:
```env
PORT=4000
ADMIN_EMAIL=admin@qinesystems.com
ADMIN_PASSWORD=your-strong-password
AUTH_SECRET=your-long-random-secret
TELEGRAM_BOT_TOKEN=your-telegram-bot-token
TELEGRAM_ADMIN_CHAT_ID=your-telegram-chat-id
```

### 3. Run Locally
Run the backend API server and Vite dev server in two terminals:
```bash
# Terminal 1: Start Express + SQLite API (port 4000)
npm run server

# Terminal 2: Start Vite frontend dev server (port 5173, proxied to 4000)
npm run dev
```

Or build and run the unified production server on `http://localhost:4000`:
```bash
npm run build
npm start
```

---

## Production Deployment

Because the application uses local SQLite (`server/qinesys.db`) and disk uploads (`server/uploads/`), deploy to a Node.js host with **persistent storage** (such as a VPS, Railway, Render, or Fly.io):

1. **Build Command**: `npm install && npm run build`
2. **Start Command**: `npm start`
3. **Environment Variables**: Set `PORT`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `AUTH_SECRET`, `TELEGRAM_BOT_TOKEN`, and `TELEGRAM_ADMIN_CHAT_ID` in your hosting dashboard.
4. **Persistent Storage**: Mount a persistent volume for `server/qinesys.db` and `server/uploads/`.

---

## License

Copyright © 2026 QineSystems. All rights reserved.
