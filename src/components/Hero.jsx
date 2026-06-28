import React from 'react';
import { ArrowRight, Terminal, DollarSign, Database, ShieldAlert, Cpu } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-grid-pattern bg-radial-gradient">
      
      {/* Dynamic Animated Ambient Lights */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-[100px] animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

      {/* Decorative Grid Scanning Beam */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-neon-cyan/20 to-transparent animate-beam"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center z-10">
        
        {/* Top Announcement Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-white/10 text-xs font-semibold text-neon-cyan tracking-wide mb-8 animate-float shadow-[0_0_15px_rgba(6,182,212,0.1)]">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-cyan"></span>
          </span>
          AI AGENT OPERATIONAL HUB RELEASED
        </div>

        {/* Main Headings */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1] max-w-5xl mx-auto">
          The AI-Agent Platform That{' '}
          <span className="bg-gradient-to-r from-neon-purple via-pink-500 to-neon-cyan bg-clip-text text-transparent text-glow-purple">
            Generates Value
          </span>{' '}
          On Autopilot.
        </h1>

        <p className="text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed">
          Say goodbye to complex operations. **company** deploys high-velocity autonomous AI agents that optimize cloud data migrations, execute self-healing software tests, and drive real-time automated revenue optimization.
        </p>

        {/* Interactive Call to Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#printer"
            className="glow-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl text-sm font-semibold text-white bg-gradient-to-r from-primary to-secondary shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:shadow-[0_0_40px_rgba(139,92,246,0.55)] border border-primary/20 hover:border-primary/50"
          >
            Deploy Dollar Printer
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#migration"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl text-sm font-semibold text-slate-300 hover:text-white glass-card hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-300"
          >
            Explore Migration Node
          </a>
        </div>

        {/* Hero Interactive Mini-Dashboard Mockup */}
        <div className="max-w-5xl mx-auto rounded-2xl glass-card border border-white/10 p-1.5 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden relative group">
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent"></div>
          
          {/* Dashboard Window Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-slate-950/40 rounded-t-xl">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/50"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500/50"></span>
              <span className="w-3 h-3 rounded-full bg-green-500/50"></span>
              <span className="text-[11px] font-mono text-slate-500 ml-2">agents-core // cluster-09</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono text-neon-cyan bg-neon-cyan/5 px-2.5 py-0.5 rounded border border-neon-cyan/20">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse"></span>
              LIVE LOGGING ENABLED
            </div>
          </div>

          {/* Dashboard Visual Grid */}
          <div className="bg-slate-950/80 p-6 grid grid-cols-2 lg:grid-cols-4 gap-4 text-left rounded-b-xl">
            
            {/* Metric 1 */}
            <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:border-neon-purple/30 transition-all">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-500 font-medium">TOTAL REVENUE (AI)</span>
                <DollarSign className="w-4 h-4 text-neon-green" />
              </div>
              <div className="text-2xl font-bold font-mono text-white tracking-tight text-glow-green">$384,102.85</div>
              <div className="text-[10px] text-neon-green mt-1 flex items-center gap-1">
                <span>▲ +18.4%</span>
                <span className="text-slate-600">vs yesterday</span>
              </div>
            </div>

            {/* Metric 2 */}
            <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:border-neon-cyan/30 transition-all">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-500 font-medium">MIGRATED DATA</span>
                <Database className="w-4 h-4 text-neon-cyan" />
              </div>
              <div className="text-2xl font-bold font-mono text-white tracking-tight text-glow-cyan">48.2 PB</div>
              <div className="text-[10px] text-neon-cyan mt-1 flex items-center gap-1">
                <span>⚡ 8.9 GB/s average</span>
              </div>
            </div>

            {/* Metric 3 */}
            <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:border-neon-purple/30 transition-all">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-500 font-medium">SELF-HEALED BUGS</span>
                <ShieldAlert className="w-4 h-4 text-neon-purple" />
              </div>
              <div className="text-2xl font-bold font-mono text-white tracking-tight text-glow-purple">12,842</div>
              <div className="text-[10px] text-neon-purple mt-1 flex items-center gap-1">
                <span>✓ 99.87% stability rate</span>
              </div>
            </div>

            {/* Metric 4 */}
            <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:border-white/20 transition-all">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-500 font-medium">ACTIVE AGENTS</span>
                <Cpu className="w-4 h-4 text-slate-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-white tracking-tight">154 / 160</div>
              <div className="text-[10px] text-slate-500 mt-1 flex items-center gap-1">
                <span>● 6 queued for scale-out</span>
              </div>
            </div>

          </div>
        </div>
      </div>
      
    </section>
  );
}
