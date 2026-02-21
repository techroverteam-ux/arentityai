import { Router, Request, Response } from 'express';
import axios from 'axios';

const router = Router();

router.get('/models', async (req: Request, res: Response) => {
  try {
    const ollamaUrl = process.env.OLLAMA_URL || 'http://localhost:11434';
    const response = await axios.get(`${ollamaUrl}/api/tags`);
    res.json({ models: response.data.models });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
