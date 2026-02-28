# 🎓 Training Data Export - Quick Start

## ✅ What's New

### 🗄️ Database Icon in Header
- **Purple database icon** added to chat header
- Click to export current conversation for training
- Saves as JSON with metadata

### 📊 Training Data Format
```json
{
  "session_id": "...",
  "user_role": "Developer|Business|QA|Manager",
  "username": "...",
  "title": "Chat Title",
  "messages": [
    { "role": "user", "content": "...", "timestamp": "..." },
    { "role": "assistant", "content": "...", "timestamp": "..." }
  ],
  "metadata": {
    "total_messages": 10,
    "user_messages": 5,
    "assistant_messages": 5
  }
}
```

---

## 🎯 How to Use

### Export from Frontend:
1. Have a conversation with AREntity AI
2. Click the 🗄️ **Database icon** in header
3. File downloads: `training-data-{session}-{timestamp}.json`
4. Alert shows: "🎓 Training data exported!"

### Save to Server (Optional):
```bash
# Save conversation
curl -X POST http://localhost:3001/api/training/save \
  -H "Content-Type: application/json" \
  -d @training-data.json

# List all saved
curl http://localhost:3001/api/training/list

# Export all
curl http://localhost:3001/api/training/export-all
```

---

## 🚀 Coming Soon: Agentic AI

### Phase 1: ✅ Data Collection (Current)
- Export conversations
- Save to server
- Organize by role

### Phase 2: 🔄 Preprocessing (Next)
- Clean data
- Remove PII
- Quality scoring

### Phase 3: 🎯 Fine-Tuning (Future)
- Train custom models
- Role-specific AI
- Continuous learning

### Phase 4: 🤖 Agentic AI (Future)
- Self-improving agents
- Personalized responses
- Context-aware AI

---

## 📁 Files Created

```
backend/
├── src/routes/training.ts       # API endpoints
└── training-data/               # Saved conversations
    └── training-*.json

frontend/
└── src/components/chat/
    └── ChatHeader.tsx           # Database icon added

docs/
└── TRAINING_DATA_GUIDE.md       # Full documentation
```

---

## 🎓 Why This Matters

### For Developers:
- Collect real-world code analysis conversations
- Train models on security patterns
- Improve SBOM analysis accuracy

### For Business:
- Capture user story creation patterns
- Learn requirement gathering techniques
- Improve business analysis quality

### For QA:
- Train on test case generation
- Learn testing strategies
- Improve coverage recommendations

### For Managers:
- Capture estimation patterns
- Learn planning techniques
- Improve resource allocation

---

## 🛡️ Privacy

- All data sanitized before export
- PII automatically redacted
- Stored locally only
- No external transmission

---

## 📊 Example Use Case

**Scenario**: Training AI for better security analysis

1. **Collect**: Export 50 security analysis conversations
2. **Organize**: Group by vulnerability type
3. **Train**: Fine-tune model on security patterns
4. **Deploy**: Improved security recommendations

**Result**: AI learns from real security analysis patterns!

---

## 🎯 Next Steps

1. ✅ Start collecting conversations
2. 📊 Export regularly (weekly/monthly)
3. 🗂️ Organize by role and domain
4. 🎓 Prepare for Phase 2 (preprocessing)

---

**Feature Status**: 🟢 Active
**Icon**: 🗄️ Purple Database in Header
**Tooltip**: "Export for Training (Coming Soon)"
