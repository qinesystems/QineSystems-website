import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import {
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  Search,
  Award,
  ArrowLeft,
  Printer,
  Code2,
  Monitor,
  GitBranch,
  Terminal,
  Rocket,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Logo } from '../components/Logo';
import type { CertificateRecord } from '../data/academy';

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

        // Detect background luminance from top-left corner pixel
        const bgLum = 0.299 * d[0] + 0.587 * d[1] + 0.114 * d[2];
        const isDarkBg = d[3] > 20 && bgLum < 80;

        for (let i = 0; i < d.length; i += 4) {
          const r = d[i];
          const g = d[i + 1];
          const b = d[i + 2];
          const a = d[i + 3];
          if (a === 0) continue;

          if (isDarkBg) {
            // Dark/black background: remove near-black pixels, turn colored/light ink crisp white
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
            // Light/white background: remove bright pixels, turn dark ink crisp white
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
  const [signatures, setSignatures] = useState<{
    techLeadUrl: string;
    ceoUrl: string;
    techLeadTitle: string;
    ceoTitle: string;
  }>({
    techLeadUrl: '',
    ceoUrl: '',
    techLeadTitle: 'Technical Lead',
    ceoTitle: 'Founder & CEO',
  });

  useEffect(() => {
    fetch('/api/certificates/signatures')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) setSignatures(data);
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
          // Fallback to local state if API unreachable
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

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <section className="bg-[#090D16] text-white py-14 sm:py-18 relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/academy"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-cyan-300 mb-5"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to QineSystems Academy
          </Link>
          <Logo variant="dark" division="Academy · Verification" />
          <h1 className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight">
            Verify a Certificate
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-300">
            Confirm the authenticity of official certificates issued by QineSystems Academy.
            Enter a Certificate ID or scan a certificate QR code.
          </p>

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
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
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
              to="/academy?tab=contact"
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
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-emerald-800 font-display text-xl font-bold">
                  <ShieldCheck className="h-6 w-6" />
                  <span>VERIFICATION STATUS: VALID</span>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-3.5 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 cursor-pointer print:hidden"
                >
                  <Printer className="h-3.5 w-3.5" /> Print Record
                </button>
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
                  <p className="font-semibold text-slate-900 mt-1">
                    {matched.issuingOrganization}
                  </p>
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

            {/* Official QineSystems Academy Black & Gold Certificate */}
            <div className="rounded-3xl border-2 border-amber-500/70 bg-gradient-to-br from-[#050914] via-[#0B1328] to-[#050914] p-7 sm:p-12 text-white shadow-2xl relative overflow-hidden">
              {/* Subtle Gold Corner Accents & Border Frame */}
              <div className="pointer-events-none absolute inset-3 rounded-2xl border border-amber-400/25" />
              <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />

              <div className="relative space-y-7">
                {/* Top Header: Logo + Certified Seal */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="h-14 w-14 overflow-hidden rounded-2xl border border-amber-400/40 bg-black shadow-lg">
                      <img
                        src="/images/qinesystems-logo.png"
                        alt="QineSystems Emblem"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-display text-2xl font-bold tracking-tight text-white">
                        QineSystems{' '}
                        <span className="text-amber-400">Academy</span>
                      </p>
                      <p className="text-xs italic tracking-widest text-slate-300">
                        Learn · Build · Grow
                      </p>
                    </div>
                  </div>

                  {/* Gold Certified Seal */}
                  <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-amber-400 bg-gradient-to-b from-amber-300 via-amber-500 to-amber-700 text-slate-950 shadow-lg shrink-0">
                    <Award className="h-6 w-6 text-slate-950" />
                    <span className="text-[9px] font-bold uppercase tracking-wider mt-0.5">
                      QineSystems
                    </span>
                    <span className="text-[8px] font-mono font-bold uppercase">
                      CERTIFIED
                    </span>
                  </div>
                </div>

                {/* Title & Recipient */}
                <div className="text-center space-y-3 pt-2">
                  <p className="font-display text-xl sm:text-3xl font-bold tracking-[0.18em] text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 uppercase">
                    {matched.certificateType === 'Certificate of Completion'
                      ? 'CERTIFICATE OF COMPLETION'
                      : matched.certificateType}
                  </p>
                  <div className="mx-auto h-px w-48 bg-gradient-to-r from-transparent via-amber-400/70 to-transparent" />
                  <p className="text-xs sm:text-sm italic text-slate-300 pt-1">
                    This is to certify that
                  </p>
                  <h2 className="font-display text-3xl sm:text-5xl font-bold italic text-amber-300 tracking-wide">
                    {matched.studentName}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300">
                    has successfully completed the QineSystems Academy course
                  </p>

                  {/* Gold Course Banner */}
                  <div className="mx-auto max-w-xl rounded-xl bg-gradient-to-r from-amber-500 via-amber-300 to-amber-500 px-6 py-3 text-slate-950 shadow-lg">
                    <p className="font-display text-lg sm:text-2xl font-bold">
                      {matched.courseTitle}
                    </p>
                    {matched.courseTitle.toLowerCase().includes('frontend') && (
                      <p className="text-xs font-semibold tracking-wide text-slate-900">
                        (HTML · CSS · JavaScript · Git &amp; GitHub)
                      </p>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm italic text-slate-300 max-w-xl mx-auto pt-1">
                    and has demonstrated the required knowledge and practical skills
                    through assignments and a final project.
                  </p>
                </div>

                {/* 5 Skill Highlights */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 border-y border-amber-400/20 py-4 text-center text-[11px] text-slate-300">
                  {[
                    { icon: Code2, label: 'Web Development Skills' },
                    { icon: Monitor, label: 'Modern Web Design' },
                    { icon: GitBranch, label: 'Version Control with Git & GitHub' },
                    { icon: Terminal, label: 'JavaScript Programming' },
                    { icon: Rocket, label: 'Problem Solving & Project Delivery' },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="flex flex-col items-center gap-1.5">
                        <Icon className="h-4 w-4 text-amber-400" />
                        <span className="leading-tight">{item.label}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom Footer: Signatures, Issue Date/ID, QR Code */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-end pt-2">
                  {/* Technical Lead Signature */}
                  <div className="sm:col-span-3 text-center space-y-1">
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
                      <p className="text-xs font-semibold text-white">
                        {signatures.techLeadTitle}
                      </p>
                      <p className="text-[11px] text-amber-300/80">
                        {matched.issuingOrganization}
                      </p>
                    </div>
                  </div>

                  {/* Center Date & ID */}
                  <div className="sm:col-span-4 text-center space-y-1 text-xs">
                    <p className="text-slate-300">
                      Issued on:{' '}
                      <span className="font-semibold text-white">{matched.issueDate}</span>
                    </p>
                    <p className="font-mono text-amber-300">
                      Certificate ID: {matched.certificateId}
                    </p>
                  </div>

                  {/* Founder & CEO Signature */}
                  <div className="sm:col-span-3 text-center space-y-1">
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
                      <p className="text-xs font-semibold text-white">
                        {signatures.ceoTitle}
                      </p>
                      <p className="text-[11px] text-amber-300/80">
                        {matched.issuingOrganization}
                      </p>
                    </div>
                  </div>

                  {/* QR Code */}
                  <div className="sm:col-span-2 flex flex-col items-center sm:items-end gap-1">
                    <div className="rounded-lg bg-white p-1.5 shadow">
                      <QRCodeSVG value={verifyUrl} size={68} />
                    </div>
                    <p className="text-[9px] font-mono text-slate-400 text-center sm:text-right">
                      Verify this certificate
                    </p>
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
