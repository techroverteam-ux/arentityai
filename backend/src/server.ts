import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import chatRouter from './routes/chat';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.use('/api', chatRouter);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', provider: process.env.LLM_PROVIDER || 'openrouter' });
});

app.listen(PORT, () => {
  console.log(`AREntity AI Backend running on port ${PORT}`);
  console.log(`LLM Provider: ${process.env.LLM_PROVIDER || 'openrouter'}`);
  console.log(`Project Path: ${process.env.PROJECT_PATH || './'}`);
});
