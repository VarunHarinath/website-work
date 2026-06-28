import React, { useState } from 'react';
import { Calculator, Hourglass, DollarSign, Bug, ArrowRight } from 'lucide-react';

export default function RoiCalculator() {
  const [dataSize, setDataSize] = useState(10); // in TB
  const [teamSize, setTeamSize] = useState(5); // developers
  const [deployments, setDeployments] = useState(10); // deployments per week

  // Dynamic calculations
  const calculateMigrationTimeSaved = () => {
    // Standard manual migration takes ~2 hours per TB. AI does it in 3 minutes per TB.
    const manualHours = dataSize * 2.5;
    const aiHours = dataSize * 0.05;
    const saved = Math.round(manualHours - aiHours);
    if (saved < 24) return `${saved} Hours`;
    return `${Math.round(saved / 24)} Days`;
  };

  const calculateDollarsPrinted = () => {
    // Estimating ad, arbitrage, and spot allocation yield:
    // Base $1,200 per TB optimization + $8,000 per dev in QA time recovered annually
    const yieldValue = (dataSize * 1500) + (teamSize * 12000) + (deployments * 1800);
    return yieldValue.toLocaleString('en-US', { maximumFractionDigits: 0 });
  };

  const calculateHoursHealed = () => {
    // Developers spend ~4 hours debugging failing builds. AI auto-heals 90% of them.
    const hoursSpent = deployments * teamSize * 2.2;
    const hoursSaved = Math.round(hoursSpent * 0.9);
    return `${hoursSaved.toLocaleString()} Hrs/Yr`;
  };

  return (
    <section id="roi" className="py-24 relative overflow-hidden bg-slate-900/60 border-t border-white/5">
      {/* Glow */}
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-neon-cyan/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Calculate Your AI Return-on-Investment
          </h2>
          <p className="text-slate-400">
            Slide the parameters to match your current operational size. See how much cloud cost we optimize, how much code we heal, and the net-positive revenue printed by our AI models.
          </p>
        </div>

        {/* Calculator Card Frame */}
        <div className="max-w-5xl mx-auto glass-card border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Inputs Section (7 Columns) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center gap-2 mb-4">
              <Calculator className="w-5 h-5 text-neon-cyan" />
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Variables</span>
            </div>

            {/* Slider 1 */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-300 font-medium">Dataset Volume for Migration</span>
                <span className="text-neon-cyan font-bold font-mono bg-neon-cyan/5 px-2.5 py-1 rounded border border-neon-cyan/20">
                  {dataSize} TB
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="250"
                value={dataSize}
                onChange={(e) => setDataSize(Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-neon-cyan"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>1 TB</span>
                <span>250 TB</span>
              </div>
            </div>

            {/* Slider 2 */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-300 font-medium">QA / Engineering Team Size</span>
                <span className="text-neon-purple font-bold font-mono bg-neon-purple/5 px-2.5 py-1 rounded border border-neon-purple/20">
                  {teamSize} Members
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="60"
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-neon-purple"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>1 MEMBER</span>
                <span>60 MEMBERS</span>
              </div>
            </div>

            {/* Slider 3 */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-300 font-medium">Weekly Deployments / Updates</span>
                <span className="text-neon-green font-bold font-mono bg-neon-green/5 px-2.5 py-1 rounded border border-neon-green/20">
                  {deployments} Builds
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="80"
                value={deployments}
                onChange={(e) => setDeployments(Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-neon-green"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>1 BUILD/WK</span>
                <span>80 BUILDS/WK</span>
              </div>
            </div>
          </div>

          {/* Outputs Section (5 Columns) */}
          <div className="lg:col-span-5 bg-slate-950/80 rounded-2xl border border-white/5 p-6 flex flex-col justify-between">
            <div className="space-y-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">Estimated Savings</span>
              
              {/* Output 1 */}
              <div className="flex items-center gap-4">
                <div className="p-3 bg-neon-green/5 rounded-xl border border-neon-green/25 text-neon-green">
                  <DollarSign className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">ANNUAL AI NET YIELD</span>
                  <span className="text-2xl font-bold font-mono text-white text-glow-green">${calculateDollarsPrinted()}</span>
                </div>
              </div>

              {/* Output 2 */}
              <div className="flex items-center gap-4">
                <div className="p-3 bg-neon-cyan/5 rounded-xl border border-neon-cyan/25 text-neon-cyan">
                  <Hourglass className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">MIGRATION TIME REDUCED BY</span>
                  <span className="text-2xl font-bold font-mono text-white text-glow-cyan">{calculateMigrationTimeSaved()}</span>
                </div>
              </div>

              {/* Output 3 */}
              <div className="flex items-center gap-4">
                <div className="p-3 bg-neon-purple/5 rounded-xl border border-neon-purple/25 text-neon-purple">
                  <Bug className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">DEBUG TIME PREVENTED</span>
                  <span className="text-2xl font-bold font-mono text-white text-glow-purple">{calculateHoursHealed()}</span>
                </div>
              </div>
            </div>

            {/* Quick CTA */}
            <a
              href="#terminal"
              className="glow-btn mt-8 py-3.5 px-4 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-primary to-secondary text-center flex items-center justify-center gap-1.5 border border-primary/20 hover:border-primary/50"
            >
              Secure Staging Tokens
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
