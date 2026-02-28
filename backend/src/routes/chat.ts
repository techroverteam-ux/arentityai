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
    const { message, role, username, mentions, attachments, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const sendEvent = (event: string, data: any) => {
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    };

    // Detect greetings - respond asking what they want to do
    const greetingPatterns = /^(hi|hello|hey|good morning|good evening|good afternoon)$/i;
    const isGreeting = greetingPatterns.test(message.trim());

    if (isGreeting) {
      const response = `Hello! 👋 What would you like me to help you with today?`;
      sendEvent('complete', { response, followUpSuggestions: [] });
      res.end();
      return;
    }

    sendEvent('progress', { message: 'AREntity AI analyzing...' });

    // Check if this is a casual conversation (no analysis needed)
    const casualPatterns = /^(how are you|what's up|thanks|thank you|ok|okay|cool|nice|great|awesome)$/i;
    const isCasual = casualPatterns.test(message.trim());
    
    if (isCasual) {
      const llmProvider = getLLMProvider();
      const casualPrompt = `You are AREntity AI. The user said: "${message}". Respond briefly and friendly (1-2 sentences). Don't analyze code or mention features unless asked.`;
      const response = await llmProvider.generateResponse(casualPrompt);
      sendEvent('complete', { response, followUpSuggestions: [] });
      res.end();
      return;
    }

    // Extract folder paths from message and attachments
    const folderMatches = message.match(/\/[^\s]+/g) || [];
    const folderAttachments = (attachments || []).filter((a: any) => a.type === 'folder').map((a: any) => a.path);
    
    // Check if message contains a valid folder path at the start
    const messageStartsWithPath = /^[\/~\.]/.test(message.trim());
    if (messageStartsWithPath) {
      const pathMatch = message.trim().split(/\s+/)[0];
      if (pathMatch && !folderMatches.includes(pathMatch)) {
        folderMatches.push(pathMatch);
      }
    }
    
    // Extract folder from mentions (when user types @../backend, mentions contains file paths from that folder)
    const mentionFolders: string[] = [];
    if (mentions && mentions.length > 0) {
      // Get unique folder paths from file mentions
      const uniqueFolders = new Set<string>();
      mentions.forEach((mention: string) => {
        // Extract folder path from file path (e.g., ../backend/src/file.ts -> ../backend)
        const folderMatch = mention.match(/^(\.\.\/[^\/]+)/);
        if (folderMatch) {
          uniqueFolders.add(folderMatch[1]);
        }
      });
      mentionFolders.push(...Array.from(uniqueFolders));
    }
    
    const allMentions = [...mentionFolders, ...folderMatches, ...folderAttachments];

    // IMPORTANT: Clear previous project chunks when new folders are attached
    // This ensures we analyze ONLY the attached project, not mixed with previous ones
    let currentProjectChunks: any[] = [];
    
    if (allMentions.length > 0) {
      sendEvent('progress', { message: `AREntity loading project: ${allMentions.join(', ')}` });
      console.log('[DEBUG] Folder attachments received:', allMentions);
      
      for (const mention of allMentions) {
        try {
          const path = require('path');
          const fs = require('fs');
          // Resolve relative to backend directory
          const backendDir = path.resolve(__dirname, '../../');
          let resolvedPath = path.resolve(backendDir, mention);
          
          console.log('[DEBUG] Trying path:', resolvedPath);
          
          // Check if path exists, if not try without resolving
          if (!fs.existsSync(resolvedPath)) {
            console.log('[DEBUG] Path not found, trying as absolute:', mention);
            resolvedPath = mention;
            if (!fs.existsSync(resolvedPath)) {
              const errorMsg = `❌ Path not found: "${mention}". Please provide the full path (e.g., /Users/yourname/Documents/project or ../backend)`;
              console.log('[DEBUG]', errorMsg);
              sendEvent('progress', { message: errorMsg });
              continue;
            }
          }
          
          sendEvent('progress', { message: `✅ Found: ${resolvedPath}` });
          sendEvent('progress', { message: `Scanning ${resolvedPath}...` });
          const mentionedChunks = projectLoader.loadProject(resolvedPath);
          currentProjectChunks = [...currentProjectChunks, ...mentionedChunks];
          sendEvent('progress', { message: `✅ Loaded ${mentionedChunks.length} files from ${mention}` });
        } catch (error: any) {
          console.log('[DEBUG] Error loading folder:', error.message);
          sendEvent('progress', { message: `❌ Failed to load ${mention}: ${error.message}` });
        }
      }
    } else {
      // No new folders attached, use existing project chunks
      currentProjectChunks = projectChunks;
    }

    if (currentProjectChunks.length === 0) {
      // Check if user wants general information (not code analysis)
      const isGeneralQuery = /architecture|design|pattern|structure|overview|explain|what is|how does|tell me about/i.test(message) && !(/scan|check|review|inspect|vulnerabilit|sbom/i.test(message));
      
      // Check if user just wants to read a document (not analyze code)
      const isDocumentRead = /read|show|display|content|what is|tell me about/i.test(message) && !(/analyze|impact|scan|check|review|inspect|security|vulnerabilit|sbom|dependencies/i.test(message));
      
      if (isGeneralQuery || isDocumentRead) {
        if (attachments && attachments.length > 0) {
          sendEvent('progress', { message: 'Reading attached documents...' });
          let documentContent = '';
          
          for (const att of attachments) {
            if (att.name.endsWith('.docx') || att.name.endsWith('.doc')) {
              try {
                const mammoth = require('mammoth');
                const path = require('path');
                const fs = require('fs');
                const backendDir = path.resolve(__dirname, '../../');
                let filePath = path.resolve(backendDir, att.path);
                
                if (!fs.existsSync(filePath)) {
                  filePath = path.resolve(backendDir, 'uploads', att.name);
                }
                
                const result = await mammoth.extractRawText({ path: filePath });
                documentContent += `\n\nDocument: ${att.name}\n${result.value}\n`;
                sendEvent('progress', { message: `Read: ${att.name}` });
              } catch (error: any) {
                documentContent += `\n\nCould not read ${att.name}: ${error.message}`;
              }
            }
          }
          
          if (documentContent) {
            const llmProvider = getLLMProvider();
            const prompt = `User asked: "${message}"\n\nDocument content:${documentContent}\n\nProvide a comprehensive answer based on the document.`;
            const response = await llmProvider.generateResponse(prompt);
            sendEvent('complete', { response, followUpSuggestions: [] });
            res.end();
            return;
          }
        }
      }
      
      const needsAnalysis = /analyze|scan|check|review|inspect|impact|security|vulnerabilit|sbom|dependencies|issues|detect/i.test(message);
      
      if (needsAnalysis && currentProjectChunks.length === 0) {
        const response = `I can help you with that! To provide accurate analysis, please attach your project folder using the 📁 folder icon below.`;
        sendEvent('complete', { response, followUpSuggestions: [] });
        res.end();
        return;
      }
      
      const llmProvider = getLLMProvider();
      const simplePrompt = `You are AREntity AI. Answer this question briefly: "${message}". Don't analyze code unless specifically asked.`;
      const response = await llmProvider.generateResponse(simplePrompt);
      sendEvent('complete', { response, followUpSuggestions: [] });
      res.end();
      return;
    }

    sendEvent('progress', { message: `AREntity indexed ${currentProjectChunks.length} files from attached project` });

    sendEvent('progress', { message: 'AREntity retrieving context...' });
    const relevantChunks = ragService.retrieveRelevantChunks(currentProjectChunks, message, 8);
    
    sendEvent('progress', { message: `Found ${relevantChunks.length} relevant files:` });
    relevantChunks.forEach((chunk, idx) => {
      sendEvent('progress', { message: `  ${idx + 1}. ${chunk.filePath} (${chunk.lines})` });
    });
    
    let context = ragService.formatContext(relevantChunks);

    // Auto-detect SBOM analysis request
    const sbomKeywords = /\b(dependencies|packages|sbom|vulnerabilities|cve|outdated|security scan|npm audit)\b/i;
    const needsSBOM = sbomKeywords.test(message) || role === 'Developer';
    
    if (needsSBOM && allMentions.length > 0) {
      sendEvent('progress', { message: 'Running SBOM analysis on attached project...' });
      try {
        // Use the first attached folder for SBOM analysis
        const path = require('path');
        const backendDir = path.resolve(__dirname, '../../');
        const sbomPath = path.resolve(backendDir, allMentions[0]);
        const sbomReport = await sbomService.analyzeSBOM(sbomPath);
        
        sendEvent('progress', { message: `Scanned ${sbomReport.summary.total} dependencies` });
        
        if (sbomReport.summary.vulnerable > 0) {
          sendEvent('progress', { message: `Found ${sbomReport.summary.vulnerable} vulnerabilities!` });
        }
        
        const sbomContext = sbomService.formatReport(sbomReport);
        context += `\n\n${sbomContext}`;
      } catch (error) {
        sendEvent('progress', { message: 'SBOM scan skipped' });
      }
    }

    // Add user story context if available
    if (username) {
      const { userContexts } = await import('./upload');
      const userContext = userContexts.get(username);
      if (userContext?.userStory) {
        sendEvent('progress', { message: `Analyzing user story impact on attached project as ${role || 'Developer'}` });
        context = `USER STORY TO ANALYZE:
${userContext.userStory.content}

PROJECT CODEBASE TO ANALYZE IMPACT ON:
` + context;
        
        // Add specific instruction for impact analysis
        context += `\n\nINSTRUCTIONS: Analyze the above user story and identify its impact on the provided project codebase. List all affected files, components, APIs, database models, and provide specific recommendations.`;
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
        sendEvent('progress', { message: `Reading attached files...` });
        
        for (const att of fileAttachments) {
          if (att.name.endsWith('.docx') || att.name.endsWith('.doc')) {
            try {
              const mammoth = require('mammoth');
              const path = require('path');
              const fs = require('fs');
              const backendDir = path.resolve(__dirname, '../../');
              let filePath = path.resolve(backendDir, att.path);
              
              // If file doesn't exist at att.path, try uploads folder
              if (!fs.existsSync(filePath)) {
                filePath = path.resolve(backendDir, 'uploads', att.name);
              }
              
              const result = await mammoth.extractRawText({ path: filePath });
              context += `\n\nATTACHED DOCUMENT (${att.name}):\n${result.value}\n`;
              sendEvent('progress', { message: `Read document: ${att.name}` });
            } catch (error: any) {
              sendEvent('progress', { message: `Could not read ${att.name}: ${error.message}` });
            }
          } else {
            context += `\n\nATTACHED FILE: ${att.name}`;
          }
        }
      }
    }

    const roleContext = role ? `\n\nUSER ROLE: ${role}\nProvide output specifically tailored for ${role} role.` : '';

    // SECURITY: Sanitize context before sending to LLM
    sendEvent('progress', { message: 'Sanitizing sensitive data...' });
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

    // Select optimized prompt based on user's actual role (not content-based detection)
    let systemPrompt = DEVELOPER_PROMPT; // Default to developer
    
    if (role) {
      // Use the role from the request (user's logged-in role)
      if (role === 'QA' || role === 'QA/QC') systemPrompt = QA_PROMPT;
      else if (role === 'Manager') systemPrompt = MANAGER_PROMPT;
      else if (role === 'Business') {
        systemPrompt = BUSINESS_PROMPT;
        
        // STRICT ENFORCEMENT: Block Business users from CODE GENERATION requests only
        // Allow domain analysis, but prevent code implementation
        const codeGenerationKeywords = /\b(generate code|write code|create code|code template|implement|show me code|give me code|code example|code snippet)\b/i;
        if (codeGenerationKeywords.test(message)) {
          const blockedResponse = `🚫 **I'm a Business Analyst and cannot generate code implementations.**

I can analyze the domain and create user stories, but for actual code:
• **Switch to Developer role** for code generation

What I can help you with:
1. ✅ Analyze the domain/API to identify improvements
2. ✅ Create user stories based on domain analysis
3. ✅ Define business requirements
4. ✅ Suggest what features are needed

Would you like me to analyze the domain and create a user story instead?`;
          sendEvent('complete', { response: blockedResponse, followUpSuggestions: [] });
          res.end();
          return;
        }
      }
      else if (role === 'Developer') systemPrompt = DEVELOPER_PROMPT;
    }

    // Add conversation history for context
    let conversationContext = '';
    if (history && history.length > 0) {
      conversationContext = '\n\nCONVERSATION HISTORY:\n';
      history.slice(-4).forEach((msg: any) => {
        conversationContext += `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}\n`;
      });
    }

    const finalPrompt = `${systemPrompt}${roleContext}

PROJECT CONTEXT:
${context}${conversationContext}

USER QUESTION:
${message}`;

    sendEvent('progress', { message: 'AREntity generating response...' });

    const llmProvider = getLLMProvider();
    
    // Stream response token by token
    sendEvent('progress', { message: 'Analyzing code...' });
    const response = await llmProvider.generateResponse(finalPrompt);
    
    sendEvent('progress', { message: 'AREntity analysis complete' });
    
    // Track compliance metrics
    if (username) {
      try {
        await fetch('http://localhost:3001/api/compliance/track', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username,
            action: `Analysis completed: ${message.substring(0, 50)}...`,
            metrics: {
              securityIssues: (response.match(/security|vulnerability|risk/gi) || []).length,
              sbomVulnerabilities: (response.match(/sbom|dependency|cve/gi) || []).length,
              codeQuality: 90
            }
          })
        });
      } catch (e) {
        // Ignore tracking errors
      }
    }
    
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
