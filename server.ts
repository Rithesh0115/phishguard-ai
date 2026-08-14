import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import helmet from "helmet";
import cors from "cors";
import compression from "compression";
import rateLimit from "express-rate-limit";

dotenv.config();

const app = express();
const PORT = parseInt(process.env.PORT || "3000", 10);
const IS_PRODUCTION = process.env.NODE_ENV === "production";

// ─── Security Middleware ─────────────────────────────────────────────────────

// Helmet: sets secure HTTP response headers
app.use(
  helmet({
    contentSecurityPolicy: false, // disabled to allow Vite's inline scripts in dev
    crossOriginEmbedderPolicy: false,
  })
);

// CORS: restrict API to same origin in production
app.use(
  cors({
    origin: IS_PRODUCTION
      ? (process.env.APP_URL || "http://localhost:3000")
      : "*",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  })
);

// Gzip compression for all responses
app.use(compression() as express.RequestHandler);

// Body parser with 50kb limit to prevent large payload abuse
app.use(express.json({ limit: "50kb" }));

// Rate limiting: 100 requests per 15 minutes per IP on API routes
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Too many requests from this IP, please try again after 15 minutes.",
  },
});
app.use("/api/", apiLimiter);

// ─── API Routes ──────────────────────────────────────────────────────────────

// API Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "PhishGuard AI Engine", version: "1.0.0" });
});

// Primary Threat Analysis Endpoint
app.post("/api/analyze", async (req, res) => {
  try {
    const { content, inputType, urlFeatures } = req.body;

    if (!content || typeof content !== "string" || content.trim() === "") {
      res.status(400).json({ error: "Content parameter is required for analysis." });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;

    if (!apiKey) {
      res.status(500).json({
        error: "Missing GEMINI_API_KEY environment variable.",
        details: "Please add GEMINI_API_KEY to your environment variables or .env file.",
      });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey: apiKey,
    });

    const systemInstruction = `You are a world-class senior cybersecurity analyst and anti-phishing expert specializing in threat intelligence, digital forensics, and social engineering attack vector identification.

Analyze the provided input (Type: ${inputType || "unknown"}).
Determine if it represents phishing, spam, malicious activity, generic suspicious activity, or safe communication.

For emails or messages, evaluate:
- Sender impersonation & spoofing indicators
- Urgency and high-pressure language
- Fear/threat or artificial reward triggers
- Credential harvesting or financial/gift card requests
- Social engineering tactics & grammar anomalies
- Brand impersonation & call-to-action manipulation

For URLs, evaluate:
- Domain legitimacy and look-alike / typo-squatting domain abuse
- Subdomain overloading & path obfuscation
- Use of raw IP addresses, suspicious TLDs, or URL shorteners
- HTTPS vs HTTP and credential capture patterns

If local pre-analysis features are provided:
${urlFeatures ? JSON.stringify(urlFeatures, null, 2) : "None provided"}

Provide your final determination strictly according to the specified JSON schema.
Ensure indicators are actionable and categorized by severity (Low, Medium, High, Critical).`;

    const promptText = `Analyze the following ${inputType || "content"} for phishing and security threats:

--- CONTENT START ---
${content}
--- CONTENT END ---`;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: promptText,
      config: {
        systemInstruction,
        temperature: 0.2,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            classification: {
              type: Type.STRING,
              description: "Allowed values: Phishing, Suspicious, Safe, Malicious, Spam, Unknown",
            },
            riskScore: {
              type: Type.INTEGER,
              description: "Threat risk score from 0 to 100",
            },
            severity: {
              type: Type.STRING,
              description: "Allowed values: Low, Medium, High, Critical",
            },
            confidence: {
              type: Type.INTEGER,
              description: "Confidence percentage of analysis from 0 to 100",
            },
            summary: {
              type: Type.STRING,
              description: "Comprehensive cybersecurity expert explanation summarizing key risk factors",
            },
            indicators: {
              type: Type.ARRAY,
              description: "List of identified suspicious indicators",
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  severity: { type: Type.STRING, description: "Low, Medium, High, or Critical" },
                },
                required: ["title", "description", "severity"],
              },
            },
            recommendations: {
              type: Type.ARRAY,
              description: "Actionable defense steps for the end-user",
              items: { type: Type.STRING },
            },
            mitreTechnique: {
              type: Type.STRING,
              description:
                "Relevant MITRE ATT&CK technique code and name (e.g. 'T1566 - Phishing' or 'T1566.002 - Spearphishing Link')",
            },
          },
          required: [
            "classification",
            "riskScore",
            "severity",
            "confidence",
            "summary",
            "indicators",
            "recommendations",
          ],
        },
      },
    });

    const rawJson = response.text ?? "";

    let parsedData;
    try {
      parsedData = JSON.parse(rawJson);
    } catch {
      console.error("Failed to parse AI response JSON:", rawJson);
      res.status(500).json({
        error: "AI model returned an unexpected response format.",
        message: "Failed to parse analysis result. Please try again.",
      });
      return;
    }

    res.json(parsedData);
  } catch (error: any) {
    console.error("Analysis API error:", error);
    res.status(500).json({
      error: "Analysis failed due to model or processing error.",
      message: error?.message || "Unknown error occurred",
    });
  }
});

// ─── Static File Serving ─────────────────────────────────────────────────────

async function start() {
  if (!IS_PRODUCTION) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath, { maxAge: "1d" }));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`\n🛡️  PhishGuard AI Server`);
    console.log(`   Mode:    ${IS_PRODUCTION ? "production" : "development"}`);
    console.log(`   URL:     http://0.0.0.0:${PORT}\n`);
  });
}

start();


