export const DEMO_DATA = {
  Developer: {
    userMessage: '@../backend CHECK THIS PROJECT AND FIND THE ANALYSIS ABOUT SBOMBING',
    progressSteps: [
      { delay: 500, message: 'AREntity AI analyzing...' },
      { delay: 800, message: 'AREntity loading folders: 1 path(s)' },
      { delay: 600, message: 'Scanning ../backend...' },
      { delay: 1200, message: 'Loaded ../backend (45 files)' },
      { delay: 500, message: 'AREntity indexed 45 files' },
      { delay: 700, message: 'AREntity retrieving context...' },
      { delay: 900, message: 'Found 8 relevant files:' },
      { delay: 400, message: '1. package.json (lines 1-50)' },
      { delay: 400, message: '2. src/routes/chat.ts (lines 1-400)' },
      { delay: 400, message: '3. src/services/SBOMService.ts (lines 1-200)' },
      { delay: 400, message: '4. src/adapters/OllamaProvider.ts (lines 1-100)' },
      { delay: 800, message: 'Running SBOM analysis...' },
      { delay: 1500, message: 'Scanned 25 dependencies' },
      { delay: 600, message: 'Found 3 vulnerabilities!' },
      { delay: 500, message: 'Sanitizing sensitive data...' },
      { delay: 700, message: 'AREntity generating response...' },
      { delay: 500, message: 'Analyzing code...' }
    ],
    response: `# DEVELOPER ANALYSIS REPORT

## A. CODE COMPARISON VIEW

### File: src/routes/chat.ts (Lines 45-52)

**Current Code:**
\`\`\`typescript
const apiKey = process.env.OPENROUTER_API_KEY;
if (!apiKey) throw new Error('OPENROUTER_API_KEY not set');
\`\`\`

**Issue:** Hardcoded error message exposes internal configuration
**Recommendation:** Use generic error handling

---

## B. IMPACT ANALYSIS

### 1. Technical Root Cause
- Missing input validation in chat endpoint
- Unhandled promise rejections in LLM provider
- Potential path traversal in ProjectLoader

### 2. Data Model Impact
**Affected Entities:**
- \`userContexts\` (Map structure) - No persistence layer
- Session storage - localStorage only (no backup)

### 3. API Impact
**Affected Endpoints:**
- \`POST /api/chat\` - Main chat endpoint
- \`POST /api/upload\` - File upload endpoint
- \`POST /api/reload-project\` - Project reload

### 4. UI Impact
**Affected Components:**
- \`ChatInterface.tsx\` - Message handling
- \`StreamingMessage.tsx\` - Real-time display
- \`ChatDashboard.tsx\` - Analytics display

### 5. Security Impact
**Critical Issues Found:**
- API keys in environment variables (not encrypted)
- No rate limiting on chat endpoint
- Path traversal vulnerability in ProjectLoader
- XSS risk in markdown rendering

### 6. SBOM Analysis
**Vulnerabilities Detected:**

| Package | Version | CVE | Severity | Fix |
|---------|---------|-----|----------|-----|
| express | 4.18.2 | CVE-2024-29041 | Medium | 4.19.0+ |
| axios | 1.6.0 | CVE-2023-45857 | High | 1.6.2+ |
| ws | 8.13.0 | CVE-2024-37890 | Low | 8.17.1+ |

---

## C. IMPACTED AREAS

### Direct Impact:
- \`src/routes/chat.ts\` - Chat processing logic
- \`src/services/SBOMService.ts\` - Dependency scanning
- \`src/services/SecurityService.ts\` - Data sanitization

### Indirect Impact:
- \`src/adapters/*\` - All LLM providers
- \`frontend/src/components/ChatInterface.tsx\` - UI updates needed

### Upstream Dependencies:
- Ollama service (port 11434)
- File system access permissions

### Downstream Effects:
- User session management
- Analytics dashboard data
- Export functionality

---

## D. IMPACT CATEGORY
- **Security Enhancement** (Primary)
- **Bug Fix** (Path traversal)
- **Tech Debt** (Error handling)
- **Dependency Update** (SBOM findings)

---

## METRICS

**Complexity:** Medium
**Risk Level:** High
**Estimated Effort:** 16-24 hours
**Priority:** P1 (Critical)

---

**Analysis Complete** - Ready for sprint planning`
  },
  
  QA: {
    userMessage: 'Generate comprehensive test cases for user authentication feature',
    progressSteps: [
      { delay: 500, message: 'AREntity AI analyzing...' },
      { delay: 800, message: 'Analyzing authentication flow...' },
      { delay: 1000, message: 'Generating test scenarios...' },
      { delay: 1200, message: 'Created 15 test cases' },
      { delay: 700, message: 'AREntity generating response...' }
    ],
    response: `# QA TEST CASE REPORT

## Test Suite: User Authentication

### Summary
- **Total Test Cases:** 15
- **Positive Cases:** 5
- **Negative Cases:** 6
- **Boundary Cases:** 4

---

## POSITIVE TEST CASES

### TC-001: Valid Login
\`\`\`xml
<TestCase>
  <ID>TC-001</ID>
  <Description>User login with valid credentials</Description>
  <PreConditions>User account exists in database</PreConditions>
  <Steps>
    1. Navigate to login page
    2. Enter valid username
    3. Enter valid password
    4. Click Login button
  </Steps>
  <ExpectedResult>User redirected to dashboard</ExpectedResult>
  <Priority>High</Priority>
</TestCase>
\`\`\`

### TC-002: Remember Me Functionality
\`\`\`xml
<TestCase>
  <ID>TC-002</ID>
  <Description>Login with Remember Me checked</Description>
  <Steps>
    1. Check "Remember Me" checkbox
    2. Login with valid credentials
    3. Close browser
    4. Reopen application
  </Steps>
  <ExpectedResult>User remains logged in</ExpectedResult>
</TestCase>
\`\`\`

---

## NEGATIVE TEST CASES

### TC-006: Invalid Password
\`\`\`xml
<TestCase>
  <ID>TC-006</ID>
  <Description>Login with incorrect password</Description>
  <Steps>
    1. Enter valid username
    2. Enter incorrect password
    3. Click Login
  </Steps>
  <ExpectedResult>Error: "Invalid credentials"</ExpectedResult>
  <Priority>High</Priority>
</TestCase>
\`\`\`

### TC-007: SQL Injection Attempt
\`\`\`xml
<TestCase>
  <ID>TC-007</ID>
  <Description>Security test for SQL injection</Description>
  <Steps>
    1. Enter: admin' OR '1'='1
    2. Enter any password
    3. Click Login
  </Steps>
  <ExpectedResult>Login fails, no SQL error exposed</ExpectedResult>
  <Priority>Critical</Priority>
</TestCase>
\`\`\`

---

## BOUNDARY TEST CASES

### TC-011: Maximum Password Length
\`\`\`xml
<TestCase>
  <ID>TC-011</ID>
  <Description>Test password length limit</Description>
  <Steps>
    1. Enter 256 character password
    2. Attempt login
  </Steps>
  <ExpectedResult>System handles gracefully</ExpectedResult>
</TestCase>
\`\`\`

---

## COVERAGE ANALYSIS

**API Coverage:** 95%
**UI Coverage:** 90%
**Security Coverage:** 100%
**Integration Coverage:** 85%

**Test Suite Ready for Execution**`
  },

  Manager: {
    userMessage: 'Estimate effort and resources for payment integration feature',
    progressSteps: [
      { delay: 500, message: 'AREntity AI analyzing...' },
      { delay: 900, message: 'Analyzing feature complexity...' },
      { delay: 1100, message: 'Calculating resource requirements...' },
      { delay: 1000, message: 'Generating timeline...' },
      { delay: 800, message: 'AREntity generating response...' }
    ],
    response: `# MANAGER ESTIMATION REPORT

## Feature: Payment Integration

---

## EFFORT ESTIMATION

### Development Breakdown

| Module | Complexity | Man-Hours | Story Points |
|--------|-----------|-----------|--------------|
| Payment Gateway API | High | 40h | 13 |
| Database Schema | Medium | 16h | 5 |
| UI Components | Medium | 24h | 8 |
| Security Layer | High | 32h | 10 |
| Testing | Medium | 24h | 8 |
| Documentation | Low | 8h | 3 |
| **TOTAL** | - | **144h** | **47** |

---

## RESOURCE ALLOCATION

### Team Composition
- **Backend Developer:** 2 developers × 5 days = 80h
- **Frontend Developer:** 1 developer × 3 days = 24h
- **QA Engineer:** 1 engineer × 3 days = 24h
- **DevOps:** 1 engineer × 2 days = 16h

**Total Team Size:** 5 members
**Sprint Duration:** 2 weeks (10 working days)

---

## RISK ASSESSMENT

### High Risk Areas
**Payment Gateway Integration** - Risk: High
- Third-party API dependency
- PCI compliance requirements
- Mitigation: Early POC, vendor support

**Security Implementation** - Risk: Medium
- Encryption requirements
- Token management
- Mitigation: Security audit, penetration testing

**UI Development** - Risk: Low
- Standard React components
- Mitigation: Reuse existing patterns

---

## TIMELINE

### Sprint 1 (Week 1-2)
- Days 1-3: API integration & database setup
- Days 4-6: Backend logic & security
- Days 7-10: Frontend development

### Sprint 2 (Week 3-4)
- Days 1-5: Testing & bug fixes
- Days 6-8: Documentation & deployment
- Days 9-10: UAT & production release

**Total Duration:** 4 weeks
**Buffer Time:** 20% (4 days)

---

## COST ESTIMATION

**Development Cost:** $28,800
- Backend: $80/h × 80h = $6,400
- Frontend: $75/h × 24h = $1,800
- QA: $60/h × 24h = $1,440
- DevOps: $85/h × 16h = $1,360

**Total Project Cost:** ~$30,000

---

## SUCCESS METRICS

- Payment success rate > 99%
- Transaction time < 3 seconds
- Zero security vulnerabilities
- 100% test coverage

**Estimation Complete - Ready for Sprint Planning**`
  },

  Business: {
    userMessage: 'Refine user story for customer dashboard feature',
    progressSteps: [
      { delay: 500, message: 'AREntity AI analyzing...' },
      { delay: 900, message: 'Analyzing user story...' },
      { delay: 1000, message: 'Refining acceptance criteria...' },
      { delay: 800, message: 'AREntity generating response...' }
    ],
    response: `# BUSINESS USER STORY REFINEMENT

## Feature: Customer Dashboard

---

## USER STORY

**As a** customer
**I want** a personalized dashboard
**So that** I can quickly view my account status, recent activities, and important notifications

---

## ACCEPTANCE CRITERIA

### Must Have (P0)
**AC1:** Dashboard displays user profile summary
- Name, email, account type
- Profile picture with upload capability
- Last login timestamp

**AC2:** Recent activity feed shows last 10 transactions
- Transaction date, amount, status
- Clickable for detailed view
- Real-time updates

**AC3:** Quick action buttons for common tasks
- Make payment
- View statements
- Contact support

### Should Have (P1)
**AC4:** Notification center displays alerts
- Unread count badge
- Categorized by type (info, warning, error)
- Mark as read functionality

**AC5:** Account balance widget
- Current balance
- Available credit
- Pending transactions

### Nice to Have (P2)
**AC6:** Customizable dashboard layout
- Drag-and-drop widgets
- Save preferences
- Reset to default option

---

## BUSINESS VALUE

### Primary Benefits
- **User Engagement:** +40% expected increase
- **Support Tickets:** -25% reduction
- **Customer Satisfaction:** +30% improvement

### ROI Projection
- Development Cost: $25,000
- Annual Savings: $50,000 (reduced support)
- Payback Period: 6 months

---

## FUNCTIONAL REQUIREMENTS

### FR1: Data Display
- Load dashboard data within 2 seconds
- Auto-refresh every 30 seconds
- Offline mode with cached data

### FR2: Responsive Design
- Mobile-first approach
- Tablet and desktop optimized
- Touch-friendly interactions

### FR3: Accessibility
- WCAG 2.1 Level AA compliant
- Screen reader compatible
- Keyboard navigation support

---

## OUT OF SCOPE

- Advanced analytics and reporting
- Third-party integrations
- Multi-language support (Phase 2)

---

## SUCCESS METRICS

| Metric | Target | Measurement |
|--------|--------|-------------|
| Page Load Time | < 2s | Performance monitoring |
| User Adoption | > 80% | Analytics tracking |
| Error Rate | < 0.1% | Error logging |
| User Satisfaction | > 4.5/5 | Survey feedback |

---

## DEPENDENCIES

- User authentication system (completed)
- Transaction API (in progress)
- Notification service (planned)

**User Story Ready for Development**`
  }
};
