import { Router, Request, Response } from 'express';
import axios from 'axios';

const router = Router();

router.get('/models', async (req: Request, res: Response) => {
  try {
    const provider = process.env.LLM_PROVIDER || 'openrouter';
    
    if (provider === 'groq') {
      res.json({ 
        models: [
          { name: 'llama-3.1-8b-instant' },
          { name: 'llama-3.1-70b-versatile' },
          { name: 'mixtral-8x7b-32768' },
          { name: 'gemma2-9b-it' }
        ]
      });
    } else if (provider === 'openrouter') {
      res.json({ 
        models: [
          { name: 'deepseek/deepseek-chat' },
          { name: 'google/gemini-2.0-flash-exp:free' },
          { name: 'qwen/qwen-2.5-coder-32b-instruct' },
          { name: 'meta-llama/llama-3.1-8b-instruct:free' }
        ]
      });
    } else {
      const ollamaUrl = process.env.OLLAMA_URL || 'http://localhost:11434';
      const response = await axios.get(`${ollamaUrl}/api/tags`);
      res.json({ models: response.data.models });
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
