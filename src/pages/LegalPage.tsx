import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const LegalPage: React.FC<{ type: 'privacy' | 'terms' }> = ({ type }) => {
  const isPrivacy = type === 'privacy';

  return (
    <div className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-blue-600 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
        </Link>

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
          {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
        </h1>
        <p className="text-xs font-mono text-slate-500">
          Effective Date: November 27, 2026 · QineSystems
        </p>

        {isPrivacy ? (
          <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            <p>
              QineSystems respects your privacy and is committed to protecting the personal
              and organizational information you share with us through our website, project
              inquiry forms, and QineSystems Academy registrations.
            </p>
            <h2 className="font-display text-lg font-bold text-slate-900 pt-2">
              Information We Collect
            </h2>
            <p>
              We collect contact information (name, email, phone number, organization) and
              project or enrollment details voluntarily submitted through our forms.
            </p>
            <h2 className="font-display text-lg font-bold text-slate-900 pt-2">
              How We Use Information
            </h2>
            <p>
              Submitted data is used solely to respond to service consultations, evaluate
              partnerships, process Academy enrollments, and deliver requested updates.
              QineSystems does not sell or rent client or student data to third parties.
            </p>
          </div>
        ) : (
          <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            <p>
              By accessing the QineSystems website and QineSystems Academy resources, you
              agree to comply with these Terms and Conditions.
            </p>
            <h2 className="font-display text-lg font-bold text-slate-900 pt-2">
              Intellectual Property
            </h2>
            <p>
              All QineSystems branding, architectural documentation, Academy curricula, and
              published articles remain the intellectual property of QineSystems unless
              explicitly governed by a separate client software ownership agreement.
            </p>
            <h2 className="font-display text-lg font-bold text-slate-900 pt-2">
              Engagements &amp; Academy Enrollment
            </h2>
            <p>
              Client software projects are governed by dedicated statements of work. Academy
              cohort enrollments are subject to seat availability and payment verification.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
