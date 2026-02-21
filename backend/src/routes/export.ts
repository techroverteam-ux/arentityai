import { Router, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';

const router = Router();

router.post('/export-report', async (req: Request, res: Response) => {
  try {
    const { content, format, filename } = req.body;
    
    if (!content || !format) {
      return res.status(400).json({ error: 'Content and format required' });
    }

    const timestamp = Date.now();
    const safeFilename = (filename || 'report').replace(/[^a-z0-9]/gi, '_');
    
    if (format === 'txt' || format === 'md') {
      const file = `${safeFilename}_${timestamp}.${format}`;
      res.setHeader('Content-Type', 'text/plain');
      res.setHeader('Content-Disposition', `attachment; filename="${file}"`);
      return res.send(content);
    }
    
    if (format === 'json') {
      const file = `${safeFilename}_${timestamp}.json`;
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Content-Disposition', `attachment; filename="${file}"`);
      return res.json({ report: content, timestamp });
    }

    res.status(400).json({ error: 'Unsupported format' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/write-code', async (req: Request, res: Response) => {
  try {
    const { filePath, code, action } = req.body;
    
    if (!filePath || !code) {
      return res.status(400).json({ error: 'File path and code required' });
    }

    const projectPath = process.env.PROJECT_PATH || './';
    const fullPath = path.join(projectPath, filePath);
    
    // Security: prevent path traversal
    if (!fullPath.startsWith(projectPath)) {
      return res.status(403).json({ error: 'Invalid path' });
    }
    
    // Check if path is outside project - require permission
    const isOutsideProject = !fullPath.startsWith(path.resolve(projectPath));
    if (isOutsideProject) {
      return res.status(403).json({ 
        error: 'Permission required',
        message: 'This path is outside your project directory. Please approve access first.',
        path: fullPath
      });
    }

    const dir = path.dirname(fullPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    if (action === 'append' && fs.existsSync(fullPath)) {
      fs.appendFileSync(fullPath, '\n' + code);
    } else {
      fs.writeFileSync(fullPath, code);
    }

    res.json({ success: true, path: filePath });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
