"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AREntityClient = void 0;
class AREntityClient {
    constructor(config) {
        this.apiUrl = config.apiUrl;
        this.apiKey = config.apiKey;
    }
    async analyzeCode(code, options) {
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
    async scanSecurity(projectPath, username) {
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
    async analyzeSBOM(projectPath, username) {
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
    async getMetrics(username) {
        const response = await fetch(`${this.apiUrl}/api/compliance/metrics/${username}`, {
            headers: {
                ...(this.apiKey && { 'Authorization': `Bearer ${this.apiKey}` })
            }
        });
        return response.json();
    }
}
exports.AREntityClient = AREntityClient;
exports.default = AREntityClient;
