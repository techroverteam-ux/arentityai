import { Router, Request, Response } from 'express';
import { SBOMService } from '../services/SBOMService';

const router = Router();
const sbomService = new SBOMService();

router.post('/sbom-scan', async (req: Request, res: Response) => {
  try {
    const { projectPath } = req.body;
    const scanPath = projectPath || process.env.PROJECT_PATH || './';

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const sendEvent = (event: string, data: any) => {
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    };

    sendEvent('progress', { message: '📦 **Starting SBOM analysis...**' });
    sendEvent('progress', { message: `🔍 **Scanning:** ${scanPath}` });

    const report = await sbomService.analyzeSBOM(scanPath);

    sendEvent('progress', { message: `✅ **Found ${report.summary.total} dependencies**` });
    
    if (report.vulnerabilities.length > 0) {
      sendEvent('progress', { message: `🔴 **${report.vulnerabilities.length} vulnerabilities detected!**` });
    } else {
      sendEvent('progress', { message: '✅ **No known vulnerabilities**' });
    }

    if (report.outdated.length > 0) {
      sendEvent('progress', { message: `⚠️ **${report.outdated.length} packages outdated**` });
    }

    const formattedReport = sbomService.formatReport(report);
    sendEvent('complete', { response: formattedReport, report });
    res.end();
  } catch (error: any) {
    res.write(`event: error\ndata: ${JSON.stringify({ message: error.message })}\n\n`);
    res.end();
  }
});

router.get('/sbom-export', async (req: Request, res: Response) => {
  try {
    const projectPath = process.env.PROJECT_PATH || './';
    const report = await sbomService.analyzeSBOM(projectPath);

    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', 'attachment; filename="sbom-report.json"');
    res.json(report);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
