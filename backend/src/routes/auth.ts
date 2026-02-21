import { Router, Request, Response } from 'express';

const router = Router();

const USERS = [
  { username: 'dev', password: 'dev123', role: 'Developer', name: 'Developer User' },
  { username: 'qa', password: 'qa123', role: 'QA', name: 'QA User' },
  { username: 'manager', password: 'mgr123', role: 'Manager', name: 'Manager User' },
  { username: 'business', password: 'biz123', role: 'Business', name: 'Business User' },
];

router.post('/login', (req: Request, res: Response) => {
  const { username, password } = req.body;

  const user = USERS.find(u => u.username === username && u.password === password);

  if (user) {
    res.json({
      success: true,
      user: {
        username: user.username,
        role: user.role,
        name: user.name
      }
    });
  } else {
    res.status(401).json({ success: false, error: 'Invalid credentials' });
  }
});

router.get('/roles', (req: Request, res: Response) => {
  res.json({
    roles: ['Developer', 'QA', 'Manager', 'Business']
  });
});

export default router;
