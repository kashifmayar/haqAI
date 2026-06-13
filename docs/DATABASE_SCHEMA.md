# HaqAI Database Schema

## Current MVP: JSON Knowledge Base

The MVP uses a structured JSON file (`src/lib/knowledge-base.json`) as the data store. The schema is designed for easy migration to PostgreSQL.

## Knowledge Record Schema

```typescript
interface KnowledgeRecord {
  id: string;              // Unique identifier (e.g., "nadra-001")
  category: Category;      // One of 10 civic categories
  issue: string;           // Human-readable issue description
  citizen_right: string;   // Explanation of citizen's legal right
  official_process: string;// Step-by-step official procedure
  authority: string;       // Responsible government authority
  complaint_process: string;// How to file a complaint
  sample_complaint: string;// Template complaint letter
  keywords: string[];      // Search keywords for RAG retrieval
}
```

## Categories Enum

```sql
CREATE TYPE civic_category AS ENUM (
  'NADRA Services',
  'Passport Services',
  'Driving License Services',
  'Labour Rights',
  'Consumer Protection',
  'Utility Complaints',
  'Police Interaction',
  'Public Service Complaints',
  'Local Government Services',
  'Women''s Rights Resources'
);
```

## PostgreSQL Migration Schema

```sql
-- Knowledge base table
CREATE TABLE knowledge_records (
  id VARCHAR(20) PRIMARY KEY,
  category civic_category NOT NULL,
  issue TEXT NOT NULL,
  citizen_right TEXT NOT NULL,
  official_process TEXT NOT NULL,
  authority TEXT NOT NULL,
  complaint_process TEXT NOT NULL,
  sample_complaint TEXT NOT NULL,
  keywords TEXT[] NOT NULL DEFAULT '{}',
  embedding VECTOR(1536),  -- For pgvector RAG
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Full-text search index
CREATE INDEX idx_knowledge_fts ON knowledge_records
  USING GIN (to_tsvector('english', issue || ' ' || citizen_right || ' ' || authority));

-- Category index
CREATE INDEX idx_knowledge_category ON knowledge_records (category);

-- Vector similarity index (pgvector)
CREATE INDEX idx_knowledge_embedding ON knowledge_records
  USING ivfflat (embedding vector_cosine_ops) WITH (lists = 10);

-- Keywords GIN index
CREATE INDEX idx_knowledge_keywords ON knowledge_records USING GIN (keywords);
```

## Future Tables

```sql
-- User sessions (optional, for analytics)
CREATE TABLE chat_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  language VARCHAR(10),
  category_detected civic_category
);

-- Chat messages (optional, for improvement)
CREATE TABLE chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES chat_sessions(id),
  role VARCHAR(10) NOT NULL, -- 'user' | 'assistant'
  content TEXT NOT NULL,
  guidance JSONB,
  sources TEXT[],  -- knowledge record IDs used
  confidence VARCHAR(10),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Generated complaints
CREATE TABLE complaints (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  issue TEXT NOT NULL,
  department VARCHAR(255) NOT NULL,
  english_text TEXT,
  urdu_text TEXT,
  roman_urdu_text TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Feedback for knowledge base improvement
CREATE TABLE feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  record_id VARCHAR(20) REFERENCES knowledge_records(id),
  helpful BOOLEAN,
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

## Pinecone Vector DB Schema (Alternative)

```json
{
  "id": "nadra-001",
  "values": [0.1, 0.2, ...],
  "metadata": {
    "category": "NADRA Services",
    "issue": "CNIC application delayed",
    "authority": "NADRA Regional Office",
    "keywords": ["cnic", "nadra", "delay"]
  }
}
```

## Data Statistics (MVP)

| Category | Records |
|----------|---------|
| NADRA Services | 6 |
| Passport Services | 5 |
| Driving License Services | 5 |
| Labour Rights | 7 |
| Consumer Protection | 6 |
| Utility Complaints | 6 |
| Police Interaction | 6 |
| Public Service Complaints | 6 |
| Local Government Services | 5 |
| Women's Rights Resources | 6 |
| **Total** | **58** |
