import { Router, Request, Response } from 'express';

const router = Router();

const codeTemplates = [
  {
    id: '1',
    name: 'REST API Controller',
    category: 'API',
    language: 'Java',
    code: `@RestController
@RequestMapping("/api/v1")
public class BaseController {
    @GetMapping("/{id}")
    public ResponseEntity<?> getById(@PathVariable Long id) {
        // Implementation
        return ResponseEntity.ok().build();
    }
}`,
    approved: true
  },
  {
    id: '2',
    name: 'JWT Authentication',
    category: 'Security',
    language: 'Java',
    code: `@Component
public class JwtTokenProvider {
    public String generateToken(Authentication auth) {
        return Jwts.builder()
            .setSubject(auth.getName())
            .signWith(key)
            .compact();
    }
}`,
    approved: true
  },
  {
    id: '3',
    name: 'Exception Handler',
    category: 'Error Handling',
    language: 'Java',
    code: `@ControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(Exception.class)
    public ResponseEntity<?> handleException(Exception ex) {
        return ResponseEntity.status(500).body(ex.getMessage());
    }
}`,
    approved: true
  },
  {
    id: '4',
    name: 'Logging Utility',
    category: 'Logging',
    language: 'Java',
    code: `public class LoggerUtil {
    private static final Logger log = LoggerFactory.getLogger(LoggerUtil.class);
    
    public static void logInfo(String message) {
        log.info(message);
    }
}`,
    approved: true
  },
  {
    id: '5',
    name: 'Database Repository',
    category: 'Data Access',
    language: 'Java',
    code: `@Repository
public interface BaseRepository<T, ID> extends JpaRepository<T, ID> {
    List<T> findByStatus(String status);
}`,
    approved: true
  }
];

router.get('/library/templates', (req: Request, res: Response) => {
  res.json({ templates: codeTemplates });
});

router.post('/library/templates', (req: Request, res: Response) => {
  const { name, category, language, code } = req.body;
  
  const newTemplate = {
    id: (codeTemplates.length + 1).toString(),
    name,
    category,
    language,
    code,
    approved: false
  };
  
  codeTemplates.push(newTemplate);
  res.json({ success: true, template: newTemplate });
});

export default router;
