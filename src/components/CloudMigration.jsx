import React, { useState, useEffect } from 'react';
import { Database, Server, ChevronRight, Play, Pause, RefreshCw, CheckCircle2, ShieldCheck, ArrowRightLeft } from 'lucide-react';

export default function CloudMigration() {
  const [isMigrating, setIsMigrating] = useState(false);
  const [activeSchema, setActiveSchema] = useState(0);
  const [progress, setProgress] = useState([0, 0, 0, 0]);
  const [speed, setSpeed] = useState(9.4);
  const [log, setLog] = useState('System: Migration queue ready. Select dynamic schema or initialize transfer.');

  const schemas = [
    { name: 'relational_core_db', type: 'PostgreSQL', size: '1.2 TB', status: 'Ready' },
    { name: 'analytics_events_log', type: 'MongoDB', size: '4.8 TB', status: 'Ready' },
    { name: 'user_profiles_cache', type: 'Redis', size: '240 GB', status: 'Ready' },
    { name: 'user_uploaded_blobs', type: 'S3 Buckets', size: '42.8 TB', status: 'Ready' }
  ];

  useEffect(() => {
    let interval;
    if (isMigrating) {
      interval = setInterval(() => {
        // Increment progress of activeSchema
        setProgress((prev) => {
          const next = [...prev];
          if (next[activeSchema] < 100) {
            const step = Math.floor(Math.random() * 5 + 3);
            next[activeSchema] = Math.min(100, next[activeSchema] + step);
            
            // Random log updates during transfer
            const currentName = schemas[activeSchema].name;
            if (next[activeSchema] % 20 === 0 && next[activeSchema] < 100) {
              setLog(`[AI Agent] Transferring chunks of ${currentName}... Integrity checksum passed. Velocity: ${speed.toFixed(1)} GB/s.`);
            }
          } else {
            // Completed current schema. Let's move to next if not all are done.
            const nextIdx = next.findIndex(p => p < 100);
            if (nextIdx !== -1) {
              setActiveSchema(nextIdx);
              setLog(`[System] ${schemas[activeSchema].name} successfully migrated. Initializing handshake for ${schemas[nextIdx].name}...`);
            } else {
              setIsMigrating(false);
              setLog('🎉 Success! All data layers fully migrated to Smart Cloud with zero data loss.');
            }
          }
          return next;
        });

        // Vary migration speed
        if (Math.random() > 0.8) {
          setSpeed((prev) => Math.max(5.2, Math.min(15.4, +(prev + (Math.random() - 0.5) * 1.5).toFixed(1))));
        }
      }, 350);
    }
    return () => clearInterval(interval);
  }, [isMigrating, activeSchema, speed]);

  const handleStart = () => {
    setIsMigrating(!isMigrating);
    if (!isMigrating) {
      setLog(`[Handshake] Spawning autonomous migration pods. Securing tunnel from AWS to Smart Cloud...`);
    } else {
      setLog(`[System] Migration paused. Core database transaction states stored.`);
    }
  };

  const handleReset = () => {
    setIsMigrating(false);
    setProgress([0, 0, 0, 0]);
    setActiveSchema(0);
    setSpeed(9.4);
    setLog('System: Reset completed. Ready to initialize cloud migration pipeline.');
  };

  return (
    <section id="migration" className="py-24 relative overflow-hidden bg-slate-900/60 border-y border-white/5">
      {/* Background Gradients */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[300px] bg-neon-cyan/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Zero-Downtime AI Cloud Migration
          </h2>
          <p className="text-slate-400">
            Intelligent pipeline schemas that dynamically convert, compress, and relocate massive multi-cloud databases to our secure cloud. Completely automated with self-healing integrity checksums.
          </p>
        </div>

        {/* Dashboard Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* List of Schemas (4 Columns) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <span className="text-xs font-bold tracking-wider uppercase text-slate-500 block">Database Assets</span>
            {schemas.map((schema, idx) => (
              <button
                key={schema.name}
                onClick={() => {
                  if (!isMigrating) {
                    setActiveSchema(idx);
                    setLog(`Selected database asset: ${schema.name}. Ready for transfer.`);
                  }
                }}
                disabled={isMigrating}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 ${
                  activeSchema === idx 
                    ? 'glass-card border-neon-cyan/50 bg-neon-cyan/5 shadow-[0_0_20px_rgba(6,182,212,0.15)]' 
                    : 'glass-card border-white/5 hover:border-white/10 bg-slate-950/40'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Database className={`w-4 h-4 ${activeSchema === idx ? 'text-neon-cyan' : 'text-slate-400'}`} />
                    <span className="font-mono text-xs font-bold text-white">{schema.name}</span>
                  </div>
                  <span className="text-[10px] bg-slate-950/60 px-2 py-0.5 rounded border border-white/5 font-mono text-slate-400">
                    {schema.type}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Size: {schema.size}</span>
                  <span className={`font-semibold font-mono ${
                    progress[idx] === 100 
                      ? 'text-neon-green' 
                      : progress[idx] > 0 
                      ? 'text-neon-cyan animate-pulse' 
                      : 'text-slate-500'
                  }`}>
                    {progress[idx] === 100 ? '✓ COMPLETED' : progress[idx] > 0 ? `⚡ ${progress[idx]}%` : 'READY'}
                  </span>
                </div>
                {/* Micro Progress Bar */}
                <div className="w-full bg-slate-950 h-1 rounded-full mt-3 overflow-hidden border border-white/5">
                  <div 
                    className="h-full bg-gradient-to-r from-neon-purple to-neon-cyan transition-all duration-300"
                    style={{ width: `${progress[idx]}%` }}
                  ></div>
                </div>
              </button>
            ))}
          </div>

          {/* Interactive Pipeline Visualizer (8 Columns) */}
          <div className="lg:col-span-8 glass-card border border-white/10 rounded-3xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <Server className="w-5 h-5 text-neon-cyan" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Active Migration Stream</span>
                </div>
                {/* Stats Panel */}
                <div className="flex items-center gap-4 text-xs font-mono">
                  <div className="text-right">
                    <span className="text-[10px] text-slate-500 block">BANDWIDTH</span>
                    <span className="text-white font-bold">{isMigrating ? `${speed.toFixed(1)} GB/s` : '0.0 GB/s'}</span>
                  </div>
                  <div className="w-px h-6 bg-white/15"></div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-500 block">TUNNEL SECURED</span>
                    <span className="text-neon-green font-bold flex items-center gap-0.5">
                      <ShieldCheck className="w-3 h-3" /> YES
                    </span>
                  </div>
                </div>
              </div>

              {/* Dynamic Animated Pipeline Layout */}
              <div className="grid grid-cols-7 gap-1 items-center justify-center py-10 px-4 bg-slate-950/60 rounded-2xl border border-white/5 relative overflow-hidden">
                
                {/* Source Server (Left) */}
                <div className="col-span-2 text-center p-4 rounded-xl border border-white/5 bg-slate-950 flex flex-col items-center">
                  <Server className="w-8 h-8 text-slate-400 mb-2" />
                  <span className="text-xs font-semibold text-white">AWS Cluster</span>
                  <span className="text-[9px] text-slate-500 font-mono">us-east-1.onprem</span>
                </div>

                {/* Flow Animation Vector (Center Grid) */}
                <div className="col-span-3 flex flex-col items-center justify-center relative px-2">
                  <ArrowRightLeft className={`w-6 h-6 mb-2 ${isMigrating ? 'text-neon-cyan animate-spin' : 'text-slate-600'}`} style={{ animationDuration: '6s' }} />
                  
                  {/* Flow Particles */}
                  <div className="w-full h-1 bg-slate-800 rounded-full relative overflow-hidden">
                    {isMigrating && (
                      <>
                        <div className="absolute top-0 w-2 h-full bg-neon-cyan rounded-full animate-ping left-1/4"></div>
                        <div className="absolute top-0 w-2 h-full bg-neon-purple rounded-full animate-ping left-2/4" style={{ animationDelay: '0.4s' }}></div>
                        <div className="absolute top-0 w-2 h-full bg-neon-cyan rounded-full animate-ping left-3/4" style={{ animationDelay: '0.8s' }}></div>
                      </>
                    )}
                  </div>
                  
                  <span className="text-[10px] font-mono text-slate-500 mt-2">
                    {isMigrating ? 'CONVERTING SCHEMAS' : 'TUNNEL IDLE'}
                  </span>
                </div>

                {/* Target Server (Right) */}
                <div className="col-span-2 text-center p-4 rounded-xl border border-neon-cyan/20 bg-slate-950 flex flex-col items-center relative shadow-[0_0_20px_rgba(6,182,212,0.05)]">
                  <Server className="w-8 h-8 text-neon-cyan mb-2 animate-pulse" />
                  <span className="text-xs font-semibold text-white">Smart Cloud</span>
                  <span className="text-[9px] text-neon-cyan font-mono">company-core-node</span>
                </div>
              </div>
            </div>

            {/* Pipeline Controls & Log */}
            <div className="mt-6 pt-4 border-t border-white/5 space-y-4">
              {/* Logger display */}
              <div className="p-3 bg-slate-950 rounded-xl border border-white/5 font-mono text-xs text-slate-400 flex items-start gap-2.5">
                <span className="text-neon-cyan font-bold select-none">&gt;</span>
                <span className="flex-1 leading-5">{log}</span>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={handleStart}
                  className={`flex-1 py-3 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 border transition-all duration-300 ${
                    isMigrating 
                      ? 'bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20' 
                      : 'bg-neon-cyan/10 border-neon-cyan/30 text-neon-cyan hover:bg-neon-cyan/20 shadow-[0_0_20px_rgba(6,182,212,0.1)]'
                  }`}
                >
                  {isMigrating ? (
                    <>
                      <Pause className="w-4 h-4" /> Pause Migration
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-neon-cyan" /> Run Cloud Migration
                    </>
                  )}
                </button>
                <button
                  onClick={handleReset}
                  className="py-3 px-4 rounded-xl border border-white/10 hover:border-white/20 text-slate-400 hover:text-white transition-all text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <RefreshCw className="w-4 h-4" /> Reset
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
