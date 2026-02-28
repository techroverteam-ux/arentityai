# 🎓 AREntity AI - Training Data Collection

## Overview
AREntity AI now includes a **Training Data Export** feature to collect high-quality conversations for future LLM training and fine-tuning.

---

## 🚀 Features

### 1. **Export Training Data (Frontend)**
- Click the 🗄️ Database icon in the chat header
- Exports current conversation as JSON
- Includes metadata: role, username, timestamps
- Format ready for LLM training

### 2. **Save to Server (Backend)**
- POST `/api/training/save` - Save conversation to server
- GET `/api/training/list` - List all saved conversations
- GET `/api/training/export-all` - Export all training data

### 3. **Training Data Format**
```json
{
  "session_id": "1234567890",
  "user_role": "Developer",
  "username": "dev",
  "title": "SBOM Analysis Request",
  "created_at": "2024-02-27T10:30:00.000Z",
  "messages": [
    {
      "role": "user",
      "content": "Analyze security vulnerabilities in my project",
      "timestamp": "2024-02-27T10:30:00.000Z"
    },
    {
      "role": "assistant",
      "content": "I'll analyze your project for security vulnerabilities...",
      "timestamp": "2024-02-27T10:30:15.000Z"
    }
  ],
  "metadata": {
    "total_messages": 10,
    "user_messages": 5,
    "assistant_messages": 5,
    "saved_at": "2024-02-27T10:35:00.000Z"
  }
}
```

---

## 📊 Use Cases

### 1. **Role-Specific Training**
Collect conversations by role:
- Developer: Code analysis, security scans
- Business: User stories, requirements
- QA: Test case generation
- Manager: Estimation, planning

### 2. **Domain-Specific Fine-Tuning**
- Security analysis conversations
- SBOM dependency analysis
- Code review patterns
- Business requirement gathering

### 3. **Quality Improvement**
- Identify common user queries
- Improve response accuracy
- Train on successful interactions
- Learn from edge cases

---

## 🎯 Coming Soon: Agentic AI Training

### Phase 1: Data Collection ✅ (Current)
- Export conversations as JSON
- Save to server
- Organize by role and domain

### Phase 2: Data Preprocessing (Coming Soon)
- Clean and normalize conversations
- Remove PII and sensitive data
- Format for training pipelines
- Quality scoring

### Phase 3: Fine-Tuning Pipeline (Coming Soon)
- Integrate with OpenAI fine-tuning API
- Support for Llama, Mistral models
- Automated training workflows
- Model versioning

### Phase 4: Agentic AI (Coming Soon)
- Self-improving AI agents
- Continuous learning from interactions
- Personalized responses per role
- Context-aware recommendations

---

## 📁 File Structure

```
backend/
├── src/
│   └── routes/
│       └── training.ts          # Training API endpoints
└── training-data/               # Saved conversations
    ├── training-Developer-123.json
    ├── training-Business-456.json
    └── training-QA-789.json
```

---

## 🔧 API Endpoints

### Save Training Data
```bash
POST /api/training/save
Content-Type: application/json

{
  "session_id": "123",
  "user_role": "Developer",
  "username": "dev",
  "title": "Security Analysis",
  "messages": [...],
  "metadata": {...}
}
```

### List Training Data
```bash
GET /api/training/list

Response:
{
  "success": true,
  "files": [
    {
      "filename": "training-Developer-123.json",
      "size": 15420,
      "created": "2024-02-27T10:30:00.000Z",
      "user_role": "Developer",
      "username": "dev",
      "title": "Security Analysis",
      "message_count": 10
    }
  ]
}
```

### Export All Training Data
```bash
GET /api/training/export-all

Response:
{
  "success": true,
  "total_conversations": 50,
  "total_messages": 500,
  "conversations": [...]
}
```

---

## 🛡️ Privacy & Security

### Data Sanitization
- All training data goes through security sanitization
- PII is automatically redacted
- API keys and secrets are removed
- Compliant with GDPR and data privacy laws

### Storage
- Training data stored locally in `backend/training-data/`
- Not sent to external services
- Can be encrypted at rest
- Access controlled via API

---

## 📈 Training Metrics

Track training data quality:
- **Total Conversations**: Number of saved chats
- **Messages per Role**: Distribution by user role
- **Average Length**: Tokens per conversation
- **Quality Score**: Based on completeness and relevance

---

## 🎓 Best Practices

### 1. **Collect Diverse Data**
- Include all user roles
- Various query types
- Success and failure cases
- Edge cases and errors

### 2. **Quality Over Quantity**
- Focus on complete conversations
- Include context and follow-ups
- Capture successful resolutions
- Document user feedback

### 3. **Regular Exports**
- Export weekly or monthly
- Backup training data
- Version control datasets
- Track improvements

---

## 🚀 Future Enhancements

1. **Automated Quality Scoring**
   - Rate conversation quality
   - Filter low-quality data
   - Prioritize high-value interactions

2. **Data Augmentation**
   - Generate synthetic variations
   - Expand training dataset
   - Balance role distribution

3. **Real-time Learning**
   - Continuous model updates
   - A/B testing new models
   - Performance monitoring

4. **Multi-modal Training**
   - Include code snippets
   - Attach file contexts
   - Visual diagrams

---

## 📞 Support

For questions about training data:
- Check `/api/training/list` for saved data
- Review `backend/training-data/` directory
- Contact: training@arentity.ai

---

**Status**: ✅ Phase 1 Complete - Data Collection Active
**Next**: 🔄 Phase 2 - Preprocessing Pipeline (Q2 2024)
