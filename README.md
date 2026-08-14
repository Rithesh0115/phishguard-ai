# PhishGuard AI — AI-Powered Phishing Detection & Security Analysis

PhishGuard AI is an AI-powered cybersecurity analysis dashboard that evaluates suspicious emails, SMS messages, and URLs to detect phishing, social engineering, and malicious intent in real time.

---

## 🚀 Overview

PhishGuard AI combines local heuristic feature extraction with Google Gemini AI natural language processing to produce comprehensive threat scores, classification levels, indicator breakdowns, and actionable security advice.

The application runs a secure Express server that proxies all AI requests server-side, keeping the API key completely hidden from the browser.

---

## ✨ Features

- **Multi-Vector Analysis**: Supports Email, SMS/Message, and URL input vectors.
- **Local Heuristic Pre-Scanner**: Instant client-side inspection of URL length, protocol (HTTP vs HTTPS), IP address usage, domain obfuscation, and high-risk keywords.
- **AI Security Analyst**: Powered by Google Gemini 3.6 Flash for deep threat classification and social engineering detection.
- **Visual Risk Score Engine**: Prominent 0–100 threat gauge with severity dynamic color-coding (Critical, High, Medium, Low).
- **Suspicious Indicators Grid**: Detailed threat indicators with severity badges and explanatory summaries.
- **MITRE ATT&CK Framework Mapping**: Maps flagged attack vectors directly to standard techniques (e.g., `T1566 - Phishing`).
- **Recommended Countermeasures**: Clear, numbered step-by-step guidance for users to stay safe.
- **Sample Threat Vectors**: One-click preset examples for quick testing (Bank Email Phish, Reward SMS, Look-alike URL).
- **Report Export**: Copy full formatted analysis reports with a single click.

---

## 🛠️ Technology Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Lucide React icons
- **Backend / Server**: Express, `tsx`, `esbuild`
- **AI Model**: `@google/genai` SDK (`gemini-3.6-flash`)

---

## 📐 Architecture & How It Works

```
User Input (Email / SMS / URL)
       ↓
Local URL & Text Heuristic Analysis
       ↓
Gemini AI Security Engine (/api/analyze)
       ↓
Risk Score (0-100) & Severity Calculation
       ↓
Threat Classification & Indicator Extraction
       ↓
MITRE ATT&CK Mapping & Defense Recommendations
```

---

## 📦 Installation & Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   Create a `.env` file or export the key:
   ```env
   GEMINI_API_KEY="your_gemini_api_key_here"
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   The application will run on `http://localhost:3000`.

4. **Production Build**:
   ```bash
   npm run build
   npm start
   ```

---

## 🔐 Security Considerations

- **API Key Protection**: In this MVP application, requests are proxied through an Express server route (`/api/analyze`) so the `GEMINI_API_KEY` remains server-side and is never exposed in browser bundles.
- **Untrusted Input Handling**: All user-provided strings and URLs are treated as untrusted data. The app performs safe JSON parsing and does NOT execute user scripts, navigate to external links automatically, or download remote payloads.
- **Zero Data Retention**: Inputs are processed in-memory for immediate threat evaluation.

---

## 💡 Example Usage

1. Select **Email**, **Message**, or **URL** tab.
2. Click one of the **Sample Threat Vectors** or paste custom text.
3. Click **🔍 Analyze Threat**.
4. Inspect the resulting Risk Score Gauge, Flagged Indicators, AI Executive Summary, and MITRE ATT&CK classification.

---

## 🔮 Future Improvements (Version 2)

- [ ] Custom ML phishing classifier trained on local email corpus datasets
- [ ] Integration with Threat Intelligence APIs (VirusTotal, AbuseIPDB, Google Safe Browsing)
- [ ] Historical scan database & user search history
- [ ] User authentication & role-based access control
- [ ] Browser extension for automatic email & link scanning
- [ ] Full Email RFC 822 Header analysis (SPF, DKIM, DMARC verification)
- [ ] Domain reputation and WHOIS age lookup
- [ ] API Rate limiting and enterprise export options (PDF/JSON)
