import knowledgeBase from "./knowledge-base.json";
import type { KnowledgeRecord, Category } from "./types";

const records = knowledgeBase as KnowledgeRecord[];

/**
 * Simple keyword-based RAG retrieval for MVP.
 * Structured for easy migration to vector DB (Pinecone) or PostgreSQL full-text search.
 */
export function getAllRecords(): KnowledgeRecord[] {
  return records;
}

export function getRecordById(id: string): KnowledgeRecord | undefined {
  return records.find((r) => r.id === id);
}

export function getRecordsByCategory(category: Category): KnowledgeRecord[] {
  return records.filter((r) => r.category === category);
}

export function getAllCategories(): Category[] {
  const categories = new Set(records.map((r) => r.category));
  return Array.from(categories);
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s\u0600-\u06FF]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 2);
}

function scoreRecord(query: string, record: KnowledgeRecord): number {
  const queryTokens = tokenize(query);
  const searchText = [
    record.issue,
    record.citizen_right,
    record.authority,
    record.category,
    ...record.keywords,
  ]
    .join(" ")
    .toLowerCase();

  let score = 0;
  for (const token of queryTokens) {
    if (searchText.includes(token)) {
      score += 2;
    }
    for (const keyword of record.keywords) {
      if (keyword.toLowerCase().includes(token) || token.includes(keyword.toLowerCase())) {
        score += 3;
      }
    }
  }

  // Boost exact phrase matches
  const queryLower = query.toLowerCase();
  for (const keyword of record.keywords) {
    if (queryLower.includes(keyword.toLowerCase())) {
      score += 5;
    }
  }

  return score;
}

export function searchKnowledgeBase(
  query: string,
  limit = 5
): KnowledgeRecord[] {
  const scored = records
    .map((record) => ({ record, score: scoreRecord(query, record) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    // Fallback: return records from most likely category
    const fallback = records.slice(0, limit);
    return fallback;
  }

  return scored.slice(0, limit).map((item) => item.record);
}

export function searchRecords(
  query: string,
  category?: Category
): KnowledgeRecord[] {
  let filtered = records;
  if (category) {
    filtered = filtered.filter((r) => r.category === category);
  }

  if (!query.trim()) return filtered;

  const scored = filtered
    .map((record) => ({ record, score: scoreRecord(query, record) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.map((item) => item.record);
}
