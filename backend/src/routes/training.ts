import { Router, Request, Response } from 'express';
import * as fs from 'fs';
import * as path from 'path';

const router = Router();

// Directory to store training data
const TRAINING_DIR = path.join(__dirname, '../../training-data');

// Ensure training directory exists
if (!fs.existsSync(TRAINING_DIR)) {
  fs.mkdirSync(TRAINING_DIR, { recursive: true });
}

// Save training conversation
router.post('/save', async (req: Request, res: Response) => {
  try {
    const { session_id, user_role, username, title, messages, metadata } = req.body;

    if (!messages || messages.length === 0) {
      return res.status(400).json({ error: 'No messages to save' });
    }

    const trainingData = {
      session_id,
      user_role,
      username,
      title,
      created_at: new Date().toISOString(),
      messages,
      metadata: {
        ...metadata,
        saved_at: new Date().toISOString()
      }
    };

    const filename = `training-${user_role}-${session_id}-${Date.now()}.json`;
    const filepath = path.join(TRAINING_DIR, filename);

    fs.writeFileSync(filepath, JSON.stringify(trainingData, null, 2));

    res.json({
      success: true,
      message: 'Training data saved successfully',
      filename
    });
  } catch (error: any) {
    console.error('Training save error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get all training data
router.get('/list', async (req: Request, res: Response) => {
  try {
    const files = fs.readdirSync(TRAINING_DIR)
      .filter(f => f.endsWith('.json'))
      .map(f => {
        const filepath = path.join(TRAINING_DIR, f);
        const stats = fs.statSync(filepath);
        const data = JSON.parse(fs.readFileSync(filepath, 'utf-8'));
        return {
          filename: f,
          size: stats.size,
          created: stats.birthtime,
          user_role: data.user_role,
          username: data.username,
          title: data.title,
          message_count: data.messages.length
        };
      });

    res.json({ success: true, files });
  } catch (error: any) {
    console.error('Training list error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Export all training data as single file
router.get('/export-all', async (req: Request, res: Response) => {
  try {
    const files = fs.readdirSync(TRAINING_DIR)
      .filter(f => f.endsWith('.json'));

    const allData = files.map(f => {
      const filepath = path.join(TRAINING_DIR, f);
      return JSON.parse(fs.readFileSync(filepath, 'utf-8'));
    });

    res.json({
      success: true,
      total_conversations: allData.length,
      total_messages: allData.reduce((sum, d) => sum + d.messages.length, 0),
      conversations: allData
    });
  } catch (error: any) {
    console.error('Training export error:', error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
