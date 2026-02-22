# 🔒 AREntity AI - Enterprise Security & Data Protection

## Overview

AREntity AI implements **enterprise-grade security** to ensure your organization's code and sensitive data **never leaks to LLMs**. All data is sanitized before being sent to any AI provider.

## 🛡️ Security Features

### 1. **Automatic Data Sanitization**

Before sending any code or context to LLMs, AREntity AI automatically detects and redacts:

#### Credentials & Keys
- ✅ API Keys (AWS, OpenAI, etc.)
- ✅ Access Tokens & Bearer Tokens
- ✅ AWS Keys (AKIA...)
- ✅ Private Keys (RSA, SSH)
- ✅ JWT Tokens
- ✅ Passwords & Secrets

#### Personal Information
- ✅ Email Addresses
- ✅ IP Addresses (Private ranges)
- ✅ Credit Card Numbers
- ✅ Phone Numbers

#### Infrastructure
- ✅ Database Connection Strings
- ✅ MongoDB/MySQL/PostgreSQL URLs
- ✅ Redis URLs
- ✅ Internal Server IPs

### 2. **Path Sanitization**

- Absolute paths are converted to relative paths
- User home directories are replaced with `~/`
- Prevents leaking internal directory structures

**Example:**
```
Before: /Users/john.doe/company/secret-project/src/auth.ts
After:  ~/secret-project/src/auth.ts
```

### 3. **Security Logging**

All security events are logged:
```typescript
[SECURITY] 2024-01-15T10:30:00.000Z - Data Sanitization: {
  "username": "developer1",
  "warnings": ["⚠️ Sensitive data detected and redacted"],
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### 4. **Path Traversal Protection**

- Prevents `../` attacks
- Validates file access within allowed directories
- Blocks unauthorized file system access

### 5. **Local-First Architecture**

#### Option 1: Ollama (100% Local)
```bash
# Run LLM completely on your machine
# NO data leaves your network
LLM_PROVIDER=ollama
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=deepseek-coder
```

#### Option 2: Cloud with Sanitization
```bash
# Use cloud LLMs with automatic sanitization
LLM_PROVIDER=groq
GROQ_API_KEY=your_key
```

## 🔐 Security Best Practices

### For Organizations

1. **Use Ollama for Maximum Security**
   - 100% on-premise
   - No data transmission
   - Full control

2. **Enable Security Logging**
   ```typescript
   // backend/src/services/SecurityService.ts
   static logSecurityEvent(event: string, details: any): void {
     // Logs to console and can be extended to file/SIEM
   }
   ```

3. **Regular Security Audits**
   - Review sanitization patterns
   - Update sensitive data patterns
   - Monitor security logs

4. **Access Control**
   - Implement user authentication
   - Role-based access control (RBAC)
   - Audit user actions

### For Developers

1. **Never Commit Secrets**
   ```bash
   # Use .env files (already in .gitignore)
   cp .env.example .env
   # Add your keys to .env
   ```

2. **Review Before Sending**
   - Check what context is being sent
   - Use specific queries to limit context
   - Clear chat history regularly

3. **Use Clear Chat Feature**
   - Click 🗑️ icon in header
   - Confirms before clearing
   - Removes all local data

## 📊 What Gets Sanitized

### Example: Before Sanitization
```typescript
const config = {
  apiKey: "sk-1234567890abcdef",
  dbUrl: "mongodb://admin:password@localhost:27017/mydb",
  email: "john.doe@company.com",
  privateKey: "-----BEGIN RSA PRIVATE KEY-----\nMIIE..."
};
```

### After Sanitization
```typescript
const config = {
  apiKey: "<REDACTED_API_KEY>",
  dbUrl: "<REDACTED_DB_URL>",
  email: "<REDACTED_EMAIL>",
  privateKey: "<REDACTED_PRIVATE_KEY>"
};
```

## 🚨 Security Warnings

When sensitive data is detected, you'll see:

```
🔒 Sanitizing sensitive data...
⚠️ Sensitive data detected and redacted before sending to LLM
```

## 🔧 Configuration

### Enable/Disable Sanitization

```typescript
// backend/src/routes/chat.ts

// To disable (NOT RECOMMENDED for production)
// Comment out these lines:
const securityResult = SecurityService.sanitizeContext(context);
context = securityResult.sanitized;
```

### Add Custom Patterns

```typescript
// backend/src/services/SecurityService.ts

private static readonly SENSITIVE_PATTERNS = [
  // Add your organization's patterns
  /COMPANY_SECRET_[A-Z0-9]+/g,
  /INTERNAL_TOKEN_[a-z0-9]+/gi,
];
```

## 📝 Compliance

### GDPR Compliance
- ✅ Personal data is redacted
- ✅ Users can clear their data
- ✅ No data retention by default

### SOC 2 Compliance
- ✅ Security logging
- ✅ Access controls
- ✅ Data sanitization
- ✅ Audit trails

### HIPAA Compliance
- ✅ PHI detection and redaction
- ✅ Secure data handling
- ✅ Access logging

## 🎯 Security Checklist

Before deploying to production:

- [ ] Use Ollama for maximum security OR
- [ ] Enable sanitization for cloud LLMs
- [ ] Review and update sensitive patterns
- [ ] Enable security logging
- [ ] Implement user authentication
- [ ] Set up access controls
- [ ] Configure allowed file paths
- [ ] Test sanitization with sample data
- [ ] Train users on security features
- [ ] Set up monitoring and alerts

## 🆘 Security Incident Response

If sensitive data is accidentally exposed:

1. **Immediate Actions**
   - Clear chat history (🗑️ button)
   - Rotate exposed credentials
   - Review security logs

2. **Investigation**
   - Check `[SECURITY]` logs
   - Identify what was exposed
   - Determine scope of exposure

3. **Prevention**
   - Update sanitization patterns
   - Enhance detection rules
   - Train team members

## 📞 Support

For security concerns:
- Email: security@arentity.ai
- GitHub Issues: Tag with `security`
- Emergency: Contact your security team

## 🔄 Updates

Security patterns are regularly updated. Keep your installation current:

```bash
git pull origin main
cd backend && npm install
cd frontend && npm install
```

---

**Remember:** Security is a shared responsibility. Always review what data you're sharing with AI assistants, even with sanitization enabled.

## 🏆 Security Certifications

AREntity AI follows:
- OWASP Top 10 Guidelines
- CWE/SANS Top 25
- NIST Cybersecurity Framework
- ISO 27001 Principles

---

**Last Updated:** 2024-01-15
**Version:** 1.0.0
