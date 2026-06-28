import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Shield, ArrowRight, Play } from 'lucide-react';

export default function InteractiveTerminal() {
  const [history, setHistory] = useState([
    { type: 'sys', text: 'company Automated Command Line Interface v0.9.4' },
    { type: 'sys', text: 'Connecting to cluster-09-east node...' },
    { type: 'success', text: 'Secure tunnel established. System idle. Type /help to see options.' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const terminalEndRef = useRef(null);

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history]);

  const handleCommand = (e) => {
    e.preventDefault();
    const cmd = inputVal.trim();
    if (!cmd) return;

    // Add command to history
    setHistory((prev) => [...prev, { type: 'cmd', text: cmd }]);
    setInputVal('');

    const lowerCmd = cmd.toLowerCase();

    // Command logic
    setTimeout(() => {
      if (lowerCmd === '/help') {
        setHistory((prev) => [
          ...prev,
          { type: 'sys', text: 'Available commands:' },
          { type: 'info', text: '  /print    - Trigger rapid AI dollar-printing simulation loop' },
          { type: 'info', text: '  /migrate  - Validate secure data migration checksum structures' },
          { type: 'info', text: '  /test     - Invoke self-healing testing agents on staging repositories' },
          { type: 'info', text: '  /about    - Retrieve company mission guidelines' },
          { type: 'info', text: '  /clear    - Clear terminal logs' }
        ]);
      } else if (lowerCmd === '/clear') {
        setHistory([]);
      } else if (lowerCmd === '/about') {
        setHistory((prev) => [
          ...prev,
          { type: 'sys', text: 'company is an autonomous AI agency operating at the frontier of technology.' },
          { type: 'sys', text: 'We automate cloud migrations, execute self-healing software testing, and' },
          { type: 'sys', text: 'generate financial optimization spreads. Everything is fully agentic.' }
        ]);
      } else if (lowerCmd === '/print') {
        setHistory((prev) => [
          ...prev,
          { type: 'sys', text: 'Initializing high-frequency dollar printing algorithm...' },
          { type: 'success', text: '[AI-HARVEST] NYSE and NASDAQ Arbitrage opportunities locked.' },
          { type: 'success', text: '[AI-HARVEST] Spot-instance compute yields aggregated.' },
          { type: 'success', text: '✔ Secure revenue optimization complete. Printed +$480.95 in 21ms.' }
        ]);
      } else if (lowerCmd === '/migrate') {
        setHistory((prev) => [
          ...prev,
          { type: 'sys', text: 'Scanning active database replication queues...' },
          { type: 'info', text: '  - users_table: COMPRESSED [94% ratio] -> VERIFIED' },
          { type: 'info', text: '  - transactions_log: ENCRYPTED [AES-256] -> VERIFIED' },
          { type: 'success', text: '✔ Integrity handshake completed. 0 packets dropped. Migration secure.' }
        ]);
      } else if (lowerCmd === '/test') {
        setHistory((prev) => [
          ...prev,
          { type: 'sys', text: 'Running self-healing QA engines on: client-routing-gateway' },
          { type: 'info', text: '  - Checking for type mismatches...' },
          { type: 'warning', text: '  ! Detected crash bug on endpoint /v1/checkout signature' },
          { type: 'sys', text: '  - Deploying AI healing script: Mutation code injected.' },
          { type: 'success', text: '✔ Code healed successfully. Redundant tests passed. Build Status: GREEN' }
        ]);
      } else {
        setHistory((prev) => [
          ...prev,
          { type: 'error', text: `Unknown command: "${cmd}". Type /help to list active commands.` }
        ]);
      }
    }, 150);
  };

  const handleShortcut = (cmd) => {
    setInputVal(cmd);
  };

  return (
    <section id="terminal" className="py-24 relative overflow-hidden bg-slate-950">
      
      {/* Dynamic purple/cyan glowing lights */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-neon-purple/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-neon-cyan/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Text */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Interactive AI Console Terminal
          </h2>
          <p className="text-slate-400">
            Interact with our staging server environments. Execute commands to spin up dollar-printing pipelines, cloud schemas, and testing environments.
          </p>
        </div>

        {/* Terminal Box Frame */}
        <div className="max-w-4xl mx-auto glass-card rounded-2xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.6)] overflow-hidden">
          
          {/* Header Controls */}
          <div className="flex items-center justify-between px-4 py-3 bg-slate-950/60 border-b border-white/5">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/60"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500/60"></span>
              <span className="w-3 h-3 rounded-full bg-green-500/60"></span>
              <span className="text-[11px] font-mono text-slate-500 ml-2">guest@company:~</span>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-neon-purple bg-neon-purple/5 px-2 py-0.5 rounded border border-neon-purple/20">
              <Shield className="w-3 h-3" />
              <span>TLS v1.3 SECURED</span>
            </div>
          </div>

          {/* Terminal Console Viewport */}
          <div className="bg-slate-950 p-6 font-mono text-xs text-slate-300 h-80 overflow-y-auto space-y-2 border-b border-white/5">
            {history.map((line, idx) => (
              <div key={idx} className="leading-5">
                {line.type === 'cmd' ? (
                  <div className="flex items-center">
                    <span className="text-neon-cyan mr-2">$</span>
                    <span className="text-white font-bold">{line.text}</span>
                  </div>
                ) : line.type === 'success' ? (
                  <div className="text-neon-green">{line.text}</div>
                ) : line.type === 'error' ? (
                  <div className="text-red-400">{line.text}</div>
                ) : line.type === 'warning' ? (
                  <div className="text-amber-400">{line.text}</div>
                ) : line.type === 'info' ? (
                  <div className="text-slate-400">{line.text}</div>
                ) : (
                  <div className="text-slate-500">{line.text}</div>
                )}
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Terminal Input Form */}
          <form onSubmit={handleCommand} className="flex items-center bg-slate-950 px-4 py-3 relative">
            <span className="text-neon-cyan font-bold font-mono mr-2.5 select-none">$</span>
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Type command (e.g. /help, /print, /migrate, /test)..."
              className="flex-1 bg-transparent border-none text-xs font-mono text-white placeholder-slate-600 focus:outline-none focus:ring-0"
              autoFocus
            />
            <button
              type="submit"
              className="p-1.5 rounded-lg text-slate-500 hover:text-white transition-all bg-white/5 border border-white/10 hover:border-white/20"
              aria-label="Send command"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Quick Click Shortcuts */}
        <div className="mt-6 flex flex-wrap gap-2 justify-center max-w-lg mx-auto">
          <span className="text-[10px] font-mono text-slate-500 self-center mr-1">QUICK CMDS:</span>
          {['/help', '/print', '/migrate', '/test', '/about'].map((cmd) => (
            <button
              key={cmd}
              onClick={() => handleShortcut(cmd)}
              className="px-3 py-1 rounded bg-slate-900 border border-white/5 hover:border-white/15 text-[10px] font-mono text-slate-400 hover:text-neon-cyan transition-all"
            >
              {cmd}
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
