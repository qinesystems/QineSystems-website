import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import {
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  Search,
  Award,
  ArrowLeft,
  Printer,
  Download,
  Code2,
  Monitor,
  GitBranch,
  Terminal,
  Rocket,
  Database,
  Shield,
  Cpu,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Logo } from '../components/Logo';
import type { CertificateRecord } from '../data/academy';

const CERT_W = 1120;
const CERT_H = 790;

function getCourseSkills(courseTitle: string) {
  const t = courseTitle.toLowerCase();
  if (t.includes('frontend')) {
    return [
      { icon: Code2, label: 'Web Development Skills' },
      { icon: Monitor, label: 'Modern Web Design' },
      { icon: GitBranch, label: 'Version Control with Git & GitHub' },
      { icon: Terminal, label: 'JavaScript Programming' },
      { icon: Rocket, label: 'Problem Solving & Project Delivery' },
    ];
  }
  if (t.includes('backend') || t.includes('sql') || t.includes('database')) {
    return [
      { icon: Terminal, label: 'Server-Side Engineering' },
      { icon: Database, label: 'SQL & Data Modeling' },
      { icon: Shield, label: 'API Auth & Security' },
      { icon: GitBranch, label: 'Version Control & Testing' },
      { icon: Rocket, label: 'Production API Deployment' },
    ];
  }
  if (t.includes('python') || t.includes('ai') || t.includes('machine learning')) {
    return [
      { icon: Terminal, label: 'Python Programming' },
      { icon: Cpu, label: 'Applied AI & Modeling' },
      { icon: Database, label: 'Data Pipelines & Analysis' },
      { icon: GitBranch, label: 'Version Control & Testing' },
      { icon: Rocket, label: 'Real-World Project Delivery' },
    ];
  }
  if (t.includes('cyber')) {
    return [
      { icon: Shield, label: 'Security Fundamentals' },
      { icon: Terminal, label: 'Linux & Network Defense' },
      { icon: Code2, label: 'Web App Hardening' },
      { icon: Cpu, label: 'Threat Analysis' },
      { icon: Rocket, label: 'Authorized Lab Practice' },
    ];
  }
  return [
    { icon: Code2, label: 'Software Engineering' },
    { icon: Monitor, label: 'Structured Architecture' },
    { icon: GitBranch, label: 'Git & Collaboration' },
    { icon: Terminal, label: 'Practical Problem Solving' },
    { icon: Rocket, label: 'Capstone Project Delivery' },
  ];
}

const SignatureImage: React.FC<{ src: string; alt: string }> = ({ src, alt }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0);
      try {
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const d = imgData.data;

        const bgLum = 0.299 * d[0] + 0.587 * d[1] + 0.114 * d[2];
        const isDarkBg = d[3] > 20 && bgLum < 80;

        for (let i = 0; i < d.length; i += 4) {
          const r = d[i];
          const g = d[i + 1];
          const b = d[i + 2];
          const a = d[i + 3];
          if (a === 0) continue;

          if (isDarkBg) {
            const intensity = Math.max(r, g, b);
            if (intensity < 30) {
              d[i + 3] = 0;
            } else {
              d[i] = 255;
              d[i + 1] = 255;
              d[i + 2] = 255;
              d[i + 3] = Math.min(a, Math.min(255, Math.round((intensity - 25) * 1.6)));
            }
          } else {
            const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
            if (luminance > 205) {
              d[i + 3] = 0;
            } else {
              const strength = Math.min(255, Math.max(0, Math.round((210 - luminance) * 2.2)));
              d[i] = 255;
              d[i + 1] = 255;
              d[i + 2] = 255;
              d[i + 3] = Math.min(a, strength);
            }
          }
        }
        ctx.putImageData(imgData, 0, 0);
      } catch {
        setFallback(true);
      }
    };
    img.onerror = () => setFallback(true);
    img.src = src;
  }, [src]);

  if (fallback) {
    return (
      <img
        src={src}
        alt={alt}
        className="max-h-12 object-contain invert mix-blend-screen"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-label={alt}
      className="max-h-12 max-w-full object-contain"
    />
  );
};

export const VerifyCertificatePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { certificates } = useStore();
  const [queryId, setQueryId] = useState(searchParams.get('id') || 'QSA-2026-FE-001');
  const [searchedId, setSearchedId] = useState(searchParams.get('id') || '');
  const [matched, setMatched] = useState<CertificateRecord | null | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [signatures, setSignatures] = useState<{
    techLeadUrl: string;
    ceoUrl: string;
    techLeadName: string;
    ceoName: string;
    techLeadTitle: string;
    ceoTitle: string;
  }>({
    techLeadUrl: '',
    ceoUrl: '',
    techLeadName: '',
    ceoName: '',
    techLeadTitle: 'Technical Lead',
    ceoTitle: 'Founder & CEO',
  });

  // Responsive fixed-ratio scaling
  const containerRef = useRef<HTMLDivElement>(null);
  const certRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateScale = () => {
      const w = el.clientWidth;
      setScale(Math.min(1, w / CERT_W));
    };
    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, [matched]);

  useEffect(() => {
    fetch('/api/certificates/signatures')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) setSignatures((prev) => ({ ...prev, ...data }));
      })
      .catch(() => {});
  }, []);

  const performLookup = useCallback(
    async (idToCheck: string) => {
      const trimmed = idToCheck.trim();
      if (!trimmed) return;
      setLoading(true);
      try {
        const res = await fetch(
          `/api/certificates/verify/${encodeURIComponent(trimmed)}`
        );
        if (res.ok) {
          const data = await res.json();
          setMatched(data.certificate || null);
        } else if (res.status === 404) {
          setMatched(null);
        } else {
          const local = certificates.find(
            (c) => c.certificateId.toLowerCase() === trimmed.toLowerCase()
          );
          setMatched(local || null);
        }
      } catch {
        const local = certificates.find(
          (c) => c.certificateId.toLowerCase() === trimmed.toLowerCase()
        );
        setMatched(local || null);
      } finally {
        setLoading(false);
      }
    },
    [certificates]
  );

  useEffect(() => {
    const paramId = searchParams.get('id');
    if (paramId) {
      setQueryId(paramId);
      setSearchedId(paramId);
      performLookup(paramId);
    }
  }, [searchParams, performLookup]);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = queryId.trim();
    if (!trimmed) return;
    setSearchedId(trimmed);
    setSearchParams({ id: trimmed });
    performLookup(trimmed);
  };

  const verifyUrl =
    typeof window !== 'undefined' && matched
      ? `${window.location.origin}/verify-certificate?id=${encodeURIComponent(matched.certificateId)}`
      : '';

  const handleDownloadPdf = async () => {
    if (!certRef.current || !matched) return;
    setDownloading(true);
    try {
      const dataUrl = await toPng(certRef.current, {
        width: CERT_W,
        height: CERT_H,
        pixelRatio: 2,
        cacheBust: true,
        style: {
          transform: 'scale(1)',
          transformOrigin: 'top left',
        },
      });

      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'pt',
        format: 'a4',
      });

      const page1W = pdf.internal.pageSize.getWidth(); // 841.89 pt
      const page1H = pdf.internal.pageSize.getHeight(); // 595.28 pt
      const margin = 18;
      const maxImgW = page1W - margin * 2;
      const maxImgH = page1H - margin * 2;
      const certRatio = CERT_W / CERT_H;
      let drawW = maxImgW;
      let drawH = drawW / certRatio;
      if (drawH > maxImgH) {
        drawH = maxImgH;
        drawW = drawH * certRatio;
      }
      const drawX = (page1W - drawW) / 2;
      const drawY = (page1H - drawH) / 2;

      // Page 1: Exact Official Certificate (A4 Landscape, comfortable fit)
      pdf.setFillColor(248, 250, 252);
      pdf.rect(0, 0, page1W, page1H, 'F');
      pdf.addImage(dataUrl, 'PNG', drawX, drawY, drawW, drawH);

      // Page 2: Distinct White-Paper Official Credential Summary (A4 Portrait)
      pdf.addPage('a4', 'portrait');
      const p2W = pdf.internal.pageSize.getWidth(); // 595.28 pt
      const p2H = pdf.internal.pageSize.getHeight(); // 841.89 pt
      const padX = 48;

      // Clean white background
      pdf.setFillColor(255, 255, 255);
      pdf.rect(0, 0, p2W, p2H, 'F');

      // Navy letterhead banner
      pdf.setFillColor(9, 13, 22);
      pdf.rect(0, 0, p2W, 108, 'F');
      pdf.setFillColor(217, 159, 41);
      pdf.rect(0, 108, p2W, 3, 'F');

      pdf.setTextColor(255, 255, 255);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(20);
      pdf.text('QineSystems Academy', padX, 50);

      pdf.setTextColor(245, 196, 81);
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(11);
      pdf.text('Official Credential Summary & Verification Record', padX, 74);

      // Credential Metadata Card
      const cardY = 140;
      const cardH = 148;
      pdf.setFillColor(248, 250, 252);
      pdf.setDrawColor(226, 232, 240);
      pdf.setLineWidth(1);
      pdf.roundedRect(padX, cardY, p2W - padX * 2, cardH, 8, 8, 'FD');

      const col1X = padX + 20;
      const col2X = padX + 265;
      const rows = [
        ['RECIPIENT', matched.studentName, 'CERTIFICATE ID', matched.certificateId],
        ['PROGRAM / COURSE', matched.courseTitle, 'ISSUE DATE', matched.issueDate],
        ['CREDENTIAL TYPE', matched.certificateType, 'ISSUING BODY', 'QineSystems Academy'],
      ];
      rows.forEach(([l1, v1, l2, v2], idx) => {
        const y = cardY + 28 + idx * 44;
        pdf.setTextColor(100, 116, 139);
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(8);
        pdf.text(l1, col1X, y);
        pdf.text(l2, col2X, y);

        pdf.setTextColor(15, 23, 42);
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(10.5);
        pdf.text(v1, col1X, y + 15);
        pdf.text(v2, col2X, y + 15);
      });

      // Description Section
      let cursorY = cardY + cardH + 38;
      pdf.setTextColor(15, 23, 42);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(14);
      pdf.text('Credential Description & Assessment Standards', padX, cursorY);

      cursorY += 10;
      pdf.setDrawColor(226, 232, 240);
      pdf.line(padX, cursorY, p2W - padX, cursorY);

      cursorY += 22;
      pdf.setTextColor(51, 65, 85);
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(11);
      const descriptionText =
        `This credential certifies that ${matched.studentName} has successfully completed the ` +
        `structured, instructor-led ${matched.courseTitle} program at QineSystems Academy. The recipient ` +
        `demonstrated practical engineering proficiency through live technical sessions, hands-on ` +
        `assignments, version-controlled workflows, and a final capstone project evaluated against ` +
        `QineSystems Academy industry standards.`;
      const splitDesc = pdf.splitTextToSize(descriptionText, p2W - padX * 2);
      pdf.text(splitDesc, padX, cursorY, { lineHeightFactor: 1.55 });
      cursorY += splitDesc.length * 17 + 16;

      // Key Competencies Covered
      pdf.setTextColor(15, 23, 42);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(12);
      pdf.text('Core Competencies Demonstrated', padX, cursorY);
      cursorY += 20;

      pdf.setTextColor(51, 65, 85);
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(10.5);
      getCourseSkills(matched.courseTitle).forEach((skill) => {
        pdf.text(`•  ${skill.label}`, padX + 8, cursorY);
        cursorY += 18;
      });

      // Authorized Signatories
      cursorY += 16;
      const techLabel = signatures.techLeadName
        ? `${signatures.techLeadName} — ${signatures.techLeadTitle}`
        : signatures.techLeadTitle;
      const ceoLabel = signatures.ceoName
        ? `${signatures.ceoName} — ${signatures.ceoTitle}`
        : signatures.ceoTitle;
      pdf.setTextColor(100, 116, 139);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9.5);
      pdf.text('AUTHORIZED SIGNATORIES', padX, cursorY);
      cursorY += 16;
      pdf.setTextColor(15, 23, 42);
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(10.5);
      pdf.text(`${techLabel}   |   ${ceoLabel}`, padX, cursorY);

      // Clickable Verify Button at the end of the description
      cursorY += 34;
      const btnX = padX;
      const btnY = cursorY;
      const btnW = 240;
      const btnH = 40;
      pdf.setFillColor(9, 13, 22);
      pdf.roundedRect(btnX, btnY, btnW, btnH, 6, 6, 'F');
      pdf.setTextColor(245, 196, 81);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(11.5);
      pdf.text('Verify This Certificate Online ->', btnX + 20, btnY + 24);
      pdf.link(btnX, btnY, btnW, btnH, { url: verifyUrl });

      // Direct verification URL below button
      pdf.setTextColor(100, 116, 139);
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(9);
      pdf.text(`Verification URL: ${verifyUrl}`, padX, btnY + 60);

      // Footer
      pdf.setDrawColor(226, 232, 240);
      pdf.line(padX, p2H - 54, p2W - padX, p2H - 54);
      pdf.setTextColor(148, 163, 184);
      pdf.setFontSize(8.5);
      pdf.text(
        'Issued by QineSystems Academy · Official Digital Credential Record',
        padX,
        p2H - 36
      );

      pdf.save(`${matched.certificateId}-QineSystems-Certificate.pdf`);
    } finally {
      setDownloading(false);
    }
  };

  const skills = matched ? getCourseSkills(matched.courseTitle) : [];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header (spacious & uncluttered, hidden when printing) */}
      <section className="bg-[#090D16] text-white py-12 sm:py-16 relative overflow-hidden print:hidden">
        <div className="absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
            <Logo variant="dark" division="Verification" />
            <Link
              to="/academy"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2 text-xs font-medium text-slate-300 hover:border-cyan-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to QineSystems Academy
            </Link>
          </div>

          <div className="mt-8 space-y-2">
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Verify a Certificate
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl">
              Confirm the authenticity of official certificates issued by QineSystems Academy.
              Enter a Certificate ID or scan a certificate QR code.
            </p>
          </div>

          <form onSubmit={handleVerify} className="mt-7 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={queryId}
                onChange={(e) => setQueryId(e.target.value)}
                placeholder="Enter Certificate ID (e.g. QSA-2026-FE-001)"
                className="w-full rounded-xl border border-slate-700 bg-slate-900/90 pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none font-mono"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition-colors cursor-pointer shrink-0"
            >
              Verify Certificate
            </button>
          </form>

          <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-400">
            <span>Sample IDs:</span>
            {['QSA-2026-FE-001', 'QSA-2026-FE-002', 'QSA-2026-FE-000'].map((sampleId) => (
              <button
                key={sampleId}
                type="button"
                onClick={() => {
                  setQueryId(sampleId);
                  setSearchedId(sampleId);
                  setSearchParams({ id: sampleId });
                  performLookup(sampleId);
                }}
                className="font-mono text-cyan-300 hover:underline cursor-pointer"
              >
                {sampleId}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Verification Output */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500 text-sm">
            Verifying certificate record...
          </div>
        ) : !searchedId ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500 text-sm">
            Enter a Certificate ID above to verify its status.
          </div>
        ) : !matched ? (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8 space-y-3">
            <div className="flex items-center gap-2.5 text-amber-800 font-display text-xl font-bold">
              <ShieldAlert className="h-6 w-6" />
              <span>NOT VERIFIED</span>
            </div>
            <p className="text-sm text-amber-900 leading-relaxed">
              The Certificate ID <span className="font-mono font-bold">{searchedId}</span>{' '}
              could not be confirmed in QineSystems Academy&apos;s official issuance records.
              Please check for typos or contact QineSystems Academy for assistance.
            </p>
            <Link
              to="/contact"
              className="inline-block rounded-lg bg-amber-800 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-700"
            >
              Contact QineSystems Academy
            </Link>
          </div>
        ) : matched.status === 'REVOKED' ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 space-y-3">
            <div className="flex items-center gap-2.5 text-rose-800 font-display text-xl font-bold">
              <ShieldX className="h-6 w-6" />
              <span>REVOKED</span>
            </div>
            <p className="text-sm text-rose-900 leading-relaxed">
              Certificate <span className="font-mono font-bold">{matched.certificateId}</span>{' '}
              is no longer valid and has been revoked by QineSystems Academy.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Valid Verification Summary (hidden when printing) */}
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8 print:hidden">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-emerald-800 font-display text-xl font-bold">
                  <ShieldCheck className="h-6 w-6" />
                  <span>VERIFICATION STATUS: VALID</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    disabled={downloading}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-600 cursor-pointer disabled:opacity-60"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {downloading ? 'Generating PDF...' : 'Download Certificate (PDF)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-3.5 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" /> Print
                  </button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                <div className="rounded-xl bg-white p-4 border border-emerald-100">
                  <p className="text-xs font-mono text-slate-500">Student Name</p>
                  <p className="font-semibold text-slate-900 mt-1">{matched.studentName}</p>
                </div>
                <div className="rounded-xl bg-white p-4 border border-emerald-100">
                  <p className="text-xs font-mono text-slate-500">Certificate ID</p>
                  <p className="font-mono font-semibold text-slate-900 mt-1">
                    {matched.certificateId}
                  </p>
                </div>
                <div className="rounded-xl bg-white p-4 border border-emerald-100">
                  <p className="text-xs font-mono text-slate-500">Course Completed</p>
                  <p className="font-semibold text-slate-900 mt-1">{matched.courseTitle}</p>
                </div>
                <div className="rounded-xl bg-white p-4 border border-emerald-100">
                  <p className="text-xs font-mono text-slate-500">Issuing Organization</p>
                  <p className="font-semibold text-slate-900 mt-1">QineSystems Academy</p>
                </div>
                <div className="rounded-xl bg-white p-4 border border-emerald-100">
                  <p className="text-xs font-mono text-slate-500">Issue Date</p>
                  <p className="font-semibold text-slate-900 mt-1">{matched.issueDate}</p>
                </div>
                <div className="rounded-xl bg-white p-4 border border-emerald-100">
                  <p className="text-xs font-mono text-slate-500">Certificate Type</p>
                  <p className="font-semibold text-slate-900 mt-1">
                    {matched.certificateType}
                  </p>
                </div>
              </div>
            </div>

            {/* Fixed-Ratio Scaled Certificate Container */}
            <div ref={containerRef} className="w-full flex justify-center">
              <div
                style={{
                  width: CERT_W * scale,
                  height: CERT_H * scale,
                }}
                className="relative"
              >
                <div
                  ref={certRef}
                  style={{
                    width: CERT_W,
                    height: CERT_H,
                    transform: `scale(${scale})`,
                    transformOrigin: 'top left',
                  }}
                  className="rounded-3xl border-2 border-amber-500/80 bg-gradient-to-br from-[#050914] via-[#0B1328] to-[#050914] p-12 text-white shadow-2xl relative overflow-hidden flex flex-col justify-between"
                >
                  {/* Subtle Gold Inner Frame & Glows */}
                  <div className="pointer-events-none absolute inset-4 rounded-2xl border border-amber-400/25" />
                  <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />
                  <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />

                  {/* Top Header */}
                  <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-16 w-16 overflow-hidden rounded-2xl border border-amber-400/40 bg-black shadow-lg">
                        <img
                          src="/images/qinesystems-logo.png"
                          alt="QineSystems Emblem"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-display text-3xl font-bold tracking-tight text-white">
                          Qine<span className="text-amber-400">Systems</span>
                        </p>
                        <p className="text-xs italic tracking-[0.22em] text-slate-300 mt-0.5">
                          Learn · Build · Grow
                        </p>
                      </div>
                    </div>

                    <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 border-amber-400 bg-gradient-to-b from-amber-300 via-amber-500 to-amber-700 text-slate-950 shadow-lg shrink-0">
                      <Award className="h-7 w-7 text-slate-950" />
                      <span className="text-[10px] font-bold uppercase tracking-wider mt-0.5">
                        QineSystems
                      </span>
                      <span className="text-[9px] font-mono font-bold uppercase">
                        CERTIFIED
                      </span>
                    </div>
                  </div>

                  {/* Center Body */}
                  <div className="relative text-center space-y-3">
                    <p className="font-display text-3xl font-bold tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 uppercase">
                      {matched.certificateType === 'Certificate of Completion'
                        ? 'CERTIFICATE OF COMPLETION'
                        : matched.certificateType}
                    </p>
                    <div className="mx-auto h-px w-64 bg-gradient-to-r from-transparent via-amber-400/70 to-transparent" />
                    <p className="text-sm italic text-slate-300 pt-1">
                      This is to certify that
                    </p>
                    <h2 className="font-display text-5xl font-bold italic text-amber-300 tracking-wide">
                      {matched.studentName}
                    </h2>
                    <p className="text-sm text-slate-300">
                      has successfully completed the QineSystems course
                    </p>

                    <div className="mx-auto max-w-xl rounded-xl bg-gradient-to-r from-amber-500 via-amber-300 to-amber-500 px-8 py-3 text-slate-950 shadow-lg">
                      <p className="font-display text-2xl font-bold">
                        {matched.courseTitle}
                      </p>
                      {matched.courseTitle.toLowerCase().includes('frontend') && (
                        <p className="text-xs font-semibold tracking-wide text-slate-900">
                          (HTML · CSS · JavaScript · Git &amp; GitHub)
                        </p>
                      )}
                    </div>

                    <p className="text-sm italic text-slate-300 max-w-2xl mx-auto pt-1">
                      and has demonstrated the required knowledge and practical skills
                      through assignments and a final project.
                    </p>
                  </div>

                  {/* 5 Course-Specific Skill Badges */}
                  <div className="relative grid grid-cols-5 gap-4 border-y border-amber-400/20 py-4 text-center text-xs text-slate-300">
                    {skills.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div key={item.label} className="flex flex-col items-center gap-1.5">
                          <Icon className="h-4 w-4 text-amber-400" />
                          <span className="leading-tight">{item.label}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Bottom Signatures, Metadata & QR Code */}
                  <div className="relative grid grid-cols-12 gap-6 items-end">
                    <div className="col-span-3 text-center space-y-1">
                      <div className="h-12 flex items-end justify-center">
                        {signatures.techLeadUrl ? (
                          <SignatureImage
                            src={signatures.techLeadUrl}
                            alt="Technical Lead Signature"
                          />
                        ) : (
                          <span className="text-xs italic text-slate-400">
                            [Upload Signature in Admin]
                          </span>
                        )}
                      </div>
                      <div className="border-t border-amber-400/50 pt-1.5">
                        {signatures.techLeadName && (
                          <p className="text-xs font-bold text-white">
                            {signatures.techLeadName}
                          </p>
                        )}
                        <p className="text-[11px] font-medium text-slate-200">
                          {signatures.techLeadTitle}
                        </p>
                        <p className="text-[10px] text-amber-300/80">QineSystems</p>
                      </div>
                    </div>

                    <div className="col-span-4 text-center space-y-1 text-xs">
                      <p className="text-slate-300">
                        Issued on:{' '}
                        <span className="font-semibold text-white">{matched.issueDate}</span>
                      </p>
                      <p className="font-mono text-amber-300">
                        Certificate ID: {matched.certificateId}
                      </p>
                    </div>

                    <div className="col-span-3 text-center space-y-1">
                      <div className="h-12 flex items-end justify-center">
                        {signatures.ceoUrl ? (
                          <SignatureImage
                            src={signatures.ceoUrl}
                            alt="Founder & CEO Signature"
                          />
                        ) : (
                          <span className="text-xs italic text-slate-400">
                            [Upload Signature in Admin]
                          </span>
                        )}
                      </div>
                      <div className="border-t border-amber-400/50 pt-1.5">
                        {signatures.ceoName && (
                          <p className="text-xs font-bold text-white">
                            {signatures.ceoName}
                          </p>
                        )}
                        <p className="text-[11px] font-medium text-slate-200">
                          {signatures.ceoTitle}
                        </p>
                        <p className="text-[10px] text-amber-300/80">QineSystems</p>
                      </div>
                    </div>

                    <div className="col-span-2 flex flex-col items-end gap-1">
                      <div className="keep-light rounded-lg bg-white p-1.5 shadow">
                        <QRCodeSVG value={verifyUrl} size={68} />
                      </div>
                      <p className="text-[9px] font-mono text-slate-400 text-right">
                        Verify this certificate
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
