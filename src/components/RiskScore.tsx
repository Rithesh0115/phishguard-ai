import { ShieldAlert, ShieldCheck, AlertTriangle, HelpCircle, Activity } from 'lucide-react';
import { ThreatClassification, ThreatSeverity } from '../types/analysis';

interface RiskScoreProps {
  score: number;
  severity: ThreatSeverity;
  classification: ThreatClassification;
  confidence: number;
}

export function RiskScore({ score, severity, classification, confidence }: RiskScoreProps) {
  const getSeverityColor = (severityVal: ThreatSeverity) => {
    switch (severityVal) {
      case 'Critical':
        return {
          text: 'text-[#EF4444]',
          border: 'border-[#EF444440]',
          topBar: 'bg-[#EF4444]',
          stroke: '#EF4444',
        };
      case 'High':
        return {
          text: 'text-orange-500',
          border: 'border-orange-500/40',
          topBar: 'bg-orange-500',
          stroke: '#f97316',
        };
      case 'Medium':
        return {
          text: 'text-[#F59E0B]',
          border: 'border-[#F59E0B40]',
          topBar: 'bg-[#F59E0B]',
          stroke: '#F59E0B',
        };
      case 'Low':
      default:
        return {
          text: 'text-[#10B981]',
          border: 'border-[#10B98140]',
          topBar: 'bg-[#10B981]',
          stroke: '#10B981',
        };
    }
  };

  const style = getSeverityColor(severity);

  const getClassIcon = () => {
    switch (classification) {
      case 'Phishing':
      case 'Malicious':
        return <ShieldAlert className="h-5 w-5 text-[#EF4444]" />;
      case 'Suspicious':
      case 'Spam':
        return <AlertTriangle className="h-5 w-5 text-[#F59E0B]" />;
      case 'Safe':
        return <ShieldCheck className="h-5 w-5 text-[#10B981]" />;
      default:
        return <HelpCircle className="h-5 w-5 text-[#00F5FF]" />;
    }
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {/* 1. Risk Score Card */}
      <div className={`col-span-1 bg-[#121212] border ${style.border} rounded-2xl p-5 flex flex-col items-center justify-center relative overflow-hidden shadow-lg`}>
        <div className={`absolute top-0 left-0 w-full h-1 ${style.topBar}`}></div>
        <span className="text-[10px] font-bold text-[#666] tracking-widest uppercase mb-1 font-mono">
          Risk Score
        </span>
        <div className="flex items-baseline space-x-1">
          <span className="text-4xl font-black font-mono text-white tracking-tight">
            {score}
          </span>
          <span className="text-sm font-mono text-[#444] font-bold">/100</span>
        </div>
      </div>

      {/* 2. Severity Card */}
      <div className="col-span-1 bg-[#121212] border border-[#1A1A1A] rounded-2xl p-5 flex flex-col items-center justify-center shadow-lg">
        <span className="text-[10px] font-bold text-[#666] tracking-widest uppercase mb-1 font-mono">
          Severity
        </span>
        <span className={`text-xl font-extrabold font-mono uppercase tracking-wide ${style.text}`}>
          {severity}
        </span>
      </div>

      {/* 3. Classification Card */}
      <div className="col-span-1 bg-[#121212] border border-[#1A1A1A] rounded-2xl p-5 flex flex-col items-center justify-center shadow-lg">
        <span className="text-[10px] font-bold text-[#666] tracking-widest uppercase mb-1 font-mono">
          Classification
        </span>
        <div className="flex items-center space-x-1.5">
          {getClassIcon()}
          <span className="text-lg font-bold text-white font-mono uppercase tracking-tight">
            {classification}
          </span>
        </div>
      </div>

      {/* 4. Confidence Card */}
      <div className="col-span-1 bg-[#121212] border border-[#1A1A1A] rounded-2xl p-5 flex flex-col items-center justify-center shadow-lg">
        <span className="text-[10px] font-bold text-[#666] tracking-widest uppercase mb-1 font-mono">
          Confidence
        </span>
        <div className="flex items-center space-x-1.5">
          <Activity className="h-4 w-4 text-[#00F5FF]" />
          <span className="text-xl font-extrabold font-mono text-[#00F5FF]">
            {confidence}%
          </span>
        </div>
      </div>
    </div>
  );
}

