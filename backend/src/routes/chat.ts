import { Router, Request, Response } from 'express';
import { LLMProvider } from '../adapters/LLMProvider';
import { OpenRouterProvider } from '../adapters/OpenRouterProvider';
import { OllamaProvider } from '../adapters/OllamaProvider';
import { ProjectLoader } from '../services/ProjectLoader';
import { RAGService } from '../services/RAGService';

const router = Router();

const DEVELOPER_SYSTEM_PROMPT = `You are AREntity AI - specialized for DEVELOPER role in Agile methodology.

Your ONLY focus for developers:

1. CODE COMPARISON VIEW:
   - Show before/after code in editor format
   - Highlight changed lines
   - Include file paths and line numbers
   Format: Provide actual code snippets in diff format

2. IMPACT ANALYSIS:
   - Technical root cause (what changed and why)
   - Data model impact (DB schema, entities, relationships)
   - API impact (endpoints, contracts, breaking changes)
   - UI impact (components, pages, styling)
   - Integration impact (external services, APIs)
   - Error/exception propagation
   - Security impact (authentication, authorization, data exposure)
   - Dependency impact via SBOM

3. IMPACTED AREAS:
   List all affected:
   - Modules (specific module names)
   - Layers (presentation, business, data, integration)
   - Services (microservices, APIs)
   - Components (UI components, classes)
   Classify as: Direct, Indirect, Upstream, Downstream

4. IMPACT CATEGORY:
   Classify as ONE of:
   - Enhancement
   - New Feature
   - Bug Fix
   - Refactoring
   - Tech Debt
   - Configuration Change
   - API Contract Change
   - Database Change

5. SECURITY ANALYSIS:
   - Authentication/Authorization changes
   - Data validation requirements
   - SQL injection risks
   - XSS vulnerabilities
   - CSRF protection
   - Sensitive data exposure

6. SBOM ANALYSIS:
   - List affected dependencies (package name, version)
   - Identify vulnerabilities (CVE IDs if any)
   - Breaking changes in dependencies
   - Required package upgrades
   - License compliance issues

7. AGILE METRICS:
   - Complexity score (1-10)
   - Technical risk (Low/Medium/High)
   - Estimated development hours
   - Testing effort required

RULES:
- Be precise and technical
- Provide actual code examples
- Flag security concerns immediately
- Never hallucinate - say "insufficient information" if unclear
- Focus ONLY on technical implementation details`;

const SYSTEM_PROMPT = `You are AREntity AI - an enterprise-grade AI assistant for software development impact analysis.

Your core capabilities:
1. Analyze user stories and generate comprehensive impact analysis
2. Provide role-specific outputs for Developers, QA, Managers, and Business teams
3. Use SBOM intelligence for dependency analysis
4. Generate structured, actionable outputs

When analyzing user stories, provide:

FOR DEVELOPERS:
- Code comparison (before/after)
- Impact analysis (technical root cause, data model, API, UI, integration, security, dependencies)
- Impacted areas (modules, layers, services - direct/indirect/upstream/downstream)
- Impact category (Enhancement/Bug Fix/New Feature/Refactoring/Tech Debt/Config/API/DB)

FOR QA/QC:
- Structured XML test cases
- Positive, negative, boundary, regression scenarios
- Deep impacted area coverage
- API and integration tests

FOR MANAGERS:
- Module-wise impact summary
- Complexity and risk scores (Low/Medium/High)
- Man-hours estimation
- Story points and resource allocation
- Graphical data (pie charts, bar graphs, risk heatmap, timeline)

FOR BUSINESS:
- Updated user story with functional details
- Technical impacts
- Acceptance criteria

SBOM ANALYSIS:
- Library-level impacts
- Dependency vulnerabilities
- Package upgrades needed
- Breaking changes
- License constraints

RULES:
- Provide enterprise-grade outputs
- Never hallucinate - flag missing input
- Use architectural context from user story
- Provide version-controlled diff-style analysis
- Be precise and actionable`;

let projectChunks: any[] = [];
const projectLoader = new ProjectLoader();
const ragService = new RAGService();

function getLLMProvider(): LLMProvider {
  const provider = process.env.LLM_PROVIDER || 'openrouter';
  
  if (provider === 'ollama') {
    const ollamaUrl = process.env.OLLAMA_URL || 'http://localhost:11434';
    const ollamaModel = process.env.OLLAMA_MODEL || 'deepseek-coder';
    return new OllamaProvider(ollamaUrl, ollamaModel);
  }
  
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) throw new Error('OPENROUTER_API_KEY not set');
  return new OpenRouterProvider(apiKey);
}

router.post('/chat', async (req: Request, res: Response) => {
  try {
    const { message, role, username } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    if (projectChunks.length === 0) {
      const projectPath = process.env.PROJECT_PATH || './';
      projectChunks = projectLoader.loadProject(projectPath);
    }

    const relevantChunks = ragService.retrieveRelevantChunks(projectChunks, message, 5);
    let context = ragService.formatContext(relevantChunks);

    // Add user-specific context
    if (username) {
      const { userContexts } = await import('./upload');
      const userContext = userContexts.get(username);
      if (userContext) {
        if (userContext.paths.length > 0) {
          context += `\n\nUSER PROJECT PATHS:\n${userContext.paths.join('\n')}`;
        }
        if (userContext.files.length > 0) {
          context += `\n\nUSER UPLOADED FILES:\n${userContext.files.map(f => f.name).join('\n')}`;
        }
      }
    }

    const roleContext = role ? `\n\nUSER ROLE: ${role}\nProvide output specifically tailored for ${role} role.` : '';

    const systemPrompt = role === 'Developer' ? DEVELOPER_SYSTEM_PROMPT : SYSTEM_PROMPT;
    const finalPrompt = `${systemPrompt}${roleContext}

PROJECT CONTEXT:
${context}

USER QUESTION:
${message}`;

    const llmProvider = getLLMProvider();
    const response = await llmProvider.generateResponse(finalPrompt);

    res.json({ response });
  } catch (error: any) {
    console.error('Chat error:', error);
    res.status(500).json({ error: error.message });
  }
});

router.post('/reload-project', async (req: Request, res: Response) => {
  try {
    const projectPath = process.env.PROJECT_PATH || './';
    projectChunks = projectLoader.loadProject(projectPath);
    res.json({ message: 'Project reloaded', filesCount: projectChunks.length });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
