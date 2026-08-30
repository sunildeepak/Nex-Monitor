import React from 'react';
import { WHY_CHOOSE_LIST, DATA_SECURITY_PROTOCOLS } from '../data/companyData';
import {
  Clock4,
  Zap,
  Sliders,
  Cpu,
  FileCheck,
  TrendingDown,
  Handshake,
  CheckCircle2,
  Award,
  Shield,
  ShieldCheck,
  Lock,
  KeyRound,
  Server,
  FileText,
  Eye,
  RefreshCw,
  Check,
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Clock4: <Clock4 className="w-5 h-5 text-cyan-400" />,
  Zap: <Zap className="w-5 h-5 text-lime-400" />,
  Sliders: <Sliders className="w-5 h-5 text-sky-400" />,
  Cpu: <Cpu className="w-5 h-5 text-indigo-400" />,
  FileCheck: <FileCheck className="w-5 h-5 text-emerald-400" />,
  TrendingDown: <TrendingDown className="w-5 h-5 text-teal-400" />,
  Handshake: <Handshake className="w-5 h-5 text-cyan-300" />,
};

export const WhyChooseSection: React.FC = () => {
  return (
    <section id="why-us" className="py-16 md:py-24 bg-slate-950/90 relative border-b border-slate-800/60">
      {/* Background glow accents */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-3/4 h-96 bg-cyan-900/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>STRATEGIC COMPETITIVE ADVANTAGE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading uppercase tracking-tight">
            Why Choose <span className="text-cyan-400">NexMonitor</span>
          </h2>
          <p className="mt-2 text-slate-400 text-sm sm:text-base">
            Engineered from the ground up to deliver responsive, transparent, and scalable NOC operational excellence.
          </p>
        </div>

        {/* 6 Core Differentiators Grid (Items 1-6) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {WHY_CHOOSE_LIST.slice(0, 6).map((item) => {
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-slate-900/90 border border-slate-800 p-6 transition-all duration-300 hover:border-cyan-500/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-950/20 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                      {iconMap[item.icon] || <CheckCircle2 className="w-5 h-5 text-cyan-400" />}
                    </div>

                    {item.metric && (
                      <span className="px-2.5 py-1 rounded-md bg-slate-950 text-cyan-300 border border-cyan-500/30 text-[11px] font-mono font-semibold">
                        {item.metric}
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="font-mono text-xs text-slate-500 font-bold">0{item.id}.</span>
                    <h3 className="text-lg font-bold text-white font-heading uppercase tracking-wide">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center gap-2 text-[11px] font-mono text-cyan-400/90">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>Enterprise Ready</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Data Security Protocols Block (Placed ABOVE Long-Term Partnership) */}
        <div className="rounded-3xl bg-gradient-to-b from-slate-900/95 to-slate-950 border border-emerald-500/30 shadow-2xl shadow-emerald-950/20 overflow-hidden relative mb-12">
          {/* Subtle top indicator line */}
          <div className="h-1 w-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500" />

          <div className="p-6 sm:p-8 lg:p-10">
            {/* Security Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-slate-800/80">
              <div className="space-y-2 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>ENTERPRISE SECURITY ASSURANCE</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading uppercase tracking-tight">
                  {DATA_SECURITY_PROTOCOLS.title}
                </h3>

                <p className="text-base sm:text-lg font-semibold text-emerald-300 font-heading">
                  {DATA_SECURITY_PROTOCOLS.subtitle}
                </p>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed pt-1">
                  {DATA_SECURITY_PROTOCOLS.description}
                </p>
              </div>

              {/* Security Shield Badge */}
              <div className="flex-shrink-0 flex items-center gap-3 p-4 rounded-2xl bg-slate-950/80 border border-emerald-500/20">
                <div className="w-12 h-12 rounded-xl bg-emerald-950 flex items-center justify-center text-emerald-400 border border-emerald-500/30">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase text-emerald-400 font-bold">Zero-Trust Aligned</div>
                  <div className="text-sm font-bold text-white">13 Security Guardrails</div>
                  <div className="text-[11px] text-slate-400 font-mono">100% Audit Tracked</div>
                </div>
              </div>
            </div>

            {/* Key Highlights Subtitle */}
            <div className="mt-8 mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-4 w-1 bg-emerald-400 rounded-full" />
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
                  KEY HIGHLIGHTS:
                </span>
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                Standard Operational Compliance
              </span>
            </div>

            {/* Key Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {DATA_SECURITY_PROTOCOLS.highlights.map((highlight, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/90 hover:border-emerald-500/40 hover:bg-slate-900/60 transition-all group"
                >
                  <div className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-emerald-950/90 border border-emerald-500/40 flex items-center justify-center text-emerald-400 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-xs sm:text-sm font-semibold text-slate-100 group-hover:text-emerald-300 transition-colors">
                      {highlight.title}
                    </div>
                    <p className="text-[11px] sm:text-xs text-slate-400 leading-snug">
                      {highlight.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Security Bottom Bar */}
            <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-mono">
              <div className="flex items-center gap-2 text-slate-300">
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
                <span>Strict Non-Disclosure & Customer Infrastructure Segregation</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-emerald-400 font-semibold">
                  MFA Protected
                </span>
                <span className="px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-cyan-400 font-semibold">
                  Read-Only Telemetry
                </span>
                <span className="px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-blue-400 font-semibold">
                  Full Audit Trails
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 7. Long-Term Partnership (Positioned directly below Data Security Protocols) */}
        {WHY_CHOOSE_LIST[6] && (
          <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/40 border border-cyan-500/30 p-6 sm:p-8 transition-all duration-300 hover:border-cyan-500/60 hover:shadow-xl hover:shadow-cyan-950/20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-3 max-w-3xl">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-cyan-500/30 text-cyan-400">
                    {iconMap[WHY_CHOOSE_LIST[6].icon] || <Handshake className="w-5 h-5" />}
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-xs text-cyan-400 font-bold">0{WHY_CHOOSE_LIST[6].id}.</span>
                    <h3 className="text-xl font-bold text-white font-heading uppercase tracking-wide">
                      {WHY_CHOOSE_LIST[6].title}
                    </h3>
                  </div>
                </div>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {WHY_CHOOSE_LIST[6].description}
                </p>
              </div>

              <div className="flex-shrink-0 flex items-center gap-4">
                <span className="px-4 py-2 rounded-xl bg-slate-950 text-cyan-300 border border-cyan-500/40 text-xs sm:text-sm font-mono font-semibold">
                  {WHY_CHOOSE_LIST[6].metric}
                </span>
                <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-cyan-400">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  <span>Strategic Extension</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

