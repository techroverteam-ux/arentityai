import { LLMProvider } from './LLMProvider';
import axios from 'axios';

export class OpenRouterProvider implements LLMProvider {
  private apiKey: string;
  private models: string[] = [
    'deepseek/deepseek-chat',
    'google/gemini-2.0-flash-exp:free',
    'qwen/qwen-2.5-coder-32b-instruct',
    'meta-llama/llama-3.1-8b-instruct:free',
  ];
  private currentModelIndex: number = 0;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async generateResponse(prompt: string): Promise<string> {
    for (let i = 0; i < this.models.length; i++) {
      try {
        const model = this.models[(this.currentModelIndex + i) % this.models.length];
        console.log(`Trying model: ${model}`);
        
        const response = await axios.post(
          'https://openrouter.ai/api/v1/chat/completions',
          {
            model: model,
            messages: [{ role: 'user', content: prompt }],
          },
          {
            headers: {
              'Authorization': `Bearer ${this.apiKey}`,
              'Content-Type': 'application/json',
              'HTTP-Referer': 'http://localhost:3000',
              'X-Title': 'AREntity AI',
            },
          }
        );
        
        this.currentModelIndex = (this.currentModelIndex + i) % this.models.length;
        console.log(`Success with model: ${model}`);
        return response.data.choices[0].message.content;
      } catch (error: any) {
        console.log(`Model ${this.models[(this.currentModelIndex + i) % this.models.length]} failed, trying next...`);
        if (i === this.models.length - 1) {
          const errorMsg = error.response?.data?.error?.message || error.message;
          throw new Error(`All models failed. Last error: ${errorMsg}`);
        }
      }
    }
    throw new Error('No available models');
  }
}
