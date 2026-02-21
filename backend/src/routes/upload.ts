import { Router, Request, Response } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import mammoth from 'mammoth';

const router = Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB
});

interface ProjectContext {
  paths: string[];
  files: { name: string; path: string; content?: string }[];
  organization?: string;
  userStory?: { title: string; content: string; validated: boolean };
}

const userContexts = new Map<string, ProjectContext>();

router.post('/upload', upload.array('files', 10), (req: Request, res: Response) => {
  try {
    const { username } = req.body;
    const files = req.files as Express.Multer.File[];

    if (!files || files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded' });
    }

    const uploadedFiles = files.map(file => ({
      name: file.originalname,
      path: file.path,
      size: file.size,
      type: file.mimetype
    }));

    const context = userContexts.get(username) || { paths: [], files: [] };
    context.files.push(...uploadedFiles);
    userContexts.set(username, context);

    res.json({ success: true, files: uploadedFiles });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/add-path', (req: Request, res: Response) => {
  try {
    const { username, path: projectPath } = req.body;

    if (!projectPath) {
      return res.status(400).json({ error: 'Path is required' });
    }

    if (!fs.existsSync(projectPath)) {
      return res.status(400).json({ error: 'Path does not exist' });
    }

    const context = userContexts.get(username) || { paths: [], files: [] };
    if (!context.paths.includes(projectPath)) {
      context.paths.push(projectPath);
    }
    userContexts.set(username, context);

    res.json({ success: true, paths: context.paths });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/context/:username', (req: Request, res: Response) => {
  const { username } = req.params;
  const context = userContexts.get(username) || { paths: [], files: [] };
  res.json(context);
});

router.delete('/context/:username/file/:filename', (req: Request, res: Response) => {
  try {
    const { username, filename } = req.params;
    const context = userContexts.get(username);

    if (context) {
      const fileIndex = context.files.findIndex(f => f.name === filename);
      if (fileIndex > -1) {
        const file = context.files[fileIndex];
        if (fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
        }
        context.files.splice(fileIndex, 1);
        userContexts.set(username, context);
      }
    }

    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/context/:username/path', (req: Request, res: Response) => {
  try {
    const { username } = req.params;
    const { path: projectPath } = req.body;
    const context = userContexts.get(username);

    if (context) {
      context.paths = context.paths.filter(p => p !== projectPath);
      userContexts.set(username, context);
    }

    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/upload/userstory', upload.single('file'), async (req: Request, res: Response) => {
  try {
    const { username, organization } = req.body;
    const file = req.file;

    if (!file || !username) {
      return res.status(400).json({ error: 'File and username required' });
    }

    const result = await mammoth.extractRawText({ path: file.path });
    const content = result.value;

    // Flexible validation - check for common user story keywords
    const hasUserStoryContent = 
      content.toLowerCase().includes('user story') ||
      content.toLowerCase().includes('story') ||
      content.toLowerCase().includes('requirement') ||
      content.toLowerCase().includes('feature') ||
      content.toLowerCase().includes('as a') ||
      content.toLowerCase().includes('acceptance');

    if (!hasUserStoryContent || content.length < 50) {
      fs.unlinkSync(file.path);
      return res.status(400).json({ 
        error: 'Invalid document. Please upload a valid user story document.' 
      });
    }

    const context = userContexts.get(username) || { paths: [], files: [] };
    context.organization = organization || 'Unknown';
    context.userStory = {
      title: file.originalname,
      content,
      validated: true
    };
    userContexts.set(username, context);

    res.json({ 
      message: 'User story uploaded and validated',
      title: file.originalname,
      organization: context.organization
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/upload/userstory/:username', (req: Request, res: Response) => {
  const { username } = req.params;
  const context = userContexts.get(username);
  
  if (context?.userStory) {
    res.json(context.userStory);
  } else {
    res.status(404).json({ error: 'No user story found' });
  }
});

export default router;
export { userContexts };
