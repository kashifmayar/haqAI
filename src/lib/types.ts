export type Category =
  | "NADRA Services"
  | "Passport Services"
  | "Driving License Services"
  | "Labour Rights"
  | "Consumer Protection"
  | "Utility Complaints"
  | "Police Interaction"
  | "Public Service Complaints"
  | "Local Government Services"
  | "Women's Rights Resources";

export interface KnowledgeRecord {
  id: string;
  category: Category;
  issue: string;
  citizen_right: string;
  official_process: string;
  authority: string;
  complaint_process: string;
  sample_complaint: string;
  keywords: string[];
}

export interface RightsAnalysis {
  issueType: string;
  department: string;
  severity: "low" | "medium" | "high" | "urgent";
  userIntent: string;
  detectedLanguage: "en" | "ur" | "roman-ur";
}

export interface CivicGuidance {
  situationSummary: string;
  yourRights: string[];
  recommendedAction: string[];
  relevantAuthority: string;
  complaintProcedure: string[];
  complaintDraft: {
    english: string;
    urdu: string;
    romanUrdu: string;
  };
  confidenceLevel: "verified" | "general" | "limited";
  sources: KnowledgeRecord[];
  analysis: RightsAnalysis;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  guidance?: CivicGuidance;
  timestamp: number;
}

export interface ComplaintRequest {
  name: string;
  issue: string;
  department: string;
  language?: "en" | "ur" | "roman-ur";
}

export interface ComplaintResponse {
  english: string;
  urdu: string;
  romanUrdu: string;
}
