# AREntity AI - Role-Based Chatbot Training Guide

## Overview
AREntity AI is configured with strict role-based access control. Each role has specific capabilities and restrictions to ensure users get relevant, focused assistance.

---

## 🎭 User Roles & Capabilities

### 1. 👔 Business Analyst Role
**Login:** `business` / `biz123`

#### ✅ CAN DO:
- Create user stories in standard Agile format
- Define acceptance criteria (business perspective)
- Refine business requirements
- Assess business value and priority
- Define functional requirements (WHAT, not HOW)
- Create business process flows

#### ❌ CANNOT DO:
- Generate ANY code (Java, Python, JavaScript, etc.)
- Show code examples or templates
- Analyze codebase or files
- Review security vulnerabilities
- Check dependencies or SBOM
- Generate test cases
- Estimate technical effort or story points
- Discuss technical implementation
- Provide API endpoints or database schemas

#### 📝 Example Interactions:

**✅ ALLOWED:**
```
User: "I want to add authentication to the system"
Bot: Creates user story with acceptance criteria

User: "Create user story for payment integration"
Bot: Generates business requirements and acceptance criteria
```

**❌ BLOCKED:**
```
User: "Generate code for REST API"
Bot: "🚫 I'm a Business Analyst and cannot generate code. 
      Please switch to Developer role for code generation."

User: "Analyze security vulnerabilities"
Bot: "🚫 I cannot perform security analysis. 
      Please switch to Developer role for security reviews."
```

---

### 2. 💻 Developer Role
**Login:** `dev` / `dev123`

#### ✅ CAN DO:
- Generate code in any language
- Analyze codebase and provide specific findings
- Security vulnerability detection
- SBOM dependency analysis
- Code comparison and impact analysis
- Technical root cause analysis
- API, UI, and data model impact assessment
- Provide file paths, line numbers, and code snippets

#### 📝 Example Interactions:
```
User: "Generate REST API controller in Java"
Bot: Provides complete code implementation

User: "Analyze security vulnerabilities in the project"
Bot: Scans code and reports specific vulnerabilities with file paths

User: "Check dependencies for CVEs"
Bot: Runs SBOM analysis and reports vulnerable packages
```

---

### 3. 🧪 QA/QC Role
**Login:** `qa` / `qa123`

#### ✅ CAN DO:
- Generate structured XML test cases
- Create positive, negative, boundary test scenarios
- Design regression and integration tests
- API testing strategies
- Test coverage analysis

#### 📝 Example Interactions:
```
User: "Generate test cases for login feature"
Bot: Provides comprehensive XML test suite with multiple scenarios
```

---

### 4. 📊 Manager Role
**Login:** `manager` / `mgr123`

#### ✅ CAN DO:
- Module-wise impact summary
- Complexity and risk assessment
- Man-hours estimation
- Story points calculation
- Resource allocation planning
- Timeline and milestone planning
- Generate metrics and charts data

#### 📝 Example Interactions:
```
User: "Estimate effort for authentication feature"
Bot: Provides complexity, risk, hours, story points, and timeline
```

---

## 🔒 Role Enforcement Mechanism

### Two-Layer Protection:

#### Layer 1: System Prompt
Each role has a dedicated system prompt that defines behavior:
- `BUSINESS_PROMPT` - Strict business-only instructions
- `DEVELOPER_PROMPT` - Full technical capabilities
- `QA_PROMPT` - Testing focus
- `MANAGER_PROMPT` - Planning and metrics

#### Layer 2: API Validation
Business role has additional keyword blocking:
```typescript
// Blocks technical keywords for Business users
const technicalKeywords = /\b(code|generate|template|java|python|
  javascript|api|controller|security|vulnerability|sbom|test case)\b/i;
```

---

## 🎯 Training Your Chatbot

### For Business Role:

1. **Always redirect technical requests:**
   ```
   User asks for code → Suggest Developer role
   User asks for testing → Suggest QA role
   User asks for estimation → Suggest Manager role
   ```

2. **Focus on business outcomes:**
   - User stories follow "As a... I want... So that..." format
   - Acceptance criteria use "Given... When... Then..." format
   - Business value includes priority and impact

3. **Never show technical details:**
   - No file paths
   - No code snippets
   - No API endpoints
   - No database schemas

### For Developer Role:

1. **Always reference actual code:**
   - Provide specific file paths
   - Include line numbers
   - Show real code snippets from codebase

2. **Run automated scans:**
   - SBOM analysis for dependencies
   - Security vulnerability detection
   - Code quality checks

### For QA Role:

1. **Generate structured test cases:**
   - Use XML format
   - Include test data
   - Cover all scenarios (positive, negative, boundary)

### For Manager Role:

1. **Provide quantifiable metrics:**
   - Complexity: Low/Medium/High
   - Risk: Low/Medium/High
   - Hours: Range (e.g., 8-12 hours)
   - Story Points: Fibonacci scale (1, 2, 3, 5, 8, 13)

---

## 🚀 Usage Examples

### Business User Workflow:

```
1. Login as Business user
2. Upload user story document (optional)
3. Ask: "Create user story for multi-factor authentication"
4. Bot generates:
   - User story in standard format
   - Acceptance criteria
   - Business value assessment
   - Functional requirements (high-level)
5. If user asks for code → Bot blocks and suggests Developer role
```

### Developer User Workflow:

```
1. Login as Developer user
2. Attach project folder (e.g., ../backend)
3. Ask: "Analyze security vulnerabilities"
4. Bot:
   - Scans all files
   - Reports specific vulnerabilities with file paths
   - Provides SBOM analysis
   - Suggests fixes with code examples
```

---

## 🛠️ Configuration Files

### System Prompts:
`backend/src/prompts/systemPrompts.ts`
- Contains all role-specific prompts
- Modify to adjust role behavior

### Chat Route:
`backend/src/routes/chat.ts`
- Handles role-based routing
- Enforces keyword blocking for Business role

### Authentication:
`backend/src/routes/auth.ts`
- Defines user roles and credentials
- Add new users/roles here

---

## 📋 Testing Role Restrictions

### Test Business Role Blocking:

```bash
# Login as business user
# Try these commands (should be blocked):

"Generate Java REST API code"
→ Expected: Blocked with role suggestion

"Analyze security vulnerabilities"
→ Expected: Blocked with role suggestion

"Check SBOM dependencies"
→ Expected: Blocked with role suggestion
```

### Test Business Role Allowed:

```bash
"Create user story for payment processing"
→ Expected: User story with acceptance criteria

"Define requirements for authentication"
→ Expected: Business requirements without technical details
```

---

## 🔧 Customization

### Add New Role:

1. **Create prompt in `systemPrompts.ts`:**
   ```typescript
   export const ARCHITECT_PROMPT = `You are AREntity AI - System Architect...`;
   ```

2. **Add user in `auth.ts`:**
   ```typescript
   { username: 'architect', password: 'arch123', role: 'Architect', name: 'Architect User' }
   ```

3. **Add routing in `chat.ts`:**
   ```typescript
   else if (role === 'Architect') systemPrompt = ARCHITECT_PROMPT;
   ```

### Modify Business Restrictions:

Edit the `technicalKeywords` regex in `chat.ts`:
```typescript
const technicalKeywords = /\b(your|custom|keywords)\b/i;
```

---

## 📊 Role Comparison Matrix

| Capability | Business | Developer | QA | Manager |
|-----------|----------|-----------|-----|---------|
| User Stories | ✅ | ❌ | ❌ | ❌ |
| Code Generation | ❌ | ✅ | ❌ | ❌ |
| Security Analysis | ❌ | ✅ | ❌ | ❌ |
| Test Cases | ❌ | ❌ | ✅ | ❌ |
| Effort Estimation | ❌ | ❌ | ❌ | ✅ |
| SBOM Analysis | ❌ | ✅ | ❌ | ❌ |
| Requirements | ✅ | ❌ | ❌ | ❌ |

---

## 🎓 Best Practices

1. **Always login with correct role** for your task
2. **Business users** should focus on WHAT, not HOW
3. **Developers** should attach project folders for accurate analysis
4. **QA users** should reference user stories when generating tests
5. **Managers** should provide context for accurate estimation

---

## 🐛 Troubleshooting

### Business user getting code responses?
- Check if role is correctly set in request
- Verify `BUSINESS_PROMPT` is being used
- Check keyword blocking is active

### Developer not getting code analysis?
- Ensure project folder is attached
- Verify files are being loaded
- Check SBOM service is running

---

## 📞 Support

For issues or questions:
1. Check role is correctly selected
2. Verify login credentials
3. Review console logs for errors
4. Check `.env` configuration

---

**Last Updated:** February 2024
**Version:** 1.0
