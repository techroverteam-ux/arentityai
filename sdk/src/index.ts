export class AREntityClient {
  private apiUrl: string;
  private apiKey?: string;

  constructor(config: { apiUrl: string; apiKey?: string }) {
    this.apiUrl = config.apiUrl;
    this.apiKey = config.apiKey;
  }

  async analyzeCode(code: string, options?: { role?: string; username?: string }) {
    const response = await fetch(`${this.apiUrl}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(this.apiKey && { 'Authorization': `Bearer ${this.apiKey}` })
      },
      body: JSON.stringify({
        message: `Analyze this code:\n\n${code}`,
        role: options?.role || 'Developer',
        username: options?.username || 'sdk-user'
      })
    });
    return response.json();
  }

  async scanSecurity(projectPath: string, username?: string) {
    const response = await fetch(`${this.apiUrl}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(this.apiKey && { 'Authorization': `Bearer ${this.apiKey}` })
      },
      body: JSON.stringify({
        message: `Scan for security vulnerabilities in ${projectPath}`,
        role: 'Developer',
        username: username || 'sdk-user',
        mentions: [projectPath]
      })
    });
    return response.json();
  }

  async analyzeSBOM(projectPath: string, username?: string) {
    const response = await fetch(`${this.apiUrl}/api/sbom/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(this.apiKey && { 'Authorization': `Bearer ${this.apiKey}` })
      },
      body: JSON.stringify({ projectPath, username: username || 'sdk-user' })
    });
    return response.json();
  }

  async getMetrics(username: string) {
    const response = await fetch(`${this.apiUrl}/api/compliance/metrics/${username}`, {
      headers: {
        ...(this.apiKey && { 'Authorization': `Bearer ${this.apiKey}` })
      }
    });
    return response.json();
  }
}

export default AREntityClient;
