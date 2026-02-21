export class SecurityService {
  private static readonly SENSITIVE_PATTERNS = [
    // API Keys & Tokens
    /(?:api[_-]?key|apikey|access[_-]?token|auth[_-]?token|bearer)["\s:=]+([a-zA-Z0-9_\-]{20,})/gi,
    // AWS Keys
    /AKIA[0-9A-Z]{16}/g,
    // Private Keys
    /-----BEGIN\s+(?:RSA\s+)?PRIVATE\s+KEY-----[\s\S]*?-----END\s+(?:RSA\s+)?PRIVATE\s+KEY-----/g,
    // Passwords
    /(?:password|passwd|pwd)["\s:=]+["']?([^"'\s]{8,})["']?/gi,
    // Database URLs
    /(?:mongodb|mysql|postgres|redis):\/\/[^\s]+/gi,
    // Email addresses
    /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,
    // IP Addresses (private)
    /\b(?:10|172\.(?:1[6-9]|2[0-9]|3[01])|192\.168)\.\d{1,3}\.\d{1,3}\b/g,
    // Credit Cards
    /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g,
    // JWT Tokens
    /eyJ[a-zA-Z0-9_-]*\.eyJ[a-zA-Z0-9_-]*\.[a-zA-Z0-9_-]*/g,
    // SSH Keys
    /ssh-rsa\s+[A-Za-z0-9+\/=]+/g,
  ];

  private static readonly REDACTION_MAP: Record<string, string> = {
    'api_key': '<REDACTED_API_KEY>',
    'password': '<REDACTED_PASSWORD>',
    'token': '<REDACTED_TOKEN>',
    'email': '<REDACTED_EMAIL>',
    'ip': '<REDACTED_IP>',
    'card': '<REDACTED_CARD>',
    'jwt': '<REDACTED_JWT>',
    'ssh': '<REDACTED_SSH_KEY>',
    'private_key': '<REDACTED_PRIVATE_KEY>',
    'db_url': '<REDACTED_DB_URL>',
  };

  static sanitizeForLLM(content: string): { sanitized: string; redacted: boolean } {
    let sanitized = content;
    let redacted = false;

    // Remove sensitive patterns
    this.SENSITIVE_PATTERNS.forEach((pattern, index) => {
      if (pattern.test(sanitized)) {
        redacted = true;
        const replacement = Object.values(this.REDACTION_MAP)[index] || '<REDACTED>';
        sanitized = sanitized.replace(pattern, replacement);
      }
    });

    return { sanitized, redacted };
  }

  static sanitizeFilePath(filePath: string): string {
    // Remove absolute paths, keep relative
    return filePath.replace(/^\/.*?\/(?:Users|home)\/[^\/]+\//, '~/');
  }

  static sanitizeContext(context: string): { sanitized: string; warnings: string[] } {
    const warnings: string[] = [];
    let sanitized = context;

    // Sanitize content
    const result = this.sanitizeForLLM(sanitized);
    sanitized = result.sanitized;

    if (result.redacted) {
      warnings.push('⚠️ Sensitive data detected and redacted before sending to LLM');
    }

    // Sanitize file paths
    sanitized = sanitized.split('\n').map(line => {
      if (line.includes('/Users/') || line.includes('/home/')) {
        return this.sanitizeFilePath(line);
      }
      return line;
    }).join('\n');

    return { sanitized, warnings };
  }

  static validateFileAccess(filePath: string, allowedPaths: string[]): boolean {
    // Prevent path traversal
    if (filePath.includes('..')) return false;
    
    // Check if path is within allowed directories
    return allowedPaths.some(allowed => filePath.startsWith(allowed));
  }

  static logSecurityEvent(event: string, details: any): void {
    const timestamp = new Date().toISOString();
    console.log(`[SECURITY] ${timestamp} - ${event}:`, JSON.stringify(details, null, 2));
  }
}
