import React, { useState, useEffect } from 'react';
import { Play, Terminal, ShieldAlert, Cpu, Eye, CheckSquare, RefreshCw, CheckCircle, XCircle } from 'lucide-react';

export default function AITestSuite() {
  const [testState, setTestState] = useState('idle'); // idle, running, failed, healing, passed
  const [logs, setLogs] = useState([]);
  const [codeLines, setCodeLines] = useState([
    'const authenticateUser = async (user) => {',
    '  if (!user.token) {',
    '    throw new Error("Missing auth credentials");',
    '  }',
    '  // BUG: undefined signature method call causing crashed builds',
    '  const isValid = Crypto.verifySig(user.token, config.app_secret);',
    '  return { user, isValid };',
    '};'
  ]);

  const testCases = [
    { name: 'Auth token validation schema check', status: 'pending', duration: '22ms' },
    { name: 'Cryptographic verifySig transaction handshake', status: 'pending', duration: '45ms' },
    { name: 'Session cache store persistence validation', status: 'pending', duration: '12ms' }
  ];

  const [currentTestCases, setCurrentTestCases] = useState(testCases);

  const appendLog = (msg) => {
    setLogs((prev) => [...prev, `[AI-QA] ${msg}`]);
  };

  const handleRunTests = () => {
    if (testState !== 'idle' && testState !== 'passed') return;
    
    setTestState('running');
    setLogs([]);
    setCurrentTestCases(testCases.map(tc => ({ ...tc, status: 'running' })));
    
    // Step 1: Run tests and fail at test case 2
    setTimeout(() => {
      appendLog('Booting test environments in sandbox...');
      appendLog('Running suite: user_auth_encryption.spec.js');
      
      setCurrentTestCases(prev => [
        { ...prev[0], status: 'passed' },
        { ...prev[1], status: 'running' },
        { ...prev[2], status: 'running' }
      ]);
      appendLog('✓ Test 1 Passed: Auth token validation schema check');
    }, 1000);

    setTimeout(() => {
      setCurrentTestCases(prev => [
        prev[0],
        { ...prev[1], status: 'failed' },
        { ...prev[2], status: 'passed' }
      ]);
      setTestState('failed');
      appendLog('✖ Test 2 Failed: Cryptographic verifySig transaction handshake');
      appendLog('CRITICAL: TypeError: Cannot read properties of undefined (reading \'verifySig\')');
      appendLog('[AI-AGENT] Analyzing failure stack trace. Searching repository definitions...');
    }, 2500);
  };

  const handleSelfHeal = () => {
    if (testState !== 'failed') return;
    setTestState('healing');
    appendLog('[AI-AGENT] Analysis completed. Found missing module export definition for "Crypto" helper.');
    appendLog('[AI-AGENT] Proposing fix: Replace line 6 reference with global crypto module verification API.');

    // Step 2: Mutate code inside editor
    setTimeout(() => {
      setCodeLines([
        'const authenticateUser = async (user) => {',
        '  if (!user.token) {',
        '    throw new Error("Missing auth credentials");',
        '  }',
        '  // AI HEALED: Replaced undefined variable Crypto with local security module helper',
        '  const isValid = SecurityHelper.verify(user.token, config.app_secret);',
        '  return { user, isValid };',
        '};'
      ]);
      appendLog('[AI-AGENT] Code mutated in sandbox storage. Rerunning cryptographic test suites...');
      setCurrentTestCases(prev => [
        prev[0],
        { ...prev[1], status: 'running' },
        prev[2]
      ]);
    }, 2000);

    // Step 3: All tests pass
    setTimeout(() => {
      setCurrentTestCases(prev => [
        prev[0],
        { ...prev[1], status: 'passed' },
        prev[2]
      ]);
      setTestState('passed');
      appendLog('✓ Test 2 Passed: Cryptographic verifySig transaction handshake (Healed dynamically)');
      appendLog('🎉 All test suites successfully verified. Build green! Integration safe to deploy.');
    }, 4000);
  };

  const handleReset = () => {
    setTestState('idle');
    setLogs([]);
    setCodeLines([
      'const authenticateUser = async (user) => {',
      '  if (!user.token) {',
      '    throw new Error("Missing auth credentials");',
      '  }',
      '  // BUG: undefined signature method call causing crashed builds',
      '  const isValid = Crypto.verifySig(user.token, config.app_secret);',
      '  return { user, isValid };',
      '};'
    ]);
    setCurrentTestCases(testCases);
  };

  return (
    <section id="testing" className="py-24 relative overflow-hidden bg-slate-950">
      {/* Glow effect */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-neon-purple/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Autonomous Self-Healing QA Testing
          </h2>
          <p className="text-slate-400">
            Write code, let the AI verify it. When bugs are detected during runtime tests, our autonomous agents analyze the stack traces, rewrite the faulty code block in a sandboxed staging branch, and redeploy.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Mock Code Editor (7 columns) */}
          <div className="lg:col-span-7 glass-card border border-white/10 rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-4">
                <div className="flex items-center gap-1.5 font-mono text-xs text-slate-500">
                  <Terminal className="w-4 h-4 text-neon-purple" />
                  <span>src/security/auth.js</span>
                </div>
                <span className="text-[10px] text-neon-purple bg-neon-purple/5 px-2 py-0.5 rounded border border-neon-purple/20 font-mono">
                  ES6 JavaScript
                </span>
              </div>

              {/* Code Box */}
              <div className="bg-slate-950/80 rounded-xl p-4 font-mono text-xs overflow-x-auto border border-white/5 space-y-1">
                {codeLines.map((line, idx) => (
                  <div 
                    key={idx} 
                    className={`flex items-start ${
                      line.includes('BUG') 
                        ? 'bg-red-500/10 text-red-300 border-l-2 border-red-500 px-1 py-0.5' 
                        : line.includes('AI HEALED')
                        ? 'bg-emerald-500/10 text-emerald-300 border-l-2 border-emerald-500 px-1 py-0.5'
                        : 'text-slate-300'
                    }`}
                  >
                    <span className="w-6 text-slate-600 text-right mr-4 select-none">{idx + 1}</span>
                    <pre className="whitespace-pre">{line}</pre>
                  </div>
                ))}
              </div>
            </div>

            {/* Test runner logs */}
            <div className="mt-5 p-4 rounded-xl bg-slate-950 font-mono text-[10px] text-slate-400 h-28 overflow-y-auto border border-white/5">
              {logs.length === 0 ? (
                <span className="text-slate-600">// Click "Run Automated Test Suite" to start...</span>
              ) : (
                logs.map((l, i) => (
                  <div key={i} className="mb-1">
                    <span className="text-neon-purple mr-1">✦</span> {l}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Test Status Panel (5 columns) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Status Card */}
            <div className="glass-card border border-white/10 rounded-2xl p-6 flex flex-col justify-between flex-1">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <CheckSquare className="w-5 h-5 text-neon-purple" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Suite Controller</span>
                </div>

                <div className="mb-6">
                  <span className="text-[10px] text-slate-500 block mb-1">CURRENT BUILD STATUS</span>
                  <div className="flex items-center gap-2">
                    {testState === 'idle' && (
                      <span className="px-3 py-1 rounded bg-slate-800 border border-slate-700 text-xs font-bold text-slate-400">
                        ○ IDLE
                      </span>
                    )}
                    {testState === 'running' && (
                      <span className="px-3 py-1 rounded bg-cyan-500/10 border border-cyan-500/30 text-xs font-bold text-cyan-400 animate-pulse">
                        ⚡ RUNNING
                      </span>
                    )}
                    {testState === 'failed' && (
                      <span className="px-3 py-1 rounded bg-red-500/10 border border-red-500/30 text-xs font-bold text-red-400 animate-pulse">
                        ✖ BUILD CRASHED
                      </span>
                    )}
                    {testState === 'healing' && (
                      <span className="px-3 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-xs font-bold text-amber-400 animate-pulse">
                        🛡 AI AUTO-HEALING
                      </span>
                    )}
                    {testState === 'passed' && (
                      <span className="px-3 py-1 rounded bg-emerald-500/10 border border-emerald-500/30 text-xs font-bold text-emerald-400 text-glow-green">
                        ✓ PASSED (HEALED)
                      </span>
                    )}
                  </div>
                </div>

                {/* Test Cases List */}
                <div className="space-y-3">
                  {currentTestCases.map((tc) => (
                    <div key={tc.name} className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900 border border-white/5">
                      <div className="flex items-center gap-2 max-w-[80%]">
                        {tc.status === 'pending' && <div className="w-3.5 h-3.5 rounded-full border border-slate-700"></div>}
                        {tc.status === 'running' && <div className="w-3.5 h-3.5 rounded-full border-2 border-cyan-500 border-t-transparent animate-spin"></div>}
                        {tc.status === 'passed' && <CheckCircle className="w-4 h-4 text-neon-green" />}
                        {tc.status === 'failed' && <XCircle className="w-4 h-4 text-red-500" />}
                        <span className="text-[11px] text-slate-300 truncate font-mono">{tc.name}</span>
                      </div>
                      <span className="text-[9px] text-slate-600 font-mono">{tc.duration}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Run Actions */}
              <div className="mt-6 flex flex-col gap-3">
                {testState === 'failed' ? (
                  <button
                    onClick={handleSelfHeal}
                    className="glow-btn w-full py-3 px-4 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-neon-purple to-pink-500 shadow-[0_0_20px_rgba(168,85,247,0.25)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] border border-neon-purple/20 flex items-center justify-center gap-1.5"
                  >
                    <Cpu className="w-4 h-4" /> Trigger AI Self-Heal
                  </button>
                ) : (
                  <button
                    onClick={handleRunTests}
                    disabled={testState === 'running' || testState === 'healing'}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                      testState === 'running' || testState === 'healing'
                        ? 'bg-slate-900 border-white/5 text-slate-600 cursor-not-allowed'
                        : 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-white/20 text-white'
                    }`}
                  >
                    <Play className="w-4 h-4" /> Run Automated Test Suite
                  </button>
                )}

                {(testState === 'passed' || testState === 'failed') && (
                  <button
                    onClick={handleReset}
                    className="w-full py-2.5 px-4 rounded-xl border border-white/5 text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-all text-xs font-semibold flex items-center justify-center gap-1.5"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Reset Visualizer
                  </button>
                )}
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
