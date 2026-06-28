import { Cpu, Terminal } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/5 pt-16 pb-8 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[200px] bg-neon-purple/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Column 1: Info */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-primary/10 border border-primary/20 text-neon-cyan">
                <Cpu className="w-4 h-4" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">company</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              We compile, deploy, and scale autonomous AI agents designed to handle your database, QA testing, and financial yield generation on autopilot.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="p-2 rounded-lg bg-white/5 border border-white/5 hover:border-white/10 text-slate-400 hover:text-white transition-all" aria-label="Twitter">
                <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 border border-white/5 hover:border-white/10 text-slate-400 hover:text-white transition-all" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 border border-white/5 hover:border-white/10 text-slate-400 hover:text-white transition-all" aria-label="GitHub">
                <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Platform Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4 font-mono">Platform Nodes</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#printer" className="text-slate-500 hover:text-white transition-colors">AI Dollar Printer</a>
              </li>
              <li>
                <a href="#migration" className="text-slate-500 hover:text-white transition-colors">Cloud Migration Stream</a>
              </li>
              <li>
                <a href="#testing" className="text-slate-500 hover:text-white transition-colors">QA Self-Healing Testing</a>
              </li>
              <li>
                <a href="#roi" className="text-slate-500 hover:text-white transition-colors">ROI Yield Calculator</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Tech Specs */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4 font-mono">Tech Specs</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#" className="text-slate-500 hover:text-white transition-colors">Agent SDK v0.9.4</a>
              </li>
              <li>
                <a href="#" className="text-slate-500 hover:text-white transition-colors">Decentralized WebMCP</a>
              </li>
              <li>
                <a href="#" className="text-slate-500 hover:text-white transition-colors">Zero-Knowledge Nodes</a>
              </li>
              <li>
                <a href="#" className="text-slate-500 hover:text-white transition-colors">System Security Protocols</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4 font-mono">Newsletter</h4>
            <p className="text-xs text-slate-500">
              Subscribe to get updates on new AI agents, spot-instances, and testing integrations.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex items-stretch bg-slate-900 border border-white/5 rounded-xl overflow-hidden p-1">
              <input
                type="email"
                placeholder="Enter email address"
                className="flex-1 bg-transparent border-none text-xs text-white px-2 focus:outline-none placeholder-slate-600"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-primary hover:bg-primary-dark text-white text-[11px] font-semibold transition-all"
              >
                Join
              </button>
            </form>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-600 gap-4">
          <span>&copy; {new Date().getFullYear()} company inc. All operations autonomous.</span>
          <div className="flex gap-6 font-mono">
            <a href="#" className="hover:text-slate-400">STATUS: ACTIVE</a>
            <a href="#" className="hover:text-slate-400">TERMS_OF_SERVICE</a>
            <a href="#" className="hover:text-slate-400">PRIVACY_POLICY</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
