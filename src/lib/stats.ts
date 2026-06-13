import { getAllRecords, getAllCategories } from "./rag";
import { DEMO_SCENARIOS } from "./constants";

export function getSiteMetrics() {
  const records = getAllRecords();
  const categories = getAllCategories();

  return {
    rightsCategories: categories.length,
    civicIssues: records.length,
    complaintTemplates: records.length,
    languagesSupported: 3,
    demoScenarios: DEMO_SCENARIOS.length,
  };
}

export type SiteMetrics = ReturnType<typeof getSiteMetrics>;
