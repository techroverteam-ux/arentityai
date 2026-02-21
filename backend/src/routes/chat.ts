import { Router, Request, Response } from 'express';
import { LLMProvider } from '../adapters/LLMProvider';
import { OpenRouterProvider } from '../adapters/OpenRouterProvider';
import { OllamaProvider } from '../adapters/OllamaProvider';
import { ProjectLoader } from '../services/ProjectLoader';
import { RAGService } from '../services/RAGService';

const router = Router();

const SYSTEM_PROMPT = `You are AREntity AI.
You are a senior full-stack engineer.
You understand the provided project context.
You generate production-ready code.
You never hallucinate files.
If missing information, ask clearly.
Explain reasoning step-by-step.
Provide clean and secure code only.`;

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
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    if (projectChunks.length === 0) {
      const projectPath = process.env.PROJECT_PATH || './';
      projectChunks = projectLoader.loadProject(projectPath);
    }

    const relevantChunks = ragService.retrieveRelevantChunks(projectChunks, message, 5);
    const context = ragService.formatContext(relevantChunks);

    const finalPrompt = `${SYSTEM_PROMPT}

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
