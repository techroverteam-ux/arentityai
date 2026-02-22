# AREntity AI SDK

Enterprise-grade SDK for code analysis, security scanning, and SBOM analysis.

## Installation

```bash
npm install @arentity/ai-sdk
```

## Quick Start

```typescript
import AREntityClient from '@arentity/ai-sdk';

const client = new AREntityClient({
  apiUrl: 'http://localhost:3001',
  apiKey: 'your-api-key' // optional
});

// Analyze code
const result = await client.analyzeCode(`
  function example() {
    console.log('Hello');
  }
`, { role: 'Developer', username: 'john' });

console.log(result);
```

## API Reference

### Constructor

```typescript
new AREntityClient(config: {
  apiUrl: string;
  apiKey?: string;
})
```

### Methods

#### analyzeCode(code, options?)

Analyze code snippet for quality, security, and best practices.

```typescript
await client.analyzeCode(code, {
  role?: 'Developer' | 'Manager' | 'QA' | 'Business',
  username?: string
});
```

#### scanSecurity(projectPath, username?)

Scan project for security vulnerabilities.

```typescript
await client.scanSecurity('/path/to/project', 'username');
```

#### analyzeSBOM(projectPath, username?)

Generate and analyze Software Bill of Materials.

```typescript
await client.analyzeSBOM('/path/to/project', 'username');
```

#### getMetrics(username)

Get compliance metrics for a user.

```typescript
await client.getMetrics('username');
```

## Examples

### Code Analysis

```typescript
const analysis = await client.analyzeCode(`
  const data = JSON.parse(userInput);
`, { role: 'Developer' });
```

### Security Scan

```typescript
const scan = await client.scanSecurity('./src', 'dev-user');
```

### SBOM Analysis

```typescript
const sbom = await client.analyzeSBOM('./project', 'dev-user');
```

## License

MIT
