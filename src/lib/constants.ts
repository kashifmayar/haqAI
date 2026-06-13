import {
  Plane,
  Shield,
  Briefcase,
  Zap,
  FileWarning,
  Building2,
  type LucideIcon,
} from "lucide-react";

export const SITE = {
  name: "HaqAI",
  title: "HaqAI – AI-Powered Citizen Rights & Complaint Assistant",
  sloganUrdu: "جاگو پاکستانیو، اپنے حق کو پہچانو",
  sloganEnglish: "Know Your Rights. Raise Your Voice.",
  description:
    "HaqAI empowers Pakistani citizens by helping them understand their rights, navigate public services, and generate complaint drafts in simple English and Urdu.",
  tagline: "Helping citizens know their rights and what to do next.",
  github: "https://github.com/kashifmayar/haqai",
  lastUpdated: "June 2026",
};

export const FOCUS_ISSUES = [
  "Passport delays",
  "NADRA application problems",
  "Police interactions",
  "Salary not paid",
  "Consumer rights violations",
  "Utility billing disputes",
  "Government office delays",
  "Public service complaints",
];

export const DEMO_SCENARIOS = [
  {
    id: "passport",
    label: "Passport delayed",
    icon: Plane,
    message:
      "My passport application is delayed. I applied over a month ago and still have not received it.",
  },
  {
    id: "police",
    label: "Police took my CNIC",
    icon: Shield,
    message:
      "A police officer took my CNIC at the station and did not give me a receipt. What should I do?",
  },
  {
    id: "salary",
    label: "Salary not paid",
    icon: Briefcase,
    message:
      "My employer is not paying my salary. I have not received wages for the last two months.",
  },
  {
    id: "electricity",
    label: "Electricity bill incorrect",
    icon: Zap,
    message:
      "My electricity bill is incorrect this month. The meter reading does not match what LESCO charged me.",
  },
  {
    id: "government",
    label: "Government office delay",
    icon: Building2,
    message:
      "A government office keeps delaying my work. I submitted my documents weeks ago with no response.",
  },
  {
    id: "nadra",
    label: "NADRA rejected",
    icon: FileWarning,
    message:
      "NADRA rejected my application without giving any reason. How can I appeal or fix this?",
  },
] as const;

export interface ProblemCard {
  id: string;
  title: string;
  icon: LucideIcon;
  problem: string;
  whyItMatters: string;
  howHaqAIHelps: string;
}

export const PROBLEMS_WE_SOLVE: ProblemCard[] = [
  {
    id: "passport",
    title: "Passport Delays",
    icon: Plane,
    problem: "Citizens wait weeks or months without knowing why their passport is stuck.",
    whyItMatters: "Delays affect travel, jobs abroad, and family emergencies.",
    howHaqAIHelps: "Shows your rights, DGIP complaint steps, and a ready complaint draft.",
  },
  {
    id: "government",
    title: "Government Office Misconduct",
    icon: Building2,
    problem: "Files sit on desks, officials are absent, or citizens are sent office to office.",
    whyItMatters: "Wasted time, lost documents, and no accountability.",
    howHaqAIHelps: "Identifies the right authority and how to escalate through official channels.",
  },
  {
    id: "salary",
    title: "Salary Disputes",
    icon: Briefcase,
    problem: "Employers delay or refuse to pay wages workers have earned.",
    whyItMatters: "Families depend on timely salary for food, rent, and education.",
    howHaqAIHelps: "Explains labour law rights and Labour Department complaint procedure.",
  },
  {
    id: "consumer",
    title: "Consumer Complaints",
    icon: FileWarning,
    problem: "Shops overcharge, sell defective goods, or refuse refunds.",
    whyItMatters: "Hard-earned money is lost when sellers are not held accountable.",
    howHaqAIHelps: "Guides you to consumer protection authorities with a formal complaint letter.",
  },
  {
    id: "police",
    title: "Police Interactions",
    icon: Shield,
    problem: "CNIC taken without receipt, FIR refused, or harassment at stations.",
    whyItMatters: "Citizens feel powerless against authority without knowing their rights.",
    howHaqAIHelps: "Explains legal protections and how to complain to senior police officers.",
  },
  {
    id: "utility",
    title: "Utility Billing Issues",
    icon: Zap,
    problem: "Wrong meter readings, overbilling, or disconnection without notice.",
    whyItMatters: "Utility bills are a major household expense; errors hurt families.",
    howHaqAIHelps: "Shows DISCO complaint process and sample letter for bill correction.",
  },
];

export const CATEGORY_ICONS: Record<string, string> = {
  "NADRA Services": "🪪",
  "Passport Services": "✈️",
  "Driving License Services": "🚗",
  "Labour Rights": "💼",
  "Consumer Protection": "🛒",
  "Utility Complaints": "⚡",
  "Police Interaction": "🚔",
  "Public Service Complaints": "🏛️",
  "Local Government Services": "🏘️",
  "Women's Rights Resources": "👩",
};

export const DISCLAIMER =
  "This information is intended as general civic guidance and should not be considered formal legal advice.";

export type UILanguage = "en" | "ur" | "roman";

export const LANGUAGE_LABELS: Record<UILanguage, string> = {
  en: "English",
  ur: "اردو",
  roman: "Roman Urdu",
};
