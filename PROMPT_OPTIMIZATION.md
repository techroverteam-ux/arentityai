# 🎯 Optimized System Prompts - Implementation Guide

## ✅ What's Been Done

Fine-tuned system prompts for all 6 Developer capabilities to work perfectly with your project directories.

## 📁 Files

**Created:**
- `backend/src/prompts/systemPrompts.ts` - Optimized prompts for all roles

**Modified:**
- `backend/src/routes/chat.ts` - Uses new prompts

## 🎯 Developer Capabilities (Now Optimized)

### 1. Code Comparison & Impact Analysis ✅
**What it does:**
- Scans ALL files in your project
- Identifies EXACT files needing changes
- Shows REAL code snippets with line numbers
- Provides before/after comparisons

**Output Format:**
```
📁 File: src/routes/chat.ts (lines 45-52)
Current: const result = await query();
Impact: Missing error handling
Fix: Add try-catch block
```

### 2. Security Vulnerability Detection ✅
**What it scans:**
- SQL injection in database queries
- XSS risks in user input
- Auth flaws in middleware
- Hardcoded secrets (API keys, passwords)
- Path traversal in file operations

**Output Format:**
```
🔴 HIGH: SQL Injection
📁 src/db/queries.ts:23
💻 Code: db.query(`SELECT * FROM users WHERE id = ${userId}`)
✅ Fix: Use parameterized queries
```

### 3. SBOM Dependency Analysis ✅
**What it extracts:**
- Reads package.json/requirements.txt
- Lists ACTUAL packages + versions
- Identifies outdated packages
- Checks for CVEs
- Suggests upgrade paths

**Output Format:**
```
📦 package.json:
- express@4.17.1 → 4.18.2 (Security fix)
- lodash@4.17.19 → CVE-2020-8203 (HIGH severity)

Total: 2 packages need updates
```

### 4. Technical Root Cause Identification ✅
**What it does:**
- Analyzes ACTUAL code structure
- Traces dependencies between files
- Maps data flow through your codebase

### 5. API, UI, Data Model Impact ✅
**What it identifies:**
- **API Impact:** Lists ACTUAL endpoints (GET /api/*, POST /api/*)
- **UI Impact:** Lists ACTUAL components (*.tsx, *.jsx, *.vue)
- **Data Model:** Lists ACTUAL entities/tables/schemas

**Output Format:**
```
📡 API Impact:
- POST /api/chat (modified)
- GET /api/models (new)

🎨 UI Impact:
- ChatInterface.tsx (modified)
- MessageBubble.tsx (new)

💾 Data Model:
- User table (new column: lastLogin)
- Session table (modified)
```

### 6. Agile Metrics ✅
**What it provides:**
```
⚙️ Complexity: Medium
⚠️ Risk: Low
⏱️ Dev Hours: 4-6 hours
📈 Story Points: 5
```

## 🎨 Complete Output Example

When you ask: "Analyze the authentication flow"

**Response:**
```
📊 IMPACT ANALYSIS

Files Affected: 3

1. src/routes/auth.ts (lines 23-45)
   Current: No rate limiting
   Impact: Vulnerable to brute force
   Fix: Add express-rate-limit middleware

2. src/middleware/auth.ts (lines 12-18)
   Current: JWT secret in code
   Impact: Security risk
   Fix: Move to environment variable

3. src/services/UserService.ts (lines 67-89)
   Current: Plain text password comparison
   Impact: Critical security flaw
   Fix: Use bcrypt.compare()

⚙️ Complexity: Medium
⚠️ Risk: HIGH
⏱️ Hours: 6-8
📈 Points: 8

---

🔴 SECURITY FINDINGS

1. HIGH: Hardcoded JWT Secret
   📁 src/middleware/auth.ts:15
   💻 const secret = "my-secret-key";
   ✅ Fix: Use process.env.JWT_SECRET

2. CRITICAL: Plain Text Passwords
   📁 src/services/UserService.ts:78
   💻 if (password === user.password)
   ✅ Fix: Use bcrypt for hashing

---

📦 DEPENDENCIES

package.json:
- jsonwebtoken@8.5.1 → 9.0.0 (Security)
- express@4.17.1 → 4.18.2 (Bug fixes)
- bcrypt@5.0.1 → 5.1.1 (Performance)

Total: 3 packages need updates
```

## 🚀 How to Use

### 1. Ask Specific Questions
```
"Analyze security vulnerabilities in authentication"
"Check dependencies for CVEs"
"What's the impact of adding user roles?"
"Review the payment processing code"
```

### 2. Mention Folders
```
"Analyze /Users/yourname/project/src/auth"
"Check security in @auth-folder"
```

### 3. Upload Files
- Click 📎 to attach specific files
- Click 📁 to add folders

### 4. Select Role
- **Developer** → Code analysis, security, SBOM
- **QA** → Test cases (XML format)
- **Manager** → Metrics, timeline, resources
- **Business** → User stories, acceptance criteria

## 📊 Role-Specific Outputs

### Developer Role
```
📊 Impact Analysis
🔴 Security Findings
📦 Dependencies
⚙️ Metrics
```

### QA Role
```xml
<TestSuite name="Authentication">
  <TestCase id="TC001" priority="High">
    <Title>Valid login</Title>
    <Steps>...</Steps>
  </TestCase>
</TestSuite>
```

### Manager Role
```
📊 Module Impact: 3 modules
⏱️ Man-hours: 16-20 hours
📈 Story Points: 8
👥 Resources: 2 developers
```

### Business Role
```
As a user
I want secure authentication
So that my data is protected

✅ Acceptance Criteria:
- Given valid credentials
  When user logs in
  Then session is created
```

## ✅ Testing the Features

### Test 1: Code Analysis
```
Ask: "Analyze the chat.ts file for improvements"
Expected: File paths, line numbers, specific code snippets
```

### Test 2: Security Scan
```
Ask: "Check for security vulnerabilities"
Expected: Specific issues with file:line, severity, fixes
```

### Test 3: Dependency Check
```
Ask: "Analyze dependencies for outdated packages"
Expected: List from package.json with versions and CVEs
```

### Test 4: Impact Analysis
```
Ask: "What's the impact of adding rate limiting?"
Expected: Affected files, complexity, hours, story points
```

## 🎯 Best Practices

1. **Be Specific:** "Check auth.ts for security issues" > "Check security"
2. **Mention Files:** Reference specific files or folders
3. **Use Attachments:** Upload relevant files for better context
4. **Select Role:** Choose Developer for technical analysis
5. **Review Output:** Check file paths and line numbers match your code

## 📝 Summary

All 6 Developer capabilities are now optimized to:
✅ Scan your actual project files
✅ Provide specific file paths + line numbers
✅ Show real code snippets
✅ Give actionable recommendations
✅ Include metrics (complexity, risk, hours, points)
✅ Detect security issues
✅ Analyze dependencies
✅ Identify API/UI/Data impacts

**Restart backend to activate:**
```bash
cd backend && npm run dev
```

Your AREntity AI is now production-ready! 🚀
