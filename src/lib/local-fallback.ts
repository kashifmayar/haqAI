import type {
  CivicGuidance,
  RightsAnalysis,
  ComplaintRequest,
  ComplaintResponse,
  KnowledgeRecord,
} from "./types";
import { detectLanguage } from "./utils";
import { searchKnowledgeBase } from "./rag";

function analyzeIssue(message: string, sources: KnowledgeRecord[]): RightsAnalysis {
  const lang = detectLanguage(message);
  const primary = sources[0];

  const severityKeywords: Record<string, RightsAnalysis["severity"]> = {
    urgent: "urgent",
    emergency: "urgent",
    violence: "urgent",
    harassment: "high",
    bribe: "high",
    corruption: "high",
    police: "high",
    salary: "medium",
    delay: "medium",
    rejected: "medium",
    bill: "low",
    garbage: "low",
  };

  let severity: RightsAnalysis["severity"] = "medium";
  const msgLower = message.toLowerCase();
  for (const [keyword, level] of Object.entries(severityKeywords)) {
    if (msgLower.includes(keyword)) {
      severity = level;
      break;
    }
  }

  return {
    issueType: primary?.issue || "General civic inquiry",
    department: primary?.category || "Public Services",
    severity,
    userIntent: lang === "ur" ? "مدد اور رہنمائی" : lang === "roman-ur" ? "Madad aur rehnumai" : "Seeking guidance and complaint help",
    detectedLanguage: lang,
  };
}

function buildGuidance(
  message: string,
  sources: KnowledgeRecord[],
  analysis: RightsAnalysis
): CivicGuidance {
  const primary = sources[0];
  const lang = analysis.detectedLanguage;

  if (lang === "ur") {
    return buildUrduGuidance(message, sources, analysis, primary);
  }
  if (lang === "roman-ur") {
    return buildRomanUrduGuidance(message, sources, analysis, primary);
  }
  return buildEnglishGuidance(message, sources, analysis, primary);
}

function buildEnglishGuidance(
  message: string,
  sources: KnowledgeRecord[],
  analysis: RightsAnalysis,
  primary?: KnowledgeRecord
): CivicGuidance {
  const steps = primary
    ? primary.official_process.split(". ").filter(Boolean)
    : ["Visit the relevant government office", "Submit a written complaint", "Keep copies of all documents"];

  const complaintSteps = primary
    ? primary.complaint_process.split(". ").filter(Boolean)
    : ["File complaint at relevant authority", "Keep receipt of complaint"];

  return {
    situationSummary: primary
      ? `Based on your message about "${message.slice(0, 80)}...", this appears to be a ${primary.category} issue: ${primary.issue}.`
      : `We understand you need help with a civic issue. While we couldn't find an exact match, here's general guidance for Pakistani citizens.`,
    yourRights: sources.map((s) => s.citizen_right).slice(0, 3),
    recommendedAction: steps,
    relevantAuthority: primary?.authority || "Relevant Government Department",
    complaintProcedure: complaintSteps,
    complaintDraft: {
      english: primary?.sample_complaint || `To Whom It May Concern,\n\nI am writing to formally complain about: ${message}\n\nI request your immediate attention to this matter.\n\nSincerely,\n[Your Name]\n[CNIC]\n[Contact]`,
      urdu: primary
        ? `بسم اللہ الرحمٰن الرحیم\n\nمحترم افسر،\n\nمیں آپ سے درخواست کرتا/کرتی ہوں کہ میرا مسئلہ حل کیا جائے: ${primary.issue}\n\nشکریہ\n[آپ کا نام]\n[شناختی کارڈ نمبر]`
        : `محترم افسر،\n\nمیں شکایت درج کرانا چاہتا/چاہتی ہوں: ${message}\n\n[آپ کا نام]`,
      romanUrdu: primary
        ? `Mohtaram Officer,\n\nMain aap se darkhwast karta/karti hoon: ${primary.issue}\n\nShukriya\n[Aap ka naam]\n[CNIC number]`
        : `Mohtaram Officer,\n\nMain shikayat darj karwana chahta/chahti hoon: ${message}\n\n[Aap ka naam]`,
    },
    confidenceLevel: primary ? "verified" : "general",
    sources,
    analysis,
  };
}

function buildUrduGuidance(
  message: string,
  sources: KnowledgeRecord[],
  analysis: RightsAnalysis,
  primary?: KnowledgeRecord
): CivicGuidance {
  return {
    situationSummary: primary
      ? `آپ کے مسئلے کے بارے میں: یہ ${primary.category} سے متعلق مسئلہ ہے — ${primary.issue}۔`
      : `آپ کو شہری خدمات میں مدد درکار ہے۔ یہاں عمومی رہنمائی ہے۔`,
    yourRights: sources.map((s) => s.citizen_right).slice(0, 3),
    recommendedAction: primary
      ? primary.official_process.split(". ").filter(Boolean)
      : ["متعلقہ دفتر جائیں", "تحریری شکایت درج کرائیں"],
    relevantAuthority: primary?.authority || "متعلقہ حکومتی محکمہ",
    complaintProcedure: primary
      ? primary.complaint_process.split(". ").filter(Boolean)
      : ["شکایت درج کرائیں", "رسید محفوظ رکھیں"],
    complaintDraft: {
      english: primary?.sample_complaint || `Formal complaint regarding: ${message}`,
      urdu: `بسم اللہ الرحمٰن الرحیم\n\nمحترم افسر،\n\nمیں تحریری شکایت درج کرانا چاہتا/چاہتی ہوں:\n\n${primary?.issue || message}\n\nبراہ کرم فوری کارروائی کریں۔\n\nشکریہ\n[آپ کا نام]\n[شناختی کارڈ نمبر]\n[رابطہ نمبر]`,
      romanUrdu: `Mohtaram Officer,\n\nMain shikayat darj karwana chahta/chahti hoon: ${primary?.issue || message}\n\nBarah-e-karam fori karwai karein.\n\n[Aap ka naam]`,
    },
    confidenceLevel: primary ? "verified" : "general",
    sources,
    analysis,
  };
}

function buildRomanUrduGuidance(
  message: string,
  sources: KnowledgeRecord[],
  analysis: RightsAnalysis,
  primary?: KnowledgeRecord
): CivicGuidance {
  return {
    situationSummary: primary
      ? `Aap ke masle ke mutabiq: Yeh ${primary.category} ka masla hai — ${primary.issue}.`
      : `Aap ko civic services mein madad chahiye. Yeh general rehnumai hai.`,
    yourRights: sources.map((s) => s.citizen_right).slice(0, 3),
    recommendedAction: primary
      ? primary.official_process.split(". ").filter(Boolean)
      : ["Mutalliqa office jayein", "Likhit shikayat darj karayein"],
    relevantAuthority: primary?.authority || "Mutalliqa government department",
    complaintProcedure: primary
      ? primary.complaint_process.split(". ").filter(Boolean)
      : ["Shikayat darj karayein", "Receipt save rakhein"],
    complaintDraft: {
      english: primary?.sample_complaint || `Complaint regarding: ${message}`,
      urdu: `محترم افسر،\n\nشکایت: ${primary?.issue || message}`,
      romanUrdu: `Mohtaram Officer,\n\nMain aap se darkhwast karta/karti hoon ke mera masla hal kiya jaye:\n\n${primary?.issue || message}\n\nAuthority: ${primary?.authority || "Mutalliqa office"}\n\nBarah-e-karam fori tawajjo dein.\n\nShukriya,\n[Aap ka naam]\n[CNIC]\n[Mobile number]`,
    },
    confidenceLevel: primary ? "verified" : "general",
    sources,
    analysis,
  };
}

export function generateLocalGuidance(message: string): CivicGuidance {
  const sources = searchKnowledgeBase(message, 3);
  const analysis = analyzeIssue(message, sources);
  return buildGuidance(message, sources, analysis);
}

export function generateLocalComplaint(req: ComplaintRequest): ComplaintResponse {
  const sources = searchKnowledgeBase(`${req.issue} ${req.department}`, 1);
  const primary = sources[0];

  const english = `Date: ${new Date().toLocaleDateString("en-PK")}

To: ${req.department}
${primary?.authority ? `Authority: ${primary.authority}` : ""}

Subject: Formal Complaint — ${req.issue}

Dear Sir/Madam,

I, ${req.name}, am writing to formally lodge a complaint regarding the following matter:

${req.issue}

${primary?.citizen_right ? `My Rights: ${primary.citizen_right}` : ""}

I request your office to investigate this matter and take appropriate action at the earliest.

${primary?.complaint_process ? `As per official procedure: ${primary.complaint_process}` : ""}

I look forward to your prompt response.

Sincerely,
${req.name}
[CNIC Number]
[Contact Number]
[Address]`;

  const urdu = `تاریخ: ${new Date().toLocaleDateString("ur-PK")}

بنام: ${req.department}

موضوع: باضابطہ شکایت — ${req.issue}

محترم افسر،

میں، ${req.name}، درج ذیل مسئلے کے بارے میں باضابطہ شکایت درج کرانا چاہتا/چاہتی ہوں:

${req.issue}

براہ کرم اس معاملے کی تحقیقات کریں اور فوری کارروائی کریں۔

${primary?.complaint_process || ""}

شکریہ
${req.name}
[شناختی کارڈ نمبر]
[رابطہ نمبر]`;

  const romanUrdu = `Tareekh: ${new Date().toLocaleDateString("en-PK")}

${req.department} ko

Mozu: Formal Shikayat — ${req.issue}

Mohtaram Officer,

Main, ${req.name}, darj zail masle ke bare mein shikayat darj karwana chahta/chahti hoon:

${req.issue}

Barah-e-karam is maamle ki tahqeeqat karein aur fori karwai karein.

Shukriya,
${req.name}
[CNIC]
[Mobile Number]`;

  return { english, urdu, romanUrdu };
}
