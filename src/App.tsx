import { useState } from 'react';
import { Header } from './components/Header';
import { Analyzer } from './components/Analyzer';
import { ResultCard } from './components/ResultCard';
import { Footer } from './components/Footer';
import { AnalysisResult, UrlFeatures } from './types/analysis';
import { ShieldCheck, Cpu, Lock, Terminal, Sparkles } from 'lucide-react';

export default function App() {
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [urlFeatures, setUrlFeatures] = useState<UrlFeatures | null>(null);

  const handleAnalysisStart = () => {
    setIsAnalyzing(true);
    setAnalysisResult(null);
    setUrlFeatures(null);
  };

  const handleAnalysisComplete = (result: AnalysisResult, features: UrlFeatures | null) => {
    setIsAnalyzing(false);
    setAnalysisResult(result);
    setUrlFeatures(features);

    // Scroll smoothly to results view
    setTimeout(() => {
      document.getElementById('analysis-results')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#E0E0E0] font-sans selection:bg-[#00F5FF] selection:text-black flex flex-col justify-between">
      <div>
        {/* Header Navigation */}
        <Header />

        {/* Main Content Area */}
        <main className="mx-auto max-w-6xl px-4 sm:px-8 py-8 sm:py-10 space-y-8">
          
          {/* Hero Header Section */}
          <section className="text-center space-y-3.5 max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-2 rounded-full bg-[#00F5FF15] border border-[#00F5FF40] px-3 py-1 text-xs font-mono font-medium text-[#00F5FF]">
              <Sparkles className="h-3.5 w-3.5 text-[#00F5FF]" />
              <span>Deep Neural Forensic Analyzer</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              PhishGuard <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5FF] to-[#0055FF]">AI</span>
            </h1>

            <p className="text-base sm:text-lg font-medium text-[#888] font-sans">
              AI-Powered Phishing Detection &amp; Security Analysis
            </p>

            <p className="text-xs sm:text-sm text-[#666] max-w-xl mx-auto leading-relaxed font-sans">
              Analyze suspicious emails, messages, and URLs using AI forensics.
            </p>

            {/* Feature Highlights Bar */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-[#666]">
              <div className="flex items-center space-x-1.5">
                <ShieldCheck className="h-4 w-4 text-[#10B981]" />
                <span>Heuristic Link Scan</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Cpu className="h-4 w-4 text-[#00F5FF]" />
                <span>Neural AI Engine</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Terminal className="h-4 w-4 text-purple-400" />
                <span>MITRE ATT&amp;CK Matrix</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Lock className="h-4 w-4 text-blue-400" />
                <span>Actionable Countermeasures</span>
              </div>
            </div>
          </section>

          {/* Interactive Input Analyzer */}
          <section className="w-full">
            <Analyzer
              onAnalysisStart={handleAnalysisStart}
              onAnalysisComplete={handleAnalysisComplete}
              isAnalyzing={isAnalyzing}
            />
          </section>

          {/* Results Dashboard Section */}
          {analysisResult && (
            <section className="w-full pt-2">
              <ResultCard result={analysisResult} urlFeatures={urlFeatures} />
            </section>
          )}

        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

