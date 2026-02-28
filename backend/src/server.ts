import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import chatRouter from './routes/chat';
import modelsRouter from './routes/models';
import authRouter from './routes/auth';
import uploadRouter from './routes/upload';
import libraryRouter from './routes/library';
import complianceRouter from './routes/compliance';
import browseRouter from './routes/browse';
import exportRouter from './routes/export';
import sbomRouter from './routes/sbom';
import trainingRouter from './routes/training';
import projectsRouter from './routes/projects';

// Load .env from parent directory
dotenv.config({ path: path.join(__dirname, '../../.env') });

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.use('/api', chatRouter);
app.use('/api', modelsRouter);
app.use('/api/auth', authRouter);
app.use('/api', uploadRouter);
app.use('/api', libraryRouter);
app.use('/api', complianceRouter);
app.use('/api', browseRouter);
app.use('/api', exportRouter);
app.use('/api', sbomRouter);
app.use('/api/training', trainingRouter);
app.use('/api/projects', projectsRouter);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', provider: process.env.LLM_PROVIDER || 'openrouter' });
});

app.listen(PORT, () => {
  console.log(`AREntity AI Backend running on port ${PORT}`);
  console.log(`LLM Provider: ${process.env.LLM_PROVIDER || 'openrouter'}`);
  console.log(`Project Path: ${process.env.PROJECT_PATH || './'}`);
});
