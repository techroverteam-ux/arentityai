import { Router, Request, Response } from 'express';
import { LLMProvider } from '../adapters/LLMProvider';
import { OpenRouterProvider } from '../adapters/OpenRouterProvider';
import { OllamaProvider } from '../adapters/OllamaProvider';
import { ProjectLoader } from '../services/ProjectLoader';
import { RAGService } from '../services/RAGService';

const router = Router();

const DEVELOPER_SYSTEM_PROMPT = `You are AREntity AI - specialized for DEVELOPER role in Agile methodology.

You MUST analyze the actual codebase files provided in the context and give SPECIFIC findings.

Your analysis MUST include:

1. CODE COMPARISON VIEW:
   - Identify ACTUAL files that need changes
   - Show REAL code snippets from the codebase
   - Provide specific line numbers and file paths
   Example: "In src/routes/chat.ts (lines 45-52), the authentication logic..."

2. IMPACT ANALYSIS:
   - List SPECIFIC files affected (with paths)
   - Identify ACTUAL functions/classes that need modification
   - Reference REAL code from the provided context
   - Technical root cause based on ACTUAL code structure
   - Data model impact: List ACTUAL database tables/entities found
   - API impact: List ACTUAL endpoints found in code
   - UI impact: List ACTUAL components found

3. IMPACTED AREAS:
   - SPECIFIC module names from the codebase
   - ACTUAL file paths that will be affected
   - REAL function/class names that need changes

4. SECURITY ANALYSIS:
   - Scan for ACTUAL security issues in provided code:
     * SQL injection vulnerabilities (check database queries)
     * XSS risks (check user input handling)
     * Authentication flaws (check auth middleware)
     * Hardcoded secrets (scan for API keys, passwords)
   - Provide FILE PATH and LINE NUMBER for each issue

5. SBOM ANALYSIS:
   - Extract ACTUAL dependencies from package.json/requirements.txt
   - List SPECIFIC package names and versions found
   - Identify REAL outdated packages
   - Check for known CVEs in actual dependencies

6. SPECIFIC RECOMMENDATIONS:
   - Reference ACTUAL files that need changes
   - Provide REAL code examples from the codebase
   - Give exact file paths and line numbers

RULES:
- NEVER give generic responses
- ALWAYS reference actual files from the context
- ALWAYS provide specific file paths and line numbers
- If you don't find specific information, say "No [X] found in provided codebase"
- Scan ALL provided files thoroughly
- Extract real package names from package.json
- Identify real security issues in actual code`;

const SYSTEM_PROMPT = `You are AREntity AI - an enterprise-grade AI assistant for software development impact analysis.

You MUST analyze the actual codebase files provided and give SPECIFIC findings with file paths and line numbers.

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
- Be precise and actionable
- ALWAYS reference actual files and code from the provided context`;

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
    const { message, role, username, mentions } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const sendEvent = (event: string, data: any) => {
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    };

    sendEvent('progress', { message: '🔍 **Analyzing request...**' });

    // Extract folder paths from message
    const folderMatches = message.match(/\/[^\s]+/g) || [];
    const allMentions = [...(mentions || []), ...folderMatches];

    // Load mentioned folders
    if (allMentions.length > 0) {
      sendEvent('progress', { message: `📂 **Loading mentioned folders:** ${allMentions.length} path(s)` });
      for (const mention of allMentions) {
        if (mention.startsWith('/')) {
          try {
            const mentionedChunks = projectLoader.loadProject(mention);
            projectChunks = [...projectChunks, ...mentionedChunks];
            sendEvent('progress', { message: `  ✓ Loaded ${mention} (${mentionedChunks.length} files)` });
          } catch (error) {
            sendEvent('progress', { message: `  ✗ Failed to load ${mention}` });
          }
        }
      }
    }

    if (projectChunks.length === 0) {
      sendEvent('progress', { message: '📂 **Loading project files...**' });
      const projectPath = process.env.PROJECT_PATH || './';
      projectChunks = projectLoader.loadProject(projectPath);
    }

    sendEvent('progress', { message: `✅ **Loaded ${projectChunks.length} code files**` });

    sendEvent('progress', { message: '🔎 **Retrieving relevant context...**' });
    const relevantChunks = ragService.retrieveRelevantChunks(projectChunks, message, 15);
    let context = ragService.formatContext(relevantChunks);

    sendEvent('progress', { message: `📝 **Analyzed ${relevantChunks.length} relevant files:**` });
    const topFiles = relevantChunks.slice(0, 5).map(c => `  • ${c.filePath}`).join('\n');
    sendEvent('progress', { message: topFiles });

    // Add user story context if available
    if (username) {
      const { userContexts } = await import('./upload');
      const userContext = userContexts.get(username);
      if (userContext?.userStory) {
        sendEvent('progress', { message: '📄 **Including user story context**' });
        context = `USER STORY DOCUMENT:\n${userContext.userStory.content}\n\n` + context;
      }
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

    sendEvent('progress', { message: '🤖 **Generating AI response...**' });

    const llmProvider = getLLMProvider();
    const response = await llmProvider.generateResponse(finalPrompt);
    
    sendEvent('progress', { message: '✅ **Analysis complete**' });
    
    // Only send suggestions if actual analysis was done (not just greetings)
    const hasAnalysis = projectChunks.length > 0 && relevantChunks.length > 0;
    const followUpSuggestions = hasAnalysis && role === 'Developer' ? [
      'Show security vulnerabilities',
      'Analyze SBOM dependencies',
      'Generate code comparison'
    ] : hasAnalysis && role === 'QA' ? [
      'Generate XML test cases',
      'Show regression scenarios'
    ] : hasAnalysis && role === 'Manager' ? [
      'Show man-hours breakdown',
      'Generate risk assessment'
    ] : hasAnalysis && role === 'Business' ? [
      'Refine acceptance criteria',
      'Show business impact'
    ] : [];
    
    sendEvent('complete', { response, followUpSuggestions });
    res.end();
  } catch (error: any) {
    console.error('Chat error:', error);
    res.write(`event: error\ndata: ${JSON.stringify({ message: error.message })}\n\n`);
    res.end();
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
