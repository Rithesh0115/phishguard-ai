import { Shield, Lock, AlertCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-16 bg-[#0A0A0B] border-t border-[#1A1A1A] px-4 sm:px-8 py-4">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Left Status string */}
        <div className="flex items-center space-x-3">
          <div className="flex h-7 w-7 items-center justify-center rounded bg-[#00F5FF15] border border-[#00F5FF30] text-[#00F5FF]">
            <Shield className="h-3.5 w-3.5" />
          </div>
          <span className="text-[10px] text-[#444] font-mono tracking-wider">
            SYSTEM_STATUS: STABLE // SCAN_MODE: DEEP_NEURAL
          </span>
        </div>

        {/* Security Notice */}
        <div className="flex items-center space-x-4 text-[10px] font-mono text-[#666]">
          <div className="flex items-center space-x-1">
            <Lock className="h-3 w-3 text-[#10B981]" />
            <span>ZERO DATA RETENTION</span>
          </div>
          <span>//</span>
          <div className="flex items-center space-x-1">
            <AlertCircle className="h-3 w-3 text-[#F59E0B]" />
            <span>TRANSIENT AI FORENSICS</span>
          </div>
        </div>

        {/* Copyright & Links */}
        <div className="flex flex-col items-end gap-2">
          <div className="flex gap-6">
            <a href="#" className="text-[10px] font-mono text-[#666] hover:text-[#00F5FF] transition-colors">
              Privacy Protocol
            </a>
            <a href="#" className="text-[10px] font-mono text-[#666] hover:text-[#00F5FF] transition-colors">
              Technical Docs
            </a>
            <a href="#" className="text-[10px] font-mono text-[#666] hover:text-[#00F5FF] transition-colors">
              Security Policy
            </a>
          </div>
          <span className="text-[10px] font-mono text-[#333]">
            © {new Date().getFullYear()} PhishGuard AI · v1.0.0
          </span>
        </div>

      </div>
    </footer>
  );
}

