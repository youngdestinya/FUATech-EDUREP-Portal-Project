import React, { useState } from 'react';
import {
  Activity,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Headphones,
  Phone,
  Mail,
  ShieldCheck,
  Server,
} from 'lucide-react';

interface SystemService {
  id: string;
  name: string;
  status: 'Operational' | 'Degraded';
  latency: string;
  uptime: string;
  detail: string;
}

const CAMPUS_SERVICES: SystemService[] = [
  { id: 'eduerp', name: 'Enterprise EduERP', status: 'Operational', latency: '42ms', uptime: '99.98%', detail: 'Course Reg, Results & Student Records' },
  { id: 'lms', name: 'Hybrid LMS Classroom', status: 'Operational', latency: '58ms', uptime: '99.95%', detail: 'CCMAS Lectures, Quizzes & Obio-AI' },
  { id: 'm365', name: 'Microsoft 365 / Entra ID', status: 'Operational', latency: '36ms', uptime: '99.99%', detail: '@fuatech.edu.ng & @student.fuatech.edu.ng' },
  { id: 'remita', name: 'Remita TSA Gateway', status: 'Operational', latency: '112ms', uptime: '99.92%', detail: 'RRR Generation & Automated Bursary Sync' },
  { id: 'elibrary', name: 'E-Library & OpenAlex', status: 'Operational', latency: '74ms', uptime: '99.97%', detail: 'Open Access Discovery & 100L Study Guides' },
  { id: 'cbt', name: 'Biometric CBT Servers', status: 'Operational', latency: '29ms', uptime: '99.96%', detail: 'Obio Akpa 500-Seat Exam Hall Cluster' },
];

export const PortalSystemStatusBar: React.FC = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="no-print bg-[#052918] border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-2 text-left hover:text-[#e8b84b] transition-colors cursor-pointer"
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
            <span className="font-bold text-emerald-100">All 6 Campus IT Systems Operational</span>
            <span className="hidden sm:inline text-emerald-200/75 font-mono text-[11px]">• 99.97% Uptime (DICT NOC)</span>
            {expanded ? <ChevronUp className="w-3.5 h-3.5 text-[#e8b84b]" /> : <ChevronDown className="w-3.5 h-3.5 text-[#e8b84b]" />}
          </button>

          <div className="flex items-center gap-3 text-[11px] text-emerald-100/85">
            <a href="mailto:ict@fuatech.edu.ng" className="hidden md:inline-flex items-center gap-1 hover:text-[#e8b84b]">
              <Headphones className="w-3.5 h-3.5 text-[#e8b84b]" />
              <span>ICT Helpdesk: ict@fuatech.edu.ng</span>
            </a>
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="px-2.5 py-0.5 rounded-md bg-white/10 hover:bg-white/20 text-[#e8b84b] font-bold cursor-pointer"
            >
              {expanded ? 'Hide Status' : 'System Status'}
            </button>
          </div>
        </div>

        {expanded && (
          <div className="mt-3 pt-3 pb-2 border-t border-white/10 space-y-3">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {CAMPUS_SERVICES.map((svc) => (
                <div
                  key={svc.id}
                  className="p-3 rounded-xl bg-white/[0.06] border border-white/10 flex items-start justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Server className="w-3.5 h-3.5 text-[#e8b84b] shrink-0" />
                      <span className="truncate">{svc.name}</span>
                    </div>
                    <div className="text-[11px] text-emerald-100/70 mt-0.5 truncate">{svc.detail}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-300">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{svc.status}</span>
                    </div>
                    <div className="text-[10px] font-mono text-emerald-200/70">{svc.uptime} • {svc.latency}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-[#004d2b]/80 border border-[#C8962A]/30 text-[11px]">
              <div className="flex flex-wrap items-center gap-4 text-emerald-100">
                <span className="inline-flex items-center gap-1.5 font-bold text-[#e8b84b]">
                  <Activity className="w-3.5 h-3.5" />
                  <span>DICT 24/7 Support &amp; Emergency Desk</span>
                </span>
                <a href="mailto:ict@fuatech.edu.ng" className="inline-flex items-center gap-1 hover:text-[#e8b84b]">
                  <Mail className="w-3.5 h-3.5" /> ict@fuatech.edu.ng
                </a>
                <span className="inline-flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-[#e8b84b]" /> +234 (0) 803 461 6195 (Ext. 201)
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-emerald-200/80">
                <ShieldCheck className="w-3.5 h-3.5 text-[#e8b84b]" />
                <span>Zero-Trust NDPA Monitored</span>
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
