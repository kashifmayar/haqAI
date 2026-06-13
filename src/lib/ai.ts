import OpenAI from "openai";
import type { CivicGuidance, ComplaintRequest, ComplaintResponse } from "./types";
import { searchKnowledgeBase } from "./rag";
import { generateLocalGuidance, generateLocalComplaint } from "./local-fallback";
import { detectLanguage } from "./utils";

export type AIMode = "local" | "groq" | "openai";

const PLACEHOLDER_KEYS = new Set([
  "",
  "sk-your-openai-api-key-here",
  "gsk_your-groq-api-key-here",
]);

function isValidKey(key: string | undefined): boolean {
  return !!key && !PLACEHOLDER_KEYS.has(key.trim());
}

/** Current AI provider — local needs no API key; groq is free for demos */
export function getAIMode(): AIMode {
  if (process.env.FORCE_LOCAL_MODE === "true") return "local";
  if (isValidKey(process.env.GROQ_API_KEY)) return "groq";
  if (isValidKey(process.env.OPENAI_API_KEY)) return "openai";
  return "local";
}

function getLLMClient(): { client: OpenAI; model: string } | null {
  const mode = getAIMode();
  if (mode === "local") return null;

  if (mode === "groq") {
    return {
      client: new OpenAI({
        apiKey: process.env.GROQ_API_KEY,
        baseURL: "https://api.groq.com/openai/v1",
      }),
      model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
    };
  }

  return {
    client: new OpenAI({ apiKey: process.env.OPENAI_API_KEY }),
    model: process.env.OPENAI_MODEL || "gpt-4o",
  };
}

const SYSTEM_PROMPT = `You are HaqAI, an AI-powered citizen rights assistant for Pakistan. 
Your role is to help ordinary Pakistani citizens understand their rights, navigate government procedures, and file complaints.

CRITICAL RULES:
- Use simple, clear language. No legal jargon.
- Be empathetic and practical.
- Always respond in the same language the user writes in (English, Urdu script, or Roman Urdu).
- Base your answers on the provided knowledge base context.
- If information is from the knowledge base, mark confidence as "verified".
- If extrapolating, mark as "general".
- Be specific about which authority to contact.
- Include step-by-step actionable guidance.

You must respond with valid JSON matching this structure:
{
  "situationSummary": "string",
  "yourRights": ["string"],
  "recommendedAction": ["string"],
  "relevantAuthority": "string",
  "complaintProcedure": ["string"],
  "complaintDraft": {
    "english": "string",
    "urdu": "string",
    "romanUrdu": "string"
  },
  "confidenceLevel": "verified" | "general" | "limited",
  "analysis": {
    "issueType": "string",
    "department": "string",
    "severity": "low" | "medium" | "high" | "urgent",
    "userIntent": "string",
    "detectedLanguage": "en" | "ur" | "roman-ur"
  }
}`;

async function callLLM(
  system: string,
  user: string,
  jsonMode = true
): Promise<string | null> {
  const llm = getLLMClient();
  if (!llm) return null;

  try {
    const response = await llm.client.chat.completions.create({
      model: llm.model,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      ...(jsonMode ? { response_format: { type: "json_object" as const } } : {}),
      temperature: 0.3,
      max_tokens: 2000,
    });
    return response.choices[0]?.message?.content ?? null;
  } catch (error) {
    console.error(`${getAIMode()} API error, falling back to local:`, error);
    return null;
  }
}

export async function generateCivicGuidance(message: string): Promise<CivicGuidance> {
  const sources = searchKnowledgeBase(message, 3);
  const lang = detectLanguage(message);

  if (getAIMode() === "local") {
    return generateLocalGuidance(message);
  }

  const context = sources
    .map(
      (s) =>
        `[${s.id}] Category: ${s.category}\nIssue: ${s.issue}\nRights: ${s.citizen_right}\nProcess: ${s.official_process}\nAuthority: ${s.authority}\nComplaint: ${s.complaint_process}\nSample: ${s.sample_complaint}`
    )
    .join("\n\n---\n\n");

  const content = await callLLM(
    SYSTEM_PROMPT,
    `User message (${lang}): ${message}\n\nKnowledge Base Context:\n${context}`
  );

  if (!content) return generateLocalGuidance(message);

  try {
    const parsed = JSON.parse(content);
    return {
      ...parsed,
      sources,
      analysis: {
        ...parsed.analysis,
        detectedLanguage: lang,
      },
    };
  } catch {
    return generateLocalGuidance(message);
  }
}

export async function generateComplaint(req: ComplaintRequest): Promise<ComplaintResponse> {
  if (getAIMode() === "local") {
    return generateLocalComplaint(req);
  }

  const sources = searchKnowledgeBase(`${req.issue} ${req.department}`, 2);
  const context = sources.map((s) => s.sample_complaint).join("\n");

  const content = await callLLM(
    "Generate formal complaints for Pakistani citizens. Return JSON with english, urdu, and romanUrdu fields. Use simple language.",
    `Name: ${req.name}\nIssue: ${req.issue}\nDepartment: ${req.department}\n\nReference complaints:\n${context}`
  );

  if (!content) return generateLocalComplaint(req);

  try {
    return JSON.parse(content);
  } catch {
    return generateLocalComplaint(req);
  }
}

/** @deprecated Use getAIMode() === "local" */
export function isLocalMode(): boolean {
  return getAIMode() === "local";
}
