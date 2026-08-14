import { UrlFeatures } from '../types/analysis';

const SHORTENED_SERVICES = [
  'bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'is.gd', 'buff.ly', 'ow.ly',
  'rb.gy', 'rebrand.ly', 'cutt.ly', 'shorturl.at', 'clck.ru', 'v.gd'
];

const SUSPICIOUS_TLDS = [
  '.xyz', '.top', '.click', '.tk', '.zip', '.cf', '.gq', '.ml', '.ga',
  '.work', '.date', '.faith', '.monster', '.rest', '.quest', '.cam', '.cfd'
];

const SECURITY_KEYWORDS = [
  'login', 'signin', 'verify', 'account', 'update', 'secure', 'banking',
  'paypal', 'support', 'claim', 'service', 'confirm', 'wallet', 'crypto',
  'password', 'auth', 'billing', 'security', 'checkpoint'
];

const LOGIN_PAYMENT_KEYWORDS = [
  'login', 'signin', 'password', 'credential', 'bank', 'pay', 'payment',
  'card', 'checkout', 'stripe', 'invoice', 'transfer', 'verify'
];

/**
 * Parses and runs local heuristic security checks on a URL string.
 * Note: These local indicators highlight potential risk markers and are
 * fed into the AI Security Analyst alongside raw content.
 */
export function analyzeUrlHeuristics(rawUrl: string): UrlFeatures {
  let formattedUrl = rawUrl.trim();
  if (!formattedUrl.startsWith('http://') && !formattedUrl.startsWith('https://')) {
    formattedUrl = 'https://' + formattedUrl;
  }

  let parsed: URL | null = null;
  try {
    parsed = new URL(formattedUrl);
  } catch {
    // Return basic fallback if parsing fails completely
    return {
      url: rawUrl,
      isHttps: false,
      length: rawUrl.length,
      subdomainCount: 0,
      hasIpAddress: false,
      hasSuspiciousKeywords: [],
      hasAtSymbol: rawUrl.includes('@'),
      hyphenCount: (rawUrl.match(/-/g) || []).length,
      isShortened: false,
      hasSuspiciousTld: false,
      hasLoginPaymentKeywords: [],
      heuristicRiskScore: 40,
      summaryNote: 'Malformed or invalid URL format detected.',
    };
  }

  const hostname = parsed.hostname.toLowerCase();
  const fullPath = (parsed.pathname + parsed.search).toLowerCase();
  const protocol = parsed.protocol.toLowerCase();

  const isHttps = protocol === 'https:';
  const length = formattedUrl.length;
  
  // IP address check (v4 or v6)
  const ipRegex = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$|^\[[0-9a-fA-F:]+\]$/;
  const hasIpAddress = ipRegex.test(hostname);

  // Subdomain count calculation
  const domainParts = hostname.split('.');
  const subdomainCount = Math.max(0, domainParts.length - 2);

  // Check for shortened URL
  const isShortened = SHORTENED_SERVICES.some((svc) => hostname.includes(svc));

  // Check for suspicious TLD
  const hasSuspiciousTld = SUSPICIOUS_TLDS.some((tld) => hostname.endsWith(tld));

  // Check @ symbol
  const hasAtSymbol = rawUrl.includes('@');

  // Count hyphens in hostname
  const hyphenCount = (hostname.match(/-/g) || []).length;

  // Suspicious keywords in domain or path
  const hasSuspiciousKeywords = SECURITY_KEYWORDS.filter((kw) =>
    hostname.includes(kw) || fullPath.includes(kw)
  );

  // Login/Payment keywords
  const hasLoginPaymentKeywords = LOGIN_PAYMENT_KEYWORDS.filter((kw) =>
    hostname.includes(kw) || fullPath.includes(kw)
  );

  // Calculate local heuristic score (0 - 100)
  let heuristicRiskScore = 10;

  if (!isHttps) heuristicRiskScore += 20;
  if (hasIpAddress) heuristicRiskScore += 35;
  if (isShortened) heuristicRiskScore += 25;
  if (hasSuspiciousTld) heuristicRiskScore += 25;
  if (hasAtSymbol) heuristicRiskScore += 20;
  if (length > 75) heuristicRiskScore += 10;
  if (subdomainCount >= 3) heuristicRiskScore += 15;
  if (hyphenCount >= 3) heuristicRiskScore += 15;
  if (hasSuspiciousKeywords.length > 0) heuristicRiskScore += 15;
  if (hasLoginPaymentKeywords.length > 0 && !isHttps) heuristicRiskScore += 20;

  heuristicRiskScore = Math.min(100, heuristicRiskScore);

  const notes: string[] = [];
  if (!isHttps) notes.push('Unencrypted HTTP connection');
  if (hasIpAddress) notes.push('Raw IP address used instead of domain');
  if (isShortened) notes.push('URL shortening service masks actual destination');
  if (hasSuspiciousTld) notes.push('Uncommon/high-risk Top Level Domain');
  if (hasAtSymbol) notes.push('Contains `@` character which can mask real target');
  if (subdomainCount >= 3) notes.push(`Excessive subdomains (${subdomainCount})`);
  if (hasSuspiciousKeywords.length > 0) {
    notes.push(`Keywords detected: ${hasSuspiciousKeywords.slice(0, 3).join(', ')}`);
  }

  const summaryNote =
    notes.length > 0
      ? notes.join(' • ')
      : 'Standard URL structure, pending AI deep verification.';

  return {
    url: rawUrl,
    isHttps,
    length,
    subdomainCount,
    hasIpAddress,
    hasSuspiciousKeywords,
    hasAtSymbol,
    hyphenCount,
    isShortened,
    hasSuspiciousTld,
    hasLoginPaymentKeywords,
    heuristicRiskScore,
    summaryNote,
  };
}
