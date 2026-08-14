import { AlertTriangle, AlertCircle, Info, ShieldAlert } from 'lucide-react';
import { IndicatorSeverity, SuspiciousIndicator } from '../types/analysis';

interface IndicatorListProps {
  indicators: SuspiciousIndicator[];
}

export function IndicatorList({ indicators }: IndicatorListProps) {
  if (!indicators || indicators.length === 0) {
    return (
      <div className="rounded-xl border border-[#1A1A1A] bg-[#121212] p-4 text-center text-xs text-[#666] font-mono">
        No significant threat indicators flagged in scan.
      </div>
    );
  }

  const getSeverityStyle = (severity: IndicatorSeverity) => {
    switch (severity) {
      case 'Critical':
        return {
          borderLeft: 'border-[#EF4444]',
          badge: 'bg-[#EF444420] text-[#EF4444] border-[#EF444440]',
          icon: <ShieldAlert className="h-4 w-4 text-[#EF4444] shrink-0" />,
        };
      case 'High':
        return {
          borderLeft: 'border-[#EF4444]',
          badge: 'bg-[#EF444420] text-[#EF4444] border-[#EF444440]',
          icon: <AlertTriangle className="h-4 w-4 text-[#EF4444] shrink-0" />,
        };
      case 'Medium':
        return {
          borderLeft: 'border-[#F59E0B]',
          badge: 'bg-[#F59E0B20] text-[#F59E0B] border-[#F59E0B40]',
          icon: <AlertCircle className="h-4 w-4 text-[#F59E0B] shrink-0" />,
        };
      case 'Low':
      default:
        return {
          borderLeft: 'border-[#00F5FF]',
          badge: 'bg-[#00F5FF20] text-[#00F5FF] border-[#00F5FF40]',
          icon: <Info className="h-4 w-4 text-[#00F5FF] shrink-0" />,
        };
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xs font-bold text-[#555] uppercase tracking-widest flex items-center gap-2 font-mono">
        <AlertTriangle className="h-4 w-4 text-[#EF4444]" />
        Suspicious Indicators ({indicators.length})
      </h3>

      <div className="space-y-3">
        {indicators.map((ind, idx) => {
          const style = getSeverityStyle(ind.severity);
          return (
            <div
              key={idx}
              className={`p-3.5 bg-[#121212] border-l-4 ${style.borderLeft} rounded-r-lg border-y border-r border-[#1A1A1A] transition-colors hover:border-[#333]`}
            >
              <div className="flex justify-between items-start mb-1">
                <div className="flex items-center space-x-2">
                  {style.icon}
                  <span className="text-xs font-bold text-white font-sans">{ind.title}</span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono uppercase border ${style.badge}`}
                >
                  {ind.severity}
                </span>
              </div>
              <p className="text-[11px] text-[#888] leading-relaxed font-sans pl-6">
                {ind.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

