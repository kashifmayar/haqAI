# HaqAI System Architecture

## Overview

HaqAI is a full-stack Next.js application that combines a curated civic knowledge base with AI-powered guidance to help Pakistani citizens navigate government services.

## Architecture Diagram

```mermaid
graph TB
    subgraph "Client Layer"
        LP[Landing Page]
        ASK[Ask HaqAI Chat]
        LIB[Rights Library]
        COMP[Complaint Generator]
        ABT[About Page]
    end

    subgraph "API Layer (Next.js Routes)"
        CHAT["/api/chat"]
        COMPLAINT["/api/complaint"]
        KNOW["/api/knowledge"]
        STATUS["/api/status"]
    end

    subgraph "AI Layer"
        AI[AI Service]
        OPENAI[OpenAI GPT-4o]
        LOCAL[Local Fallback Engine]
    end

    subgraph "Knowledge Layer"
        RAG[RAG Retrieval Engine]
        KB[(Knowledge Base JSON<br/>50+ Records)]
    end

    ASK --> CHAT
    COMP --> COMPLAINT
    LIB --> KNOW

    CHAT --> AI
    COMPLAINT --> AI
    KNOW --> RAG

    AI --> OPENAI
    AI --> LOCAL
    AI --> RAG
    LOCAL --> RAG
    RAG --> KB
```

## Data Flow

### Chat Flow

1. User sends message via Ask HaqAI page
2. Message sent to `POST /api/chat`
3. RAG engine searches knowledge base for relevant records
4. If OpenAI key available: GPT-4o generates guidance using RAG context
5. If no API key: Local fallback generates structured guidance
6. Response includes: rights, actions, authority, complaint draft, confidence level
7. Client renders structured guidance card

### RAG Retrieval

```
User Query → Tokenize → Score Records (keyword matching) → Top-K Results → AI Context
```

Current MVP uses keyword-based scoring. Migration path:
- **Phase 2**: OpenAI embeddings + Pinecone vector DB
- **Phase 3**: PostgreSQL with pgvector + full-text search

## Component Architecture

```
┌─────────────────────────────────────────┐
│              Pages (App Router)          │
├──────────┬──────────┬──────────┬────────┤
│ Landing  │   Ask    │ Library  │Complaint│
└────┬─────┴────┬─────┴────┬─────┴────┬───┘
     │          │          │          │
┌────┴──────────┴──────────┴──────────┴───┐
│           Shared Components              │
│  Header │ Footer │ GuidanceCard │ Demo  │
├─────────────────────────────────────────┤
│              UI Primitives               │
│  Button │ Card │ Input │ Badge │ Tabs    │
└─────────────────────────────────────────┘
```

## AI Modes

| Mode | Trigger | Behavior |
|------|---------|----------|
| OpenAI | `OPENAI_API_KEY` set | GPT-4o with RAG context, JSON response |
| Local | No API key or `FORCE_LOCAL_MODE=true` | Template-based guidance from KB records |

## Security Considerations

- No user data persisted (stateless API)
- Input validation on all endpoints (max 2000 chars)
- API keys server-side only (never exposed to client)
- No authentication required for MVP (public service)

## Scalability Path

1. **Current**: JSON file + keyword RAG (MVP)
2. **Next**: PostgreSQL + pgvector for vector search
3. **Future**: Pinecone/Weaviate + Redis caching + rate limiting
4. **Scale**: Kubernetes deployment + CDN + multi-region
