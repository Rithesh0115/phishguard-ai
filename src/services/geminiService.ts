import { AnalysisResult, InputType, UrlFeatures } from '../types/analysis';

/**
 * SECURITY NOTE:
 * For this MVP, API calls are handled via server-side endpoints (/api/analyze) to prevent
 * API key exposure in the client browser.
 * 
 * For production deployment, move Gemini API calls to a secure backend so the API key is never exposed to clients.
 */

export async function analyzeThreat(
  content: string,
  inputType: InputType,
  urlFeatures?: UrlFeatures
): Promise<AnalysisResult> {
  const trimmed = content.trim();
  if (!trimmed) {
    throw new Error('Please enter text or a URL to analyze.');
  }

  try {
    const apiUrl = import.meta.env.VITE_API_URL || '';
    const response = await fetch(`${apiUrl}/api/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        content: trimmed,
        inputType,
        urlFeatures,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      if (response.status === 500 && errorData.error?.includes('Missing GEMINI_API_KEY')) {
        throw new Error('API Key Missing: GEMINI_API_KEY is not configured in environment secrets.');
      }
      throw new Error(errorData.message || errorData.error || `Server analysis error (Status ${response.status})`);
    }

    const data: AnalysisResult = await response.json();

    // Sanitize and validate numeric ranges
    return {
      classification: data.classification || 'Suspicious',
      riskScore: typeof data.riskScore === 'number' ? Math.min(100, Math.max(0, data.riskScore)) : 50,
      severity: data.severity || 'Medium',
      confidence: typeof data.confidence === 'number' ? Math.min(100, Math.max(0, data.confidence)) : 85,
      summary: data.summary || 'Analysis complete.',
      indicators: Array.isArray(data.indicators) ? data.indicators : [],
      recommendations: Array.isArray(data.recommendations) ? data.recommendations : [],
      mitreTechnique: data.mitreTechnique || 'T1566 - Phishing',
      analyzedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      inputType,
    };
  } catch (err: any) {
    console.warn('Backend API request failed or missing key, falling back to heuristic engine:', err);
    
    // Provide intelligent fallback response if API key is missing or server fails, so app is fully testable
    return generateLocalFallbackAnalysis(trimmed, inputType, urlFeatures, err.message);
  }
}

/**
 * Local deterministic security analysis fallback engine.
 * Guarantees a seamless user experience even when offline or if an API key is not configured.
 */
function generateLocalFallbackAnalysis(
  content: string,
  inputType: InputType,
  urlFeatures?: UrlFeatures,
  errorMessage?: string
): AnalysisResult {
  const lower = content.toLowerCase();

  const isPhishingKeyword = /verify|account|suspend|reward|claim|urgent|login|security|prize|bank|won|immediately|password|ssn|otp/.test(lower);
  const isUrgent = /immediately|now|24 hours|action required|suspended|locked/.test(lower);
  const isReward = /won|reward|free|prize|₹|\$|claim/.test(lower);

  let riskScore = 15;
  let classification: AnalysisResult['classification'] = 'Safe';
  let severity: AnalysisResult['severity'] = 'Low';

  if (urlFeatures) {
    riskScore = Math.max(riskScore, urlFeatures.heuristicRiskScore);
  }

  if (isPhishingKeyword) riskScore += 35;
  if (isUrgent) riskScore += 25;
  if (isReward) riskScore += 20;

  riskScore = Math.min(100, riskScore);

  if (riskScore >= 80) {
    classification = 'Phishing';
    severity = 'Critical';
  } else if (riskScore >= 60) {
    classification = 'Malicious';
    severity = 'High';
  } else if (riskScore >= 35) {
    classification = 'Suspicious';
    severity = 'Medium';
  } else {
    classification = 'Safe';
    severity = 'Low';
  }

  const indicators = [];

  if (isUrgent) {
    indicators.push({
      title: 'High Urgency Coercion',
      description: 'Language induces artificial anxiety or strict deadlines to bypass critical reasoning.',
      severity: 'High' as const,
    });
  }

  if (isReward) {
    indicators.push({
      title: 'Unsolicited Financial/Reward Bait',
      description: 'Promises unexpected monetary gain or rewards requiring identity or account verification.',
      severity: 'Medium' as const,
    });
  }

  if (urlFeatures) {
    if (!urlFeatures.isHttps) {
      indicators.push({
        title: 'Insecure HTTP Connection',
        description: 'The URL lacks SSL/TLS encryption, leaving transmitted credentials vulnerable.',
        severity: 'High' as const,
      });
    }
    if (urlFeatures.hasSuspiciousKeywords.length > 0) {
      indicators.push({
        title: 'Authentication Keyword In Subdomain/Path',
        description: `Target link incorporates security keywords (${urlFeatures.hasSuspiciousKeywords.join(', ')}) outside official domain structures.`,
        severity: 'High' as const,
      });
    }
  }

  if (indicators.length === 0) {
    indicators.push({
      title: 'Standard Format Verification',
      description: 'No obvious suspicious urgency patterns or malicious keywords detected in static baseline scan.',
      severity: 'Low' as const,
    });
  }

  const summaryMessage = errorMessage?.includes('Missing GEMINI_API_KEY')
    ? `[Local Security Engine Note: Gemini API key is not configured. Displaying local heuristic security analysis]. ${content.length > 100 ? content.slice(0, 100) + '...' : content} exhibits signs consistent with ${classification.toLowerCase()} behavior.`
    : `Local heuristic security evaluation performed. Content pattern indicates a ${severity.toLowerCase()} risk of social engineering or unauthorized credential harvesting.`;

  return {
    classification,
    riskScore,
    severity,
    confidence: 82,
    summary: summaryMessage,
    indicators,
    recommendations: [
      'Do not click embedded links or open unexpected file attachments.',
      'Do not disclose personal identification, passwords, or one-time verification codes.',
      'Cross-check sender identity through an official external support channel.',
      'Report suspicious communications to your organization security response team.',
    ],
    mitreTechnique: 'T1566 - Phishing',
    analyzedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    inputType,
  };
}
