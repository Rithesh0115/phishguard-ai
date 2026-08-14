import { useState, FormEvent } from 'react';
import { Mail, MessageSquare, Link as LinkIcon, Search, Loader2, Sparkles, AlertCircle, RefreshCw, ShieldAlert } from 'lucide-react';
import { InputType, AnalysisResult, UrlFeatures, SampleExample } from '../types/analysis';
import { analyzeUrlHeuristics } from '../utils/urlAnalyzer';
import { analyzeThreat } from '../services/geminiService';

interface AnalyzerProps {
  onAnalysisStart: () => void;
  onAnalysisComplete: (result: AnalysisResult, urlFeatures: UrlFeatures | null) => void;
  isAnalyzing: boolean;
}

const EXAMPLES: SampleExample[] = [
  {
    id: 'ex-email',
    type: 'email',
    title: 'Bank Verification Phish',
    description: 'Fake banking urgency email asking for immediate verification link click.',
    content: `Subject: URGENT: Your Security Account Has Been Temporarily Suspended!

Dear Valued Customer,

We detected suspicious login attempts from an unknown IP address on your account. For your protection, your access has been temporarily restricted.

You must verify your identity immediately within 24 hours to prevent permanent closure of your account.

Click here to verify your account credentials:
http://secure-update-banking-portal.xyz/verify/account?id=89234

Do not ignore this notification.

Sincerely,
Global Online Banking Security Team`,
  },
  {
    id: 'ex-sms',
    type: 'message',
    title: 'Financial Reward SMS',
    description: 'Unsolicited prize money SMS requesting verification details.',
    content: 'Congratulations! You have won a ₹50,000 reward from Global Rewards. Claim your prize now before it expires by verifying your account at http://bit.ly/claim-50k-reward-now',
  },
  {
    id: 'ex-url',
    type: 'url',
    title: 'Look-alike Login URL',
    description: 'Insecure http link with authentication keywords and suspicious subdomains.',
    content: 'http://secure-login-account-update.com/verify/credentials',
  },
];

export function Analyzer({ onAnalysisStart, onAnalysisComplete, isAnalyzing }: AnalyzerProps) {
  const [activeTab, setActiveTab] = useState<InputType>('email');
  const [inputContent, setInputContent] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleTabChange = (type: InputType) => {
    setActiveTab(type);
    setErrorMessage(null);
  };

  const handleLoadExample = (example: SampleExample) => {
    setActiveTab(example.type);
    setInputContent(example.content);
    setErrorMessage(null);
  };

  const handleClear = () => {
    setInputContent('');
    setErrorMessage(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = inputContent.trim();

    if (!trimmed) {
      setErrorMessage('Please paste or type content into the analyzer box above.');
      return;
    }

    setErrorMessage(null);
    onAnalysisStart();

    try {
      let localFeatures: UrlFeatures | null = null;

      if (activeTab === 'url' || trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
        localFeatures = analyzeUrlHeuristics(trimmed);
      }

      const result = await analyzeThreat(trimmed, activeTab, localFeatures || undefined);
      onAnalysisComplete(result, localFeatures);
    } catch (err: any) {
      console.error('Analysis submission error:', err);
      setErrorMessage(err.message || 'Threat analysis failed. Please check your network connection.');
    }
  };

  return (
    <div className="rounded-2xl border border-[#1A1A1A] bg-[#080808] p-6 sm:p-8 shadow-2xl">
      {/* Mode Navigation Tabs */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#1A1A1A] pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-[#00F5FF]" />
            Threat Analyzer
          </h2>
          <p className="text-xs sm:text-sm text-[#888] mt-0.5 font-sans">
            Enter suspicious data below to perform deep forensic analysis.
          </p>
        </div>

        <div className="flex w-full sm:w-auto rounded-lg bg-[#121212] p-1 border border-[#1A1A1A]">
          <button
            type="button"
            onClick={() => handleTabChange('email')}
            className={`flex flex-1 sm:flex-initial items-center justify-center space-x-2 rounded-md px-4 py-2 text-xs font-mono font-semibold transition-all ${
              activeTab === 'email'
                ? 'bg-[#1A1A1A] text-[#00F5FF] border border-[#333] shadow-lg'
                : 'text-[#666] hover:text-[#888] hover:bg-[#1A1A1A]/50'
            }`}
          >
            <Mail className="h-4 w-4" />
            <span>EMAIL</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabChange('message')}
            className={`flex flex-1 sm:flex-initial items-center justify-center space-x-2 rounded-md px-4 py-2 text-xs font-mono font-semibold transition-all ${
              activeTab === 'message'
                ? 'bg-[#1A1A1A] text-[#00F5FF] border border-[#333] shadow-lg'
                : 'text-[#666] hover:text-[#888] hover:bg-[#1A1A1A]/50'
            }`}
          >
            <MessageSquare className="h-4 w-4" />
            <span>MESSAGE</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabChange('url')}
            className={`flex flex-1 sm:flex-initial items-center justify-center space-x-2 rounded-md px-4 py-2 text-xs font-mono font-semibold transition-all ${
              activeTab === 'url'
                ? 'bg-[#1A1A1A] text-[#00F5FF] border border-[#333] shadow-lg'
                : 'text-[#666] hover:text-[#888] hover:bg-[#1A1A1A]/50'
            }`}
          >
            <LinkIcon className="h-4 w-4" />
            <span>URL</span>
          </button>
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block font-mono text-xs font-semibold text-[#888] uppercase tracking-wider">
              {activeTab === 'email' && 'Suspicious Email Content'}
              {activeTab === 'message' && 'Suspicious SMS or Chat Message'}
              {activeTab === 'url' && 'Suspicious Target URL'}
            </label>
            {inputContent && (
              <button
                type="button"
                onClick={handleClear}
                className="text-xs font-mono text-[#666] hover:text-[#888] transition-colors flex items-center space-x-1"
              >
                <RefreshCw className="h-3 w-3" />
                <span>Clear</span>
              </button>
            )}
          </div>

          {activeTab === 'url' ? (
            <div className="relative">
              <input
                type="url"
                value={inputContent}
                onChange={(e) => setInputContent(e.target.value)}
                placeholder="https://example.com/login"
                disabled={isAnalyzing}
                className="w-full rounded-xl border border-[#1A1A1A] bg-[#0D0D0D] px-4 py-3.5 text-sm text-[#00F5FF] placeholder:text-[#333] font-mono focus:border-[#00F5FF40] focus:outline-none disabled:opacity-50"
              />
            </div>
          ) : (
            <textarea
              rows={7}
              value={inputContent}
              onChange={(e) => setInputContent(e.target.value)}
              placeholder="Paste suspicious email or message content here..."
              disabled={isAnalyzing}
              className="w-full rounded-xl border border-[#1A1A1A] bg-[#0D0D0D] p-4 text-sm text-[#00F5FF] placeholder:text-[#333] font-mono focus:border-[#00F5FF40] focus:outline-none disabled:opacity-50 leading-relaxed resize-none"
            />
          )}
        </div>

        {/* Error Notification */}
        {errorMessage && (
          <div className="flex items-center space-x-2 rounded-xl border border-[#EF444440] bg-[#EF444410] p-3 text-xs text-[#EF4444] font-mono">
            <AlertCircle className="h-4 w-4 shrink-0 text-[#EF4444]" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Submit Action Button */}
        <button
          type="submit"
          disabled={isAnalyzing || !inputContent.trim()}
          className="w-full flex items-center justify-center space-x-2 rounded-lg bg-gradient-to-r from-[#00F5FF] to-[#0055FF] px-6 py-3.5 font-mono text-sm font-bold text-black shadow-[0_0_20px_rgba(0,245,255,0.2)] hover:opacity-90 transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin text-black" />
              <span>ANALYZING THREAT...</span>
            </>
          ) : (
            <>
              <Search className="h-5 w-5 text-black stroke-[2.5]" />
              <span>ANALYZE THREAT</span>
            </>
          )}
        </button>
      </form>

      {/* Try Example Test Cases Section */}
      <div className="mt-6 border-t border-[#1A1A1A] pt-4">
        <div className="flex items-center space-x-1.5 mb-3">
          <Sparkles className="h-4 w-4 text-[#00F5FF]" />
          <span className="font-mono text-xs font-bold text-[#666] uppercase tracking-widest">
            Preset Threat Vectors
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {EXAMPLES.map((ex, idx) => (
            <button
              key={ex.id}
              type="button"
              disabled={isAnalyzing}
              onClick={() => handleLoadExample(ex)}
              className="flex flex-col items-start rounded-lg border border-[#1A1A1A] bg-[#121212] p-3 text-left transition-colors hover:border-[#333] group"
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-[10px] text-[#555] font-mono uppercase tracking-wider mb-1">
                  Example {idx + 1}
                </span>
                <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-[#1A1A1A] text-[#666]">
                  {ex.type}
                </span>
              </div>
              <span className="text-xs font-medium text-[#888] group-hover:text-white transition-colors">
                {ex.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
