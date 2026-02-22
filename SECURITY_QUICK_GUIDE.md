# 🔒 Quick Security Guide

## 🎯 TL;DR

AREntity AI **automatically protects your sensitive data** before sending anything to LLMs.

## 🛡️ What's Protected (Automatically)

```
✅ API Keys          → <REDACTED_API_KEY>
✅ Passwords         → <REDACTED_PASSWORD>
✅ Email Addresses   → <REDACTED_EMAIL>
✅ Database URLs     → <REDACTED_DB_URL>
✅ Private Keys      → <REDACTED_PRIVATE_KEY>
✅ IP Addresses      → <REDACTED_IP>
✅ Credit Cards      → <REDACTED_CARD>
✅ JWT Tokens        → <REDACTED_JWT>
```

## 🚀 Quick Start

### Option 1: Maximum Security (Recommended)
```bash
# Use Ollama - 100% local, no data leaves your machine
LLM_PROVIDER=ollama
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=deepseek-coder
```

### Option 2: Cloud with Auto-Sanitization
```bash
# Use Groq/OpenRouter with automatic data protection
LLM_PROVIDER=groq
GROQ_API_KEY=your_key
# All sensitive data automatically redacted ✅
```

## 📱 Using the App

### View Security Status
1. Click 🛡️ icon in header
2. See what's protected
3. View before/after examples

### Clear Chat Securely
1. Click 🗑️ icon in header
2. Confirm in modal
3. All data cleared from localStorage

### Monitor Security
Watch for these messages:
```
🔒 Sanitizing sensitive data...
⚠️ Sensitive data detected and redacted before sending to LLM
```

## 🔍 Example

### Your Code (Before)
```typescript
const config = {
  apiKey: "sk-1234567890abcdef",
  dbUrl: "mongodb://admin:password@localhost:27017/mydb",
  email: "john.doe@company.com"
};
```

### Sent to LLM (After)
```typescript
const config = {
  apiKey: "<REDACTED_API_KEY>",
  dbUrl: "<REDACTED_DB_URL>",
  email: "<REDACTED_EMAIL>"
};
```

## ✅ Compliance

- **GDPR** ✅ Personal data protected
- **SOC 2** ✅ Security logging enabled
- **HIPAA** ✅ PHI detection active
- **OWASP** ✅ Top 10 guidelines followed

## 🎓 Best Practices

1. ✅ Use Ollama for maximum security
2. ✅ Clear chat history regularly (🗑️ button)
3. ✅ Review context before sending
4. ✅ Never commit .env files
5. ✅ Check security logs periodically

## 📚 More Information

- Full Guide: [SECURITY.md](SECURITY.md)
- Implementation: [SECURITY_IMPLEMENTATION.md](SECURITY_IMPLEMENTATION.md)
- In-App: Click 🛡️ icon

---

**Your data is safe. Your secrets stay secret.** 🔒
