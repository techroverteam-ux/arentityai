# AREntity AI - Project Structure

```
AREntity/
├── backend/
│   ├── src/
│   │   ├── adapters/
│   │   │   ├── LLMProvider.ts
│   │   │   ├── OpenRouterProvider.ts
│   │   │   └── OllamaProvider.ts
│   │   ├── services/
│   │   │   ├── ProjectLoader.ts
│   │   │   └── RAGService.ts
│   │   ├── routes/
│   │   │   └── chat.ts
│   │   └── server.ts
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx
│   │   │   ├── layout.tsx
│   │   │   └── globals.css
│   │   └── components/
│   │       └── ChatInterface.tsx
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   └── next.config.js
├── .env.example
├── docker-compose.yml
├── Dockerfile.backend
├── Dockerfile.frontend
└── README.md
```
