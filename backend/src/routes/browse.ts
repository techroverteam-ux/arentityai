import { Router, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';

const router = Router();

router.post('/browse', async (req: Request, res: Response) => {
  try {
    const { path: dirPath } = req.body;
    const workspacePath = process.env.PROJECT_PATH || process.cwd();
    const targetPath = dirPath || workspacePath;

    if (!fs.existsSync(targetPath)) {
      return res.json({ items: [], currentPath: targetPath });
    }

    const items = fs.readdirSync(targetPath)
      .filter(name => !name.startsWith('.') && name !== 'node_modules')
      .map(name => {
        const fullPath = path.join(targetPath, name);
        const stat = fs.statSync(fullPath);
        return {
          name,
          path: fullPath,
          type: stat.isDirectory() ? 'folder' : 'file'
        };
      })
      .sort((a, b) => {
        if (a.type === b.type) return a.name.localeCompare(b.name);
        return a.type === 'folder' ? -1 : 1;
      });

    res.json({ items, currentPath: targetPath });
  } catch (error: any) {
    res.status(500).json({ error: error.message, items: [] });
  }
});

export default router;
