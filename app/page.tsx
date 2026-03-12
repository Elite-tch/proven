"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll(".reveal-on-scroll");
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full bg-background/80 backdrop-blur-xl border-b border-white/5">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:py-5">
          <div className="flex items-center gap-3">
            
            <span className="text-lg md:text-xl font-bold tracking-tight text-white">Provn</span>
          </div>
          <div className="hidden lg:flex items-center gap-10 text-sm font-medium text-slate-200">
            {["infrastructure", "proof.trail", "governance", "terminal"].map((item) => (
              <a key={item} href="#" className="hover:text-primary transition-colors">
                {item}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4 md:gap-6">
            <button className="hidden sm:block text-sm font-semibold text-slate-200 hover:text-white transition-colors">Sign in</button>
            <button className="bright-btn rounded-full px-5 md:px-7 py-2 md:py-2.5 text-[10px] md:text-xs tracking-widest leading-none transition-all">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 hero-glow">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <div className="reveal-on-scroll inline-flex items-center gap-2 mb-8 md:mb-10 text-[10px] uppercase font-black tracking-widest text-primary bg-primary/5 border border-primary/20 px-5 md:px-6 py-1.5 md:py-2 rounded-full">
            <span className="flex h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-primary animate-pulse" />
            L1 Settlement Active
          </div>
          <h1 className="reveal-on-scroll text-4xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6 md:mb-8 leading-[1.1] text-white">
            Send it. <span className="brand-text-gradient">Prove it.</span> <br className="hidden md:block" />
            Move on.
          </h1>
          <p className="reveal-on-scroll mx-auto max-w-2xl text-base md:text-xl text-slate-200 font-medium leading-relaxed mb-10 md:mb-12">
            The professional infrastructure for financial evidence.
            Automate reconciliation with immutable logs anchored to the Flare network.
          </p>
          <div className="reveal-on-scroll flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="bright-btn w-full sm:w-auto rounded-full px-10 py-4 md:py-5 text-sm md:text-base leading-none transition-all">
              Initialize Trial
            </button>
            <button className="w-full sm:w-auto rounded-full bg-white/5 border border-white/10 px-10 py-4 md:py-5 text-sm md:text-base font-bold hover:bg-white/10 transition-all text-white leading-none">
              View Protocol
            </button>
          </div>

          {/* Trust Badges */}
          <div className="reveal-on-scroll mt-20 md:mt-24 flex flex-wrap justify-center gap-8 md:gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
            {["ISO 20022", "SOC2 TYPE II", "BLOCKCHAIN ANCHORED", "GDPR COMPLIANT"].map((badge) => (
              <span key={badge} className="text-[9px] md:text-[10px] font-black tracking-[0.2em]">{badge}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Core Infrastructure Cards */}
      <section className="py-20 md:py-24 px-6 relative">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: <svg className="h-6 w-6 md:h-7 md:w-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
                title: "Instant Capture",
                desc: "Every payment event is captured and structured instantly to ISO 20022 standards.",
                color: "primary"
              },
              {
                icon: <svg className="h-6 w-6 md:h-7 md:w-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
                title: "Immutable Proof",
                desc: "Logs are cryptographically hashed and anchored to the L1 ledger for absolute finality.",
                color: "primary"
              },
              {
                icon: <svg className="h-6 w-6 md:h-7 md:w-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-3.04l.53-.53m8.134-8.134L12 11M3 3l3.39 3.39m0 0L21 21M9 9l5.5 5.5" /></svg>,
                title: "Zero Friction",
                desc: "Automate the evidence trail. Stop wasting hundreds of man-hours on manual reconciliations.",
                color: "primary"
              }
            ].map((feature, i) => (
              <div key={i} className="reveal-on-scroll finance-card group">
                <div className="h-12 w-12 md:h-14 md:w-14 rounded-2xl bg-primary/5 flex items-center justify-center mb-6 md:mb-8 border border-white/5 group-hover:border-primary/20 transition-all">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 md:mb-4 text-white uppercase tracking-tight italic">{feature.title}</h3>
                <p className="text-slate-200 leading-relaxed text-sm font-medium">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Focus Bento-ish */}
      <section className="py-24 md:py-32 px-6 overflow-hidden">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="reveal-on-scroll relative">
              <div className="absolute -inset-10 bg-primary/10 rounded-full blur-[100px] opacity-20" />
              <div className="glass-panel p-2 rounded-[2.5rem] md:rounded-[3.5rem] relative z-10 overflow-hidden">
                <div className="bg-[#050507] rounded-[2.3rem] md:rounded-[3.3rem] p-6 md:p-10 aspect-square flex flex-col">
                  <div className="flex items-center justify-between mb-8 md:mb-12">
                    <div className="flex gap-2">
                      <div className="h-2.5 w-2.5 md:h-3 md:w-3 rounded-full bg-white/5" />
                      <div className="h-2.5 w-2.5 md:h-3 md:w-3 rounded-full bg-white/5" />
                      <div className="h-2.5 w-2.5 md:h-3 md:w-3 rounded-full bg-white/5" />
                    </div>
                    <span className="text-[9px] md:text-[10px] font-mono font-bold text-slate-200 uppercase tracking-widest italic">Protocol Terminal v2.0</span>
                  </div>
                  <div className="flex-1 space-y-6 md:space-y-8 font-mono text-xs md:text-sm">
                    <div className="flex gap-3 md:gap-4">
                      <span className="text-primary font-bold">{">"}</span>
                      <span className="text-white italic">Initializing cross-border audit...</span>
                    </div>
                    <div className="pl-6 border-l border-white/5 space-y-2 md:space-y-3 opacity-60">
                      <p className="text-slate-500 text-xs translate-x-[-1px]">Analyzing 1,242 corridor events...</p>
                      <p className="text-slate-300 text-xs">Mismatch detected in [USD/EUR] settlement.</p>
                      <p className="text-primary font-bold text-xs uppercase tracking-tight">Auto-reconciliation successful.</p>
                    </div>
                    <div className="flex gap-4 pt-6 md:pt-10">
                      <span className="text-primary font-bold animate-pulse">{">"}</span>
                      <span className="text-white italic">Awaiting protocol anchor...</span>
                    </div>
                  </div>
                  <div className="mt-auto h-1.5 md:h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full w-[85%] bg-primary shadow-[0_0_15px_rgba(218,149,28,0.5)]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="reveal-on-scroll space-y-8">
              <div>
                <span className="text-[10px] md:text-[11px] font-black tracking-[0.4em] uppercase text-primary mb-6 block italic">Infrastructure Elite</span>
                <h2 className="text-3xl md:text-6xl font-black text-white leading-tight tracking-tight uppercase">Your ledger, <br /> absolutely verified.</h2>
              </div>
              <p className="text-base md:text-lg text-slate-200 font-medium leading-relaxed">
                Stop hunting through spreadsheets. Provn generates a clean, immutable evidence link for every payment.
                Share it with auditors, partners, or banks in a single click.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                {[
                  "ISO 20022 Data Structuring",
                  "L1 Blockchain Anchoring",
                  "High-Volume API Access",
                  "Auditor-First Dashboards"
                ].map(item => (
                  <div key={item} className="flex items-center gap-3 text-[11px] md:text-xs font-bold text-white uppercase tracking-tighter hover:text-white transition-colors">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary/40" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing - Professional Tier */}
      <section className="py-24 md:py-40 px-6 relative bg-white/[0.01]">
        <div className="mx-auto max-w-7xl">
          <div className="reveal-on-scroll text-center mb-16 md:mb-24">
            <h2 className="text-3xl md:text-6xl font-black text-white mb-6 tracking-tight italic uppercase">Built for Scale.</h2>
            <p className="text-slate-200 font-medium uppercase tracking-[0.2em] text-[10px] md:text-xs">Transparent, professional infrastructure pricing.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
            {[
              { name: "Starter", price: "$0", desc: "For exploratory use-cases." },
              { name: "Executive", price: "$499", desc: "For high-volume brands.", primary: true },
              { name: "Mainnet", price: "Custom", desc: "Unlimited institutional scale." }
            ].map((plan, i) => (
              <div key={plan.name} className={`reveal-on-scroll glass-panel p-10 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] flex flex-col ${plan.primary ? 'border-primary/20 bg-primary/[0.01]' : ''}`}>
                <h4 className="text-2xl font-bold text-white mb-2 uppercase tracking-tight italic">{plan.name}</h4>
                <p className="text-xs md:text-sm text-slate-400 mb-8 md:mb-10 font-medium">{plan.desc}</p>
                <div className="text-4xl md:text-5xl font-black text-white mb-8 md:mb-10 flex items-baseline gap-1 italic">
                  {plan.price}
                  {plan.price.startsWith('$') && <span className="text-[10px] md:text-xs opacity-20 uppercase tracking-widest font-normal not-italic ml-2">/mo</span>}
                </div>
                <div className="space-y-4 mb-10 md:mb-12">
                  {["ISO Validation", "API Access", "ProofRail Sync", "L1 Anchor"].map(f => (
                    <div key={f} className="flex items-center gap-3 text-[10px] md:text-xs font-bold text-white uppercase tracking-widest">
                      <div className="h-1 w-1 rounded-full bg-primary" />
                      {f}
                    </div>
                  ))}
                </div>
                <button className={`w-full py-4 md:py-5 rounded-2xl text-[10px] md:text-xs font-black uppercase tracking-[0.2em] transition-all leading-none ${plan.primary ? 'bright-btn' : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'}`}>
                  Select Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 md:py-32 border-t border-white/5 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 pb-16 md:pb-20 border-b border-white/5">
            <div className="flex items-center gap-3">
              
              <span className="text-xl font-bold tracking-tight text-white uppercase italic">Provn</span>
            </div>
            <div className="flex flex-wrap justify-center gap-8 md:gap-12 text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
              {["Twitter", "LinkedIN", "Discord", "Documentation"].map(link => (
                <a key={link} href="#" className="hover:text-primary transition-colors">{link}</a>
              ))}
            </div>
          </div>
          <div className="pt-8 md:pt-10 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 text-[9px] md:text-[10px] font-black uppercase tracking-[0.5em] text-white text-center">
            <span>© 2026 PROVN PROTOCOL // FINANCE INFRASTRUCTURE</span>
            <span className="hidden md:block">All Evidence Anchored & Verified</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
