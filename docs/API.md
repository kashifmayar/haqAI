# HaqAI API Documentation

Base URL: `http://localhost:3000/api`

## Endpoints

### POST /api/chat

Generate civic guidance from a user message.

**Request:**
```json
{
  "message": "My passport application is delayed"
}
```

**Response:**
```json
{
  "guidance": {
    "situationSummary": "Based on your message...",
    "yourRights": ["Normal passport processing takes 10-15 working days..."],
    "recommendedAction": ["Track at passport.gov.pk...", "Visit Regional Passport Office..."],
    "relevantAuthority": "Directorate General of Immigration & Passports (DGIP)",
    "complaintProcedure": ["File complaint at passport office...", "Call DGIP helpline..."],
    "complaintDraft": {
      "english": "Dear Sir/Madam,\n\nI applied for passport...",
      "urdu": "محترم افسر،\n\nمیں نے پاسپورٹ کے لیے درخواست دی...",
      "romanUrdu": "Mohtaram Officer,\n\nMain ne passport ke liye darkhwast di..."
    },
    "confidenceLevel": "verified",
    "sources": [{ "id": "passport-001", "category": "Passport Services", "issue": "..." }],
    "analysis": {
      "issueType": "Passport application delayed beyond normal processing time",
      "department": "Passport Services",
      "severity": "medium",
      "userIntent": "Seeking guidance and complaint help",
      "detectedLanguage": "en"
    }
  }
}
```

**Errors:**
- `400` — Missing or empty message, or message too long (>2000 chars)
- `500` — Processing error

---

### POST /api/complaint

Generate a formal complaint letter.

**Request:**
```json
{
  "name": "Muhammad Ali",
  "issue": "My CNIC application has been delayed for 45 days",
  "department": "NADRA Regional Office Lahore",
  "language": "en"
}
```

**Response:**
```json
{
  "complaint": {
    "english": "Date: 11/06/2026\n\nTo: NADRA Regional Office Lahore\n...",
    "urdu": "تاریخ: 11/06/2026\n\nبنام: NADRA Regional Office Lahore\n...",
    "romanUrdu": "Tareekh: 11/06/2026\n\nNADRA Regional Office Lahore ko\n..."
  }
}
```

**Errors:**
- `400` — Missing required fields (name, issue, department)
- `500` — Generation error

---

### GET /api/knowledge

Browse and search the knowledge base.

**Query Parameters:**

| Param | Type | Description |
|-------|------|-------------|
| `id` | string | Get single record by ID |
| `category` | string | Filter by category |
| `q` | string | Search query |
| `action` | string | `categories` to list all categories |

**Examples:**

```
GET /api/knowledge                          → All records
GET /api/knowledge?id=nadra-001             → Single record
GET /api/knowledge?category=NADRA+Services  → By category
GET /api/knowledge?q=passport+delay         → Search
GET /api/knowledge?action=categories        → List categories
```

**Response (all records):**
```json
{
  "records": [
    {
      "id": "nadra-001",
      "category": "NADRA Services",
      "issue": "CNIC application delayed beyond 30 days",
      "citizen_right": "Under NADRA policy...",
      "official_process": "Visit NADRA Registration Center...",
      "authority": "NADRA Regional Office",
      "complaint_process": "File complaint at NADRA regional office...",
      "sample_complaint": "I applied for CNIC on [DATE]...",
      "keywords": ["cnic", "nadra", "delay"]
    }
  ]
}
```

---

### GET /api/status

System health and configuration.

**Response:**
```json
{
  "status": "ok",
  "mode": "local",
  "knowledgeBaseRecords": 58,
  "version": "1.0.0"
}
```

`mode` is either `"local"` (fallback) or `"openai"` (GPT-4o active).
