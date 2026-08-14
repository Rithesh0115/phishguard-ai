import { AnalysisResult, UrlFeatures } from '../types/analysis';
import { RiskScore } from './RiskScore';
import { IndicatorList } from './IndicatorList';
import { AIAnalysis } from './AIAnalysis';
import { Globe, Clock, ShieldAlert, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface ResultCardProps {
  result: AnalysisResult;
  urlFeatures?: UrlFeatures | null;
}

export function ResultCard({ result, urlFeatures }: ResultCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyReport = () => {
    const textReport = `PhishGuard AI Threat Analysis Report
===================================
Classification: ${result.classification}
Risk Score: ${result.riskScore}/100
Severity: ${result.severity}
Confidence: ${result.confidence}%
MITRE Technique: ${result.mitreTechnique || 'N/A'}

AI Summary:
${result.summary}

Indicators (${result.indicators.length}):
${result.indicators.map((i) => `- [${i.severity}] ${i.title}: ${i.description}`).join('\n')}

Recommendations:
${result.recommendations.map((r, idx) => `${idx + 1}. ${r}`).join('\n')}
`;
    navigator.clipboard.writeText(textReport);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="analysis-results" className="space-y-6 pt-4 animate-fadeIn">
      {/* Result Section Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1A1A1A] pb-3">
        <div className="flex items-center space-x-2">
          <ShieldAlert className="h-5 w-5 text-[#00F5FF]" />
          <h2 className="text-lg font-bold font-mono tracking-tight text-white uppercase">
            Threat Analysis Forensic Results
          </h2>
          {result.analyzedAt && (
            <span className="flex items-center space-x-1 text-xs font-mono text-[#666] ml-2">
              <Clock className="h-3.5 w-3.5" />
              <span>{result.analyzedAt}</span>
            </span>
          )}
        </div>

        <button
          onClick={handleCopyReport}
          className="inline-flex items-center space-x-1.5 rounded-lg border border-[#1A1A1A] bg-[#121212] px-3 py-1.5 text-xs font-mono text-[#888] transition-colors hover:border-[#333] hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#10B981]" />
              <span className="text-[#10B981]">Report Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-[#666]" />
              <span>Copy Full Report</span>
            </>
          )}
        </button>
      </div>

      {/* Top Section: Prominent Risk Metrics Grid */}
      <RiskScore
        score={result.riskScore}
        severity={result.severity}
        classification={result.classification}
        confidence={result.confidence}
      />

      {/* Local URL Pre-analysis Indicators Card */}
      {urlFeatures && (
        <div className="rounded-xl border border-[#1A1A1A] bg-[#080808] p-4">
          <div className="flex items-center justify-between border-b border-[#1A1A1A] pb-2 mb-3">
            <div className="flex items-center space-x-2">
              <Globe className="h-4 w-4 text-[#00F5FF]" />
              <h4 className="font-mono text-xs font-bold text-white uppercase">
                Local Heuristic Pre-Analysis Markers
              </h4>
            </div>
            <span className="text-[10px] font-mono text-[#666]">
              Client Engine Score: {urlFeatures.heuristicRiskScore}/100
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
            <div className="rounded-lg bg-[#121212] p-2.5 border border-[#1A1A1A]">
              <span className="text-[#555] text-[10px] block uppercase">Protocol</span>
              <span className={urlFeatures.isHttps ? 'text-[#10B981] font-bold' : 'text-[#EF4444] font-bold'}>
                {urlFeatures.isHttps ? 'HTTPS (Secure)' : 'HTTP (Insecure)'}
              </span>
            </div>
            <div className="rounded-lg bg-[#121212] p-2.5 border border-[#1A1A1A]">
              <span className="text-[#555] text-[10px] block uppercase">IP Host Check</span>
              <span className={urlFeatures.hasIpAddress ? 'text-[#EF4444] font-bold' : 'text-[#10B981] font-bold'}>
                {urlFeatures.hasIpAddress ? 'Raw IP Detected' : 'Domain Name'}
              </span>
            </div>
            <div className="rounded-lg bg-[#121212] p-2.5 border border-[#1A1A1A]">
              <span className="text-[#555] text-[10px] block uppercase">Shortener Service</span>
              <span className={urlFeatures.isShortened ? 'text-[#F59E0B] font-bold' : 'text-[#888]'}>
                {urlFeatures.isShortened ? 'Yes (Masked)' : 'No'}
              </span>
            </div>
            <div className="rounded-lg bg-[#121212] p-2.5 border border-[#1A1A1A]">
              <span className="text-[#555] text-[10px] block uppercase">Subdomain Depth</span>
              <span className={urlFeatures.subdomainCount >= 2 ? 'text-[#F59E0B] font-bold' : 'text-[#888]'}>
                {urlFeatures.subdomainCount} subdomains
              </span>
            </div>
          </div>
          <p className="mt-2 text-[11px] text-[#666] font-sans italic">
            Note: {urlFeatures.summaryNote}
          </p>
        </div>
      )}

      {/* Main Results 2-Column Split Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <IndicatorList indicators={result.indicators} />
        <AIAnalysis
          summary={result.summary}
          recommendations={result.recommendations}
          mitreTechnique={result.mitreTechnique}
        />
      </div>
    </div>
  );
}

