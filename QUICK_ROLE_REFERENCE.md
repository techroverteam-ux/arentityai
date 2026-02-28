# AREntity AI - Quick Role Reference

## 🎭 Login Credentials

| Role | Username | Password | Purpose |
|------|----------|----------|---------|
| 👔 Business | `business` | `biz123` | User stories & requirements |
| 💻 Developer | `dev` | `dev123` | Code & security analysis |
| 🧪 QA/QC | `qa` | `qa123` | Test case generation |
| 📊 Manager | `manager` | `mgr123` | Estimation & planning |

---

## 👔 Business Role - RESTRICTIONS

### ❌ BLOCKED KEYWORDS:
```
code, generate, template, java, python, javascript, typescript,
api, controller, class, function, method, security, vulnerability,
sbom, dependency, test case, scan, analyze code, review code,
implementation
```

### ✅ ALLOWED TASKS:
- Create user stories
- Define acceptance criteria
- Refine requirements
- Assess business value

### 🚫 When Business User Asks for Code:
```
Bot Response:
"🚫 I'm a Business Analyst and cannot help with technical requests.

For technical work, please switch to:
• Developer role - for code generation, security analysis
• QA role - for test cases
• Manager role - for effort estimation

I can help you with:
1. ✅ Create user stories
2. ✅ Define acceptance criteria
3. ✅ Refine business requirements"
```

---

## 💻 Developer Role - CAPABILITIES

### ✅ FULL ACCESS TO:
- Code generation (all languages)
- Security vulnerability scanning
- SBOM dependency analysis
- Code impact analysis
- File path & line number references
- Technical recommendations

### 📝 Example Commands:
```
"Generate REST API in Java"
"Analyze security vulnerabilities"
"Check dependencies for CVEs"
"Show impacted files for authentication feature"
```

---

## 🧪 QA Role - CAPABILITIES

### ✅ GENERATES:
- XML test cases
- Positive/negative scenarios
- Boundary tests
- Regression tests
- API tests

---

## 📊 Manager Role - CAPABILITIES

### ✅ PROVIDES:
- Complexity: Low/Medium/High
- Risk: Low/Medium/High
- Man-hours: X-Y hours
- Story Points: 1-13
- Timeline & milestones

---

## 🔄 Role Switching

To switch roles:
1. Logout from current session
2. Login with different credentials
3. Start new chat with appropriate role

---

## 🎯 Quick Decision Tree

```
Need to create user story?
  → Login as Business

Need code generation?
  → Login as Developer

Need test cases?
  → Login as QA

Need effort estimation?
  → Login as Manager
```

---

## 🛡️ Enforcement Layers

1. **System Prompt** - Role-specific instructions
2. **API Validation** - Keyword blocking for Business role
3. **Response Filtering** - Prevents technical content for Business users

---

## 📞 Quick Test

### Test Business Blocking:
```bash
Login: business / biz123
Ask: "Generate Java code"
Expected: 🚫 Blocked with role suggestion
```

### Test Developer Access:
```bash
Login: dev / dev123
Ask: "Generate Java code"
Expected: ✅ Code generated
```

---

**Print this card for quick reference!**
