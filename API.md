# API Documentation

## Base URL

```
http://localhost:3001
```

## Endpoints

### 1. Health Check

**GET** `/health`

Check backend status and configuration.

**Response:**
```json
{
  "status": "ok",
  "provider": "openrouter"
}
```

---

### 2. Chat

**POST** `/api/chat`

Send a message to the AI assistant.

**Request:**
```json
{
  "message": "How does authentication work in this project?"
}
```

**Response:**
```json
{
  "response": "Based on the project context, authentication is implemented using JWT tokens..."
}
```

**Error Response:**
```json
{
  "error": "Message is required"
}
```

**Status Codes:**
- `200` - Success
- `400` - Bad request (missing message)
- `500` - Server error (LLM error, etc.)

---

### 3. Reload Project

**POST** `/api/reload-project`

Reload project files from disk.

**Response:**
```json
{
  "message": "Project reloaded",
  "filesCount": 42
}
```

**Use Case:**
Call this after making changes to your project files to refresh the context.

---

## Frontend Integration

### JavaScript/TypeScript

```typescript
const sendMessage = async (message: string) => {
  const response = await fetch('http://localhost:3001/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ message }),
  });
  
  const data = await response.json();
  return data.response;
};
```

### cURL

```bash
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Explain the main function"}'
```

### Python

```python
import requests

response = requests.post(
    'http://localhost:3001/api/chat',
    json={'message': 'How does this work?'}
)

print(response.json()['response'])
```

---

## Rate Limiting

Currently no rate limiting. For production, implement:

```typescript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

---

## Error Handling

All errors return JSON:

```json
{
  "error": "Error message here"
}
```

Common errors:
- `OPENROUTER_API_KEY not set` - Missing API key
- `OpenRouter error: ...` - LLM provider error
- `Ollama error: ...` - Ollama connection error
- `Message is required` - Empty message

---

## CORS

CORS is enabled for all origins in development. For production:

```typescript
app.use(cors({
  origin: 'https://your-frontend-domain.com'
}));
```

---

## Request Size Limits

Maximum request body size: 10MB

```typescript
app.use(express.json({ limit: '10mb' }));
```

---

## WebSocket Support (Future)

For streaming responses:

```typescript
// Backend
io.on('connection', (socket) => {
  socket.on('chat', async (message) => {
    // Stream response chunks
    for await (const chunk of llmStream(message)) {
      socket.emit('chunk', chunk);
    }
  });
});

// Frontend
socket.on('chunk', (chunk) => {
  appendToResponse(chunk);
});
```
