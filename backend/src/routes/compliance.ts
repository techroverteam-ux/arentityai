import { Router, Request, Response } from 'express';

const router = Router();

const complianceData = new Map<string, any>();

router.get('/compliance/metrics/:username', (req: Request, res: Response) => {
  const { username } = req.params;
  
  const metrics = complianceData.get(username) || {
    score: 85,
    securityIssues: 3,
    codeQuality: 92,
    sbomVulnerabilities: 2,
    auditTrail: [
      { timestamp: new Date().toISOString(), action: 'Code analysis completed', user: username },
      { timestamp: new Date(Date.now() - 3600000).toISOString(), action: 'User story uploaded', user: username },
      { timestamp: new Date(Date.now() - 7200000).toISOString(), action: 'Security scan passed', user: username }
    ]
  };
  
  res.json(metrics);
});

router.post('/compliance/track', (req: Request, res: Response) => {
  const { username, action } = req.body;
  
  const metrics = complianceData.get(username) || {
    score: 85,
    securityIssues: 0,
    codeQuality: 90,
    sbomVulnerabilities: 0,
    auditTrail: []
  };
  
  metrics.auditTrail.unshift({
    timestamp: new Date().toISOString(),
    action,
    user: username
  });
  
  complianceData.set(username, metrics);
  res.json({ success: true });
});

export default router;
