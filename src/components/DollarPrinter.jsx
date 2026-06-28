import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Zap, DollarSign, TrendingUp, Cpu, Server, Activity } from 'lucide-react';

export default function DollarPrinter() {
  const [isPrinting, setIsPrinting] = useState(false);
  const [dollars, setDollars] = useState(182902.43);
  const [speed, setSpeed] = useState(2); // Multiplier 1 to 5
  const [logs, setLogs] = useState([
    'System status: ONLINE',
    'AI Model "DollarPrint-v4" loaded successfully.',
    'Ready to receive financial signals.'
  ]);
  const [yieldRate, setYieldRate] = useState(0.42);
  const [chartData, setChartData] = useState([40, 45, 52, 60, 58, 65, 75, 82, 80, 92]);
  const [bills, setBills] = useState([]);
  
  const logContainerRef = useRef(null);
  const nextId = useRef(0);

  // Auto-scroll logs
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  // Main simulator loop
  useEffect(() => {
    let interval;
    if (isPrinting) {
      interval = setInterval(() => {
        // Increment dollars based on speed
        const increment = (Math.random() * 2.5 + 0.5) * speed;
        setDollars((prev) => prev + increment);
        
        // Randomly update yield rate
        if (Math.random() > 0.7) {
          const delta = (Math.random() - 0.5) * 0.1;
          setYieldRate((prev) => Math.max(0.05, Math.min(2.5, +(prev + delta).toFixed(2))));
        }

        // Randomly add a log statement
        if (Math.random() > 0.5) {
          const logTemplates = [
            `Scanned NYSE & Nasdaq order book spreads...`,
            `Arbitrage gap detected: ${ (Math.random() * 0.1).toFixed(3) }% on digital currency indices`,
            `Executed low-latency flash trade, yield: +$${(Math.random() * 10 + 2).toFixed(2)}`,
            `Optimizing ad bidding auctions in real-time...`,
            `Ad inventory bought at $0.04/CPM, sold at $0.18/CPM. Yield optimized.`,
            `Allocated AI compute surplus to spot-market trading nodes.`,
            `Recovered $${(Math.random() * 5 + 1).toFixed(2)} from cloud storage cost overruns`,
            `Self-routing transaction through regional low-fee processing nodes.`
          ];
          const newLog = `[${new Date().toLocaleTimeString()}] ${logTemplates[Math.floor(Math.random() * logTemplates.length)]}`;
          setLogs((prev) => [...prev.slice(-20), newLog]);
        }

        // Spawns a falling bill
        if (Math.random() > 0.4) {
          const newBill = {
            id: nextId.current++,
            left: Math.random() * 90 + 5, // percent
            duration: Math.random() * 2 + 1.5, // seconds
            rotation: Math.random() * 90 - 45, // degrees
            scale: Math.random() * 0.5 + 0.7
          };
          setBills((prev) => [...prev, newBill]);
          
          // Remove bill after animation ends
          setTimeout(() => {
            setBills((prev) => prev.filter(b => b.id !== newBill.id));
          }, newBill.duration * 1000);
        }

        // Add to graph data occasionally
        if (Math.random() > 0.8) {
          setChartData((prev) => [...prev.slice(-14), Math.floor(Math.random() * 40 + 60 + speed * 10)]);
        }

      }, 400 / speed);
    }
    return () => clearInterval(interval);
  }, [isPrinting, speed]);

  const togglePrinting = () => {
    setIsPrinting(!isPrinting);
    const dateStr = new Date().toLocaleTimeString();
    if (!isPrinting) {
      setLogs((prev) => [...prev, `[${dateStr}] [SYSTEM] INITIALIZING AUTONOMOUS REVENUE HARVESTING NODE...`]);
    } else {
      setLogs((prev) => [...prev, `[${dateStr}] [SYSTEM] HARVESTING NODE PAUSED. CURRENT PROFIT SECURED.`]);
    }
  };

  // Convert chartData to SVG points
  const getSvgPoints = () => {
    const width = 500;
    const height = 120;
    const padding = 10;
    const maxVal = Math.max(...chartData, 100);
    const minVal = Math.min(...chartData, 0);
    const range = maxVal - minVal;
    
    return chartData.map((val, index) => {
      const x = padding + (index / (chartData.length - 1)) * (width - 2 * padding);
      const y = height - padding - ((val - minVal) / range) * (height - 2 * padding);
      return `${x},${y}`;
    }).join(' ');
  };

  return (
    <section id="printer" className="py-24 relative overflow-hidden bg-slate-950">
      
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-neon-green/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Falling Dollars Container Overlay */}
      {isPrinting && (
        <div className="dollar-container">
          {bills.map((bill) => (
            <div
              key={bill.id}
              className="dollar-bill"
              style={{
                left: `${bill.left}%`,
                animationDuration: `${bill.duration}s`,
                transform: `scale(${bill.scale}) rotate(${bill.rotation}deg)`,
              }}
            >
              $
            </div>
          ))}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Text */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Autonomous AI Dollar Printing
          </h2>
          <p className="text-slate-400">
            Deploy self-optimizing arbitrage and transactional agents. Our AI model crawls decentralized marketplaces, ad networks, and server spot pools to print pure net-revenue on autopilot.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Controls Card */}
          <div className="lg:col-span-1 glass-card glass-card-glow rounded-2xl border border-white/10 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Cpu className="w-5 h-5 text-neon-green" />
                <span className="text-xs font-semibold tracking-wider uppercase text-slate-500">Controller Module</span>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2">Print Parameters</h3>
              <p className="text-xs text-slate-400 mb-6">
                Adjust computation allocations. High frequency levels generate larger arbitrage opportunities but consume more system resources.
              </p>

              {/* Status Display */}
              <div className="mb-6 p-4 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-500 block">ENGINE STATUS</span>
                  <span className={`text-sm font-bold font-mono tracking-wide ${isPrinting ? 'text-neon-green text-glow-green' : 'text-slate-500'}`}>
                    {isPrinting ? '● OPERATIONAL' : '○ STANDBY'}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-500 block">YIELD VELOCITY</span>
                  <span className="text-sm font-bold font-mono text-white flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-yellow-500" />
                    {(speed * yieldRate).toFixed(2)}x/s
                  </span>
                </div>
              </div>

              {/* Speed Slider */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-medium">Compute Allocation Level</span>
                  <span className="text-neon-green font-bold font-mono">{speed}x CPU</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-neon-green"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>LEVEL 1 (ECO)</span>
                  <span>LEVEL 5 (OVERCLOCK)</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <button
              onClick={togglePrinting}
              className={`glow-btn w-full py-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 border transition-all duration-300 ${
                isPrinting
                  ? 'bg-red-500/10 border-red-500/30 text-red-400 hover:bg-red-500/20 hover:border-red-500/50'
                  : 'bg-neon-green/10 border-neon-green/30 text-neon-green hover:bg-neon-green/20 hover:border-neon-green/50 shadow-[0_0_20px_rgba(16,185,129,0.1)]'
              }`}
            >
              {isPrinting ? (
                <>
                  <Pause className="w-4 h-4" />
                  Pause AI Harvester
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-neon-green" />
                  Activate Dollar Printer
                </>
              )}
            </button>
          </div>

          {/* Odometer & Stats Dashboard Card */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            
            {/* Odometer Section */}
            <div className="glass-card rounded-2xl border border-white/10 p-6 flex flex-col justify-between flex-1">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-neon-green" />
                  <span className="text-xs font-semibold tracking-wider uppercase text-slate-500">Live Yield Node</span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono bg-slate-900 px-2 py-1 rounded border border-white/5">
                  ID: PRT_NODE_09X
                </span>
              </div>

              {/* Main Counter Display */}
              <div className="py-6 text-center lg:text-left">
                <span className="text-[11px] text-slate-500 block mb-1">TOTAL DOLLARS SECURED BY AI AGENTS</span>
                <div className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-mono text-white tracking-tight flex items-center justify-center lg:justify-start gap-1">
                  <span className="text-neon-green text-glow-green">$</span>
                  <span className="text-white">
                    {dollars.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              {/* Dynamic Mini SVG Graph */}
              <div className="mt-4 pt-4 border-t border-white/5">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                  <span className="flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5 text-neon-cyan" />
                    Accumulated Yield Curve
                  </span>
                  <span className="font-mono text-neon-green">+{(speed * yieldRate * 2.4).toFixed(2)}% rate delta</span>
                </div>
                <div className="h-28 w-full bg-slate-950/50 rounded-xl overflow-hidden border border-white/5 flex items-end relative">
                  <svg className="w-full h-full text-neon-green" viewBox="0 0 500 120" preserveAspectRatio="none">
                    {/* Fill Under Path */}
                    <path
                      d={`M10,120 L${getSvgPoints()} L490,120 Z`}
                      fill="url(#grad)"
                      opacity="0.15"
                      className="transition-all duration-500"
                    />
                    {/* Line Path */}
                    <polyline
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      points={getSvgPoints()}
                      className="transition-all duration-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]"
                    />
                    <defs>
                      <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>

            {/* Console Log Terminal Section */}
            <div className="glass-card rounded-2xl border border-white/10 p-4 bg-slate-950/95 font-mono text-[11px] h-48 flex flex-col justify-between">
              <div className="flex items-center justify-between pb-2 border-b border-white/5 text-slate-500">
                <div className="flex items-center gap-1.5">
                  <Server className="w-3.5 h-3.5 text-slate-400" />
                  <span>harvester-terminal // logs</span>
                </div>
                <span>FPS: 60.0</span>
              </div>
              <div 
                ref={logContainerRef}
                className="flex-1 overflow-y-auto space-y-1.5 py-3 text-slate-400 scrollbar-none"
              >
                {logs.map((log, idx) => (
                  <div key={idx} className="leading-5 break-words">
                    <span className="text-neon-cyan mr-1.5">&gt;</span>
                    {log}
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
