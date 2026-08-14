import { Shield, Cpu, Activity } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#1A1A1A] bg-[#0A0A0B]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-8">
        {/* Left Brand Identifier */}
        <div className="flex items-center space-x-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#00F5FF] to-[#0055FF] text-black shadow-lg shadow-[#00F5FF]/10">
            <Shield className="h-5 w-5 text-black stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold tracking-tight text-white text-lg sm:text-xl">
                PhishGuard <span className="text-[#00F5FF]">AI</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00F5FF15] border border-[#00F5FF40] px-2.5 py-0.5 text-[11px] font-medium text-[#00F5FF]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00F5FF] animate-pulse"></span>
                AI ENGINE ACTIVE
              </span>
            </div>
            <p className="hidden sm:block text-xs text-[#666] font-sans">
              AI-Powered Phishing Detection &amp; Threat Intelligence
            </p>
          </div>
        </div>

        {/* Right Status Badge */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 rounded-lg bg-[#121212] border border-[#1A1A1A] px-3 py-1.5 text-xs text-[#888]">
            <Cpu className="h-4 w-4 text-[#10B981]" />
            <span className="hidden md:inline font-mono text-[#666]">Engine:</span>
            <span className="font-mono text-[#10B981] font-medium">Gemini 3.6 Flash</span>
          </div>
          <div className="flex items-center space-x-1.5 rounded-lg bg-[#121212] border border-[#1A1A1A] px-2.5 py-1.5 text-xs text-[#666]">
            <Activity className="h-3.5 w-3.5 text-[#00F5FF] animate-pulse" />
            <span className="hidden sm:inline font-mono">v1.0.0</span>
          </div>
        </div>
      </div>
    </header>
  );
}

