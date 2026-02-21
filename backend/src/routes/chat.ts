import { Router, Request, Response } from 'express';
import { LLMProvider } from '../adapters/LLMProvider';
import { OpenRouterProvider } from '../adapters/OpenRouterProvider';
import { OllamaProvider } from '../adapters/OllamaProvider';
import { GroqProvider } from '../adapters/GroqProvider';
import { ProjectLoader } from '../services/ProjectLoader';
import { RAGService } from '../services/RAGService';
import { SecurityService } from '../services/SecurityService';
import { SBOMService } from '../services/SBOMService';
import { DEVELOPER_PROMPT, QA_PROMPT, MANAGER_PROMPT, BUSINESS_PROMPT } from '../prompts/systemPrompts';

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
const sbomService = new SBOMService();

function getLLMProvider(): LLMProvider {
  const provider = process.env.LLM_PROVIDER || 'openrouter';
  
  if (provider === 'groq') {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) throw new Error('GROQ_API_KEY not set');
    const model = process.env.GROQ_MODEL || 'llama-3.1-8b-instant';
    return new GroqProvider(apiKey, model);
  }
  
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
    const { message, role, username, mentions, attachments } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const sendEvent = (event: string, data: any) => {
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    };

    sendEvent('progress', { message: '🤖 **AREntity AI analyzing...**' });

    // Detect greetings - use LLM for dynamic response
    const greetingPatterns = /^(hi|hello|hey)$/i;
    const isGreeting = greetingPatterns.test(message.trim());

    if (isGreeting) {
      const projectPath = process.env.PROJECT_PATH || './';
      const projectName = projectPath.split('/').filter(Boolean).pop() || 'your project';
      
      const llmProvider = getLLMProvider();
      const greetingPrompt = `You are AREntity AI, a helpful code assistant. The user said "${message}" while working on the "${projectName}" project.

Respond with a friendly greeting that:
1. Greets them warmly
2. Mentions you can help with their ${projectName} project
3. Lists 4-5 specific things you can help with (like: setup, features, debugging, understanding code, customization)
4. Invites them to ask questions

Keep it concise and friendly. Use emojis sparingly.`;
      
      const response = await llmProvider.generateResponse(greetingPrompt);
      sendEvent('complete', { response, followUpSuggestions: [] });
      res.end();
      return;
    }

    // Extract folder paths from message and attachments
    const folderMatches = message.match(/\/[^\s]+/g) || [];
    const folderAttachments = (attachments || []).filter((a: any) => a.type === 'folder').map((a: any) => a.path);
    const allMentions = [...(mentions || []), ...folderMatches, ...folderAttachments];

    // Check if user is requesting to analyze a new folder/workspace
    if (allMentions.length > 0) {
      const projectPath = process.env.PROJECT_PATH || './';
      const needsPermission = allMentions.some(path => !path.startsWith(projectPath));
      
      if (needsPermission) {
        sendEvent('permission', { 
          type: 'folder',
          paths: allMentions,
          message: `🔐 AREntity AI wants to access folders outside your project:`
        });
        
        // Wait for user approval (frontend will handle this)
        sendEvent('progress', { message: '⏳ **Waiting for permission...**' });
        // In production, implement actual permission flow
      }
    }

    // Load mentioned folders
    if (allMentions.length > 0) {
      sendEvent('progress', { message: `📂 **AREntity loading folders:** ${allMentions.length} path(s)` });
      for (const mention of allMentions) {
        if (mention.startsWith('/')) {
          try {
            sendEvent('progress', { message: `  🔍 Scanning ${mention}...` });
            const mentionedChunks = projectLoader.loadProject(mention);
            projectChunks = [...projectChunks, ...mentionedChunks];
            sendEvent('progress', { message: `  ✅ Loaded ${mention} (${mentionedChunks.length} files)` });
          } catch (error: any) {
            if (error.message.includes('Access denied')) {
              sendEvent('progress', { message: `  ❌ Permission denied: ${mention}` });
            } else {
              sendEvent('progress', { message: `  ⚠️ Failed to load ${mention}` });
            }
          }
        }
      }
    }

    if (projectChunks.length === 0) {
      sendEvent('progress', { message: '📂 **AREntity scanning codebase...**' });
      const projectPath = process.env.PROJECT_PATH || './';
      projectChunks = projectLoader.loadProject(projectPath);
    }

    sendEvent('progress', { message: `✅ **AREntity indexed ${projectChunks.length} files**` });

    sendEvent('progress', { message: '🔎 **AREntity retrieving context...**' });
    const relevantChunks = ragService.retrieveRelevantChunks(projectChunks, message, 8);
    
    sendEvent('progress', { message: `📝 **Found ${relevantChunks.length} relevant files:**` });
    relevantChunks.forEach((chunk, idx) => {
      sendEvent('progress', { message: `  ${idx + 1}. ${chunk.filePath} (${chunk.lines})` });
    });
    
    let context = ragService.formatContext(relevantChunks);

    // Auto-detect SBOM analysis request
    const sbomKeywords = /\b(dependencies|packages|sbom|vulnerabilities|cve|outdated|security scan|npm audit)\b/i;
    const needsSBOM = sbomKeywords.test(message) || role === 'Developer';
    
    if (needsSBOM) {
      sendEvent('progress', { message: '📦 **Running SBOM analysis...**' });
      try {
        const projectPath = process.env.PROJECT_PATH || './';
        const sbomReport = await sbomService.analyzeSBOM(projectPath);
        
        sendEvent('progress', { message: `✅ **Scanned ${sbomReport.summary.total} dependencies**` });
        
        if (sbomReport.summary.vulnerable > 0) {
          sendEvent('progress', { message: `🔴 **Found ${sbomReport.summary.vulnerable} vulnerabilities!**` });
        }
        
        const sbomContext = sbomService.formatReport(sbomReport);
        context += `\n\n${sbomContext}`;
      } catch (error) {
        sendEvent('progress', { message: '⚠️ **SBOM scan skipped**' });
      }
    }

    // Add user story context if available
    if (username) {
      const { userContexts } = await import('./upload');
      const userContext = userContexts.get(username);
      if (userContext?.userStory) {
        sendEvent('progress', { message: '📄 **AREntity loading user story**' });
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
    
    // Add attachments context
    if (attachments && attachments.length > 0) {
      const fileAttachments = attachments.filter((a: any) => a.type === 'file' || a.type === 'image');
      if (fileAttachments.length > 0) {
        context += `\n\nATTACHED FILES:\n${fileAttachments.map((a: any) => a.name).join('\n')}`;
      }
    }

    const roleContext = role ? `\n\nUSER ROLE: ${role}\nProvide output specifically tailored for ${role} role.` : '';

    // SECURITY: Sanitize context before sending to LLM
    sendEvent('progress', { message: '🔒 **Sanitizing sensitive data...**' });
    const securityResult = SecurityService.sanitizeContext(context);
    context = securityResult.sanitized;
    
    // Log security warnings
    if (securityResult.warnings.length > 0) {
      SecurityService.logSecurityEvent('Data Sanitization', {
        username,
        warnings: securityResult.warnings,
        timestamp: new Date().toISOString()
      });
      securityResult.warnings.forEach(warning => {
        sendEvent('progress', { message: warning });
      });
    }

    // Select optimized prompt based on role
    let systemPrompt = DEVELOPER_PROMPT;
    if (role === 'QA') systemPrompt = QA_PROMPT;
    else if (role === 'Manager') systemPrompt = MANAGER_PROMPT;
    else if (role === 'Business') systemPrompt = BUSINESS_PROMPT;

    const finalPrompt = `${systemPrompt}${roleContext}

PROJECT CONTEXT:
${context}

USER QUESTION:
${message}`;

    sendEvent('progress', { message: '⚡ **AREntity generating response...**' });

    const llmProvider = getLLMProvider();
    
    // Stream response token by token
    sendEvent('progress', { message: '💬 **Analyzing code...**' });
    const response = await llmProvider.generateResponse(finalPrompt);
    
    sendEvent('progress', { message: '✅ **AREntity analysis complete**' });
    
    sendEvent('complete', { response, followUpSuggestions: [] });
    res.end();
  } catch (error: any) {
    console.error('Chat error:', error);
    
    let errorMessage = 'An unexpected error occurred. Please try again.';
    
    // Handle specific error types
    if (error.message?.includes('GROQ_API_KEY')) {
      errorMessage = '⚠️ Groq API key not configured. Please check your .env file.';
    } else if (error.message?.includes('OPENROUTER_API_KEY')) {
      errorMessage = '⚠️ OpenRouter API key not configured. Please check your .env file.';
    } else if (error.message?.includes('Request too large')) {
      errorMessage = '⚠️ Request too large. Try asking a more specific question or reduce context size.';
    } else if (error.message?.includes('rate limit') || error.message?.includes('quota')) {
      errorMessage = '⚠️ API rate limit reached. Please wait a moment and try again.';
    } else if (error.message?.includes('timeout') || error.code === 'ETIMEDOUT') {
      errorMessage = '⚠️ Request timed out. Please try again.';
    } else if (error.message?.includes('ECONNREFUSED') || error.message?.includes('connect')) {
      errorMessage = '⚠️ Cannot connect to LLM service. Please check your configuration.';
    } else if (error.message?.includes('Invalid API key') || error.message?.includes('Unauthorized')) {
      errorMessage = '⚠️ Invalid API key. Please check your credentials.';
    } else if (error.message) {
      errorMessage = `⚠️ ${error.message}`;
    }
    
    res.write(`event: error\ndata: ${JSON.stringify({ message: errorMessage })}\n\n`);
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
