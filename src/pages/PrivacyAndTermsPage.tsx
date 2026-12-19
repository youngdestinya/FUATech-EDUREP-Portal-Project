import React, { useState, useEffect } from 'react';
import { ShieldCheck, FileText, Cookie } from 'lucide-react';
import { PageHero } from '../components/PageHero';

type PolicyTab = 'privacy' | 'terms' | 'cookies';

export const PrivacyAndTermsPage: React.FC<{ initialTab?: PolicyTab }> = ({ initialTab = 'privacy' }) => {
  const [tab, setTab] = useState<PolicyTab>(initialTab);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  return (
    <div className="bg-[#f5f5f2]">
      <PageHero
        crumbs={[{ label: 'Legal & Data Protection' }]}
        badge="Nigeria Data Protection Act (NDPA) Compliant"
        title="Privacy Policy, Terms of Use & Cookie Governance"
        subtitle="Institutional policies governing fuatech.edu.ng, Enterprise EduERP, Microsoft 365 accounts, and digital verification services."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['privacy', 'Privacy & NDPA Policy', ShieldCheck],
              ['terms', 'Terms of Use & ICT Policy', FileText],
              ['cookies', 'Cookie Policy', Cookie],
            ] as [PolicyTab, string, React.ElementType][]
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer ${
                tab === id ? 'bg-[#004d2b] text-white' : 'bg-white border border-[#d9dfd9] text-[#525e57]'
              }`}
            >
              <Icon className="w-4 h-4 text-[#C8962A]" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#d9dfd9] space-y-5 text-sm text-[#525e57] leading-relaxed">
          {tab === 'privacy' && (
            <>
              <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">Data Protection &amp; Privacy Policy</h2>
              <p>
                The Federal University of Agriculture and Technology (FUATech), Obio Akpa processes applicant, student, staff, and visitor personal data strictly in compliance with the Nigeria Data Protection Act (NDPA) and statutory NUC / JAMB regulations.
              </p>
              <h3 className="font-bold text-[#004d2b]">1. Lawful Basis &amp; Purpose</h3>
              <p>
                Records collected via fuatech.edu.ng and Enterprise EduERP are used exclusively for admissions screening, academic registration, Remita TSA financial reconciliation, Microsoft 365 provisioning, NYSC mobilization, and SHA-256 credential verification.
              </p>
              <h3 className="font-bold text-[#004d2b]">2. Security &amp; Zero-Leakage Commitment</h3>
              <p>
                Role-Based Access Control (RBAC), encrypted session storage, and immutable Registry audit trails safeguard student records. Data inquiries may be directed to <strong>registrar@fuatech.edu.ng</strong> or <strong>ict@fuatech.edu.ng</strong>.
              </p>
            </>
          )}

          {tab === 'terms' && (
            <>
              <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">Terms of Use &amp; ICT Acceptable Use</h2>
              <p>
                Access to fuatech.edu.ng, Enterprise EduERP, Hybrid LMS, E-Library proxies, and @fuatech.edu.ng Microsoft 365 accounts is granted solely for authorized academic, administrative, and public-information purposes.
              </p>
              <h3 className="font-bold text-[#004d2b]">Prohibited Conduct</h3>
              <p>
                Credential sharing, automated scraping of student registries, falsification of Remita RRRs or Senate certificates, and unauthorized probing of university infrastructure constitute serious statutory offenses subject to Senate disciplinary action and Nigerian cybercrime law.
              </p>
            </>
          )}

          {tab === 'cookies' && (
            <>
              <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">Cookie &amp; Local Storage Notice</h2>
              <p>
                FUATech uses strictly necessary browser storage and session cookies to maintain signed-in EduERP RBAC sessions, LMS quiz progress, and accessible navigation preferences. We do not sell user telemetry to third-party advertising networks.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
