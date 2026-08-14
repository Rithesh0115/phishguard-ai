import { Bot, ShieldCheck, Target, Terminal } from 'lucide-react';

interface AIAnalysisProps {
  summary: string;
  recommendations: string[];
  mitreTechnique?: string;
}

export function AIAnalysis({ summary, recommendations, mitreTechnique }: AIAnalysisProps) {
  return (
    <div className="space-y-6">
      {/* AI Security Analysis */}
      <div>
        <h3 className="text-xs font-bold text-[#555] uppercase tracking-widest mb-3 flex items-center gap-2 font-mono">
          <Bot className="h-4 w-4 text-[#00F5FF]" />
          AI Security Analysis
        </h3>
        <div className="p-4 bg-[#0A0A0B] border border-[#00F5FF20] rounded-xl relative">
          <div className="absolute top-2 right-2 opacity-10 text-[#00F5FF]">
            <Bot className="h-10 w-10" />
          </div>
          <p className="text-sm text-[#AAA] leading-relaxed italic font-sans">
            "{summary}"
          </p>
        </div>
      </div>

      {/* MITRE ATT&CK Matrix Identification */}
      {mitreTechnique && (
        <div>
          <h3 className="text-xs font-bold text-[#555] uppercase tracking-widest mb-3 flex items-center gap-2 font-mono">
            <Target className="h-4 w-4 text-purple-400" />
            MITRE ATT&amp;CK® Matrix
          </h3>
          <div className="p-3 bg-[#1A1A1A] rounded-lg border border-[#333] flex items-center justify-between">
            <span className="text-sm text-white font-mono flex items-center gap-2">
              <Terminal className="h-4 w-4 text-purple-400" />
              {mitreTechnique}
            </span>
            <span className="text-[10px] text-[#666] font-mono uppercase">Initial Access</span>
          </div>
        </div>
      )}

      {/* Recommended Countermeasures */}
      <div>
        <h3 className="text-xs font-bold text-[#555] uppercase tracking-widest mb-3 flex items-center gap-2 font-mono">
          <ShieldCheck className="h-4 w-4 text-[#10B981]" />
          Recommended Actions
        </h3>
        <ul className="space-y-2">
          {recommendations.map((rec, idx) => (
            <li
              key={idx}
              className="flex items-center gap-3 p-2.5 bg-[#121212] rounded-lg border border-[#1A1A1A]"
            >
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#10B981] text-black text-[10px] font-bold font-mono shrink-0">
                {idx + 1}
              </span>
              <span className="text-xs text-[#DDD] font-sans">{rec}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

