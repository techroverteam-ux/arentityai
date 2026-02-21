import { LLMProvider } from './LLMProvider';
import axios from 'axios';

export class OpenRouterProvider implements LLMProvider {
  private apiKey: string;
  private model: string = 'deepseek/deepseek-coder';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async generateResponse(prompt: string): Promise<string> {
    try {
      const response = await axios.post(
        'https://openrouter.ai/api/v1/chat/completions',
        {
          model: this.model,
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 4000,
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data.choices[0].message.content;
    } catch (error: any) {
      throw new Error(`OpenRouter error: ${error.message}`);
    }
  }
}
