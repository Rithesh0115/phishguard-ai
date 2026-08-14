export type InputType = 'email' | 'message' | 'url';

export type IndicatorSeverity = 'Low' | 'Medium' | 'High' | 'Critical';

export type ThreatClassification = 'Phishing' | 'Suspicious' | 'Safe' | 'Malicious' | 'Spam' | 'Unknown';

export type ThreatSeverity = 'Low' | 'Medium' | 'High' | 'Critical';

export interface SuspiciousIndicator {
  title: string;
  description: string;
  severity: IndicatorSeverity;
}

export interface AnalysisResult {
  classification: ThreatClassification;
  riskScore: number;
  severity: ThreatSeverity;
  confidence: number;
  summary: string;
  indicators: SuspiciousIndicator[];
  recommendations: string[];
  mitreTechnique?: string;
  analyzedAt?: string;
  inputType?: InputType;
}

export interface UrlFeatures {
  url: string;
  isHttps: boolean;
  length: number;
  subdomainCount: number;
  hasIpAddress: boolean;
  hasSuspiciousKeywords: string[];
  hasAtSymbol: boolean;
  hyphenCount: number;
  isShortened: boolean;
  hasSuspiciousTld: boolean;
  hasLoginPaymentKeywords: string[];
  heuristicRiskScore: number;
  summaryNote: string;
}

export interface SampleExample {
  id: string;
  type: InputType;
  title: string;
  content: string;
  description: string;
}
