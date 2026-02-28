import { Router, Request, Response } from 'express';
import * as fs from 'fs';
import * as path from 'path';
import { ProjectLoader } from '../services/ProjectLoader';
import { SBOMService } from '../services/SBOMService';

const router = Router();
const projectLoader = new ProjectLoader();
const sbomService = new SBOMService();

router.post('/analyze', async (req: Request, res: Response) => {
  try {
    const { projectPath } = req.body;

    if (!projectPath) {
      return res.status(400).json({ error: 'Project path required' });
    }

    const metrics = {
      projectName: path.basename(projectPath),
      projectPath,
      score: 0,
      quality: 0,
      security: 0,
      sbom: 0,
      files: 0,
      lines: 0,
      issues: [] as string[]
    };

    const countFiles = (dir: string): void => {
      try {
        const items = fs.readdirSync(dir);
        items.forEach(item => {
          const fullPath = path.join(dir, item);
          const stat = fs.statSync(fullPath);
          
          if (stat.isDirectory() && !item.startsWith('.') && item !== 'node_modules' && item !== 'dist') {
            countFiles(fullPath);
          } else if (stat.isFile()) {
            metrics.files++;
            
            try {
              const content = fs.readFileSync(fullPath, 'utf-8');
              const lines = content.split('\n');
              metrics.lines += lines.length;
              
              // Security checks
              if (content.includes('eval(') || content.includes('dangerouslySetInnerHTML')) {
                metrics.security++;
              }
              if (content.match(/password\s*=\s*["'][^"']+["']/i)) {
                metrics.security++;
              }
              if (content.match(/api[_-]?key\s*=\s*["'][^"']+["']/i)) {
                metrics.security++;
              }
              
              // Quality checks
              if (lines.length > 500) {
                metrics.issues.push(`Large file: ${item}`);
              }
            } catch (e) {}
          }
        });
      } catch (error) {}
    };

    countFiles(projectPath);

    // SBOM Analysis
    try {
      const sbomReport = await sbomService.analyzeSBOM(projectPath);
      metrics.sbom = sbomReport.summary.vulnerable;
    } catch (e) {
      metrics.sbom = 0;
    }

    // Calculate Quality
    let qualityScore = 100;
    const avgLines = metrics.files > 0 ? metrics.lines / metrics.files : 0;
    if (avgLines > 300) qualityScore -= 10;
    if (avgLines > 500) qualityScore -= 10;
    if (metrics.files > 500) qualityScore -= 5;
    qualityScore -= Math.min(metrics.issues.length * 2, 30);
    metrics.quality = Math.max(0, Math.min(100, qualityScore));

    // Calculate Score
    const securityPenalty = metrics.security * 5;
    const sbomPenalty = Math.min(metrics.sbom * 2, 30);
    metrics.score = Math.max(0, Math.min(100, metrics.quality - securityPenalty - sbomPenalty));

    res.json({ success: true, metrics });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
