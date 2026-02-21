import { LLMProvider } from './LLMProvider';
import axios from 'axios';

export class OllamaProvider implements LLMProvider {
  private baseUrl: string;
  private model: string;

  constructor(baseUrl: string = 'http://localhost:11434', model: string = 'deepseek-coder') {
    this.baseUrl = baseUrl;
    this.model = model;
  }

  async generateResponse(prompt: string): Promise<string> {
    try {
      const response = await axios.post(`${this.baseUrl}/api/generate`, {
        model: this.model,
        prompt: prompt,
        stream: false,
      });
      return response.data.response;
    } catch (error: any) {
      throw new Error(`Ollama error: ${error.message}`);
    }
  }
}
