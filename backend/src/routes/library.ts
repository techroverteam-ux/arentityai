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

const architecturePatterns = [
  {
    id: 'arch-1',
    name: 'Microservices Architecture',
    category: 'Architecture',
    language: 'Java/Spring Boot',
    code: `Architecture: Microservices

Components:
- API Gateway (Kong/NGINX)
- Service Registry (Eureka/Consul)
- Config Server (Spring Cloud Config)
- Load Balancer
- Circuit Breaker (Hystrix/Resilience4j)
- Message Queue (Kafka/RabbitMQ)

Services:
- User Service
- Order Service
- Payment Service
- Notification Service

Database: Database per service pattern
Communication: REST/gRPC + Event-driven

Tech Stack: Java, Spring Boot, Spring Cloud, Docker, Kubernetes`,
    approved: true
  },
  {
    id: 'arch-2',
    name: 'Layered Architecture',
    category: 'Architecture',
    language: 'Node.js/TypeScript',
    code: `Architecture: Layered (N-Tier)

Layers:
1. Presentation Layer (Controllers/UI)
2. Business Logic Layer (Services)
3. Data Access Layer (Repositories)
4. Database Layer

Principles:
- Separation of Concerns
- Dependency Injection
- Single Responsibility

Tech Stack: TypeScript, Node.js, Express, React, PostgreSQL`,
    approved: true
  },
  {
    id: 'arch-3',
    name: 'Event-Driven Architecture',
    category: 'Architecture',
    language: 'Python/FastAPI',
    code: `Architecture: Event-Driven

Components:
- Event Producers
- Event Bus (Kafka/AWS EventBridge)
- Event Consumers
- Event Store

Patterns:
- Event Sourcing
- CQRS (Command Query Responsibility Segregation)
- Saga Pattern

Benefits:
- Loose Coupling
- Scalability
- Real-time Processing

Tech Stack: Python, FastAPI, Kafka, Redis, MongoDB`,
    approved: true
  },
  {
    id: 'arch-4',
    name: 'Clean Architecture',
    category: 'Architecture',
    language: 'Java/Spring',
    code: `Architecture: Clean Architecture (Hexagonal)

Layers (Inside-Out):
1. Entities (Domain Models)
2. Use Cases (Business Rules)
3. Interface Adapters (Controllers/Presenters)
4. Frameworks & Drivers (DB/UI/External)

Principles:
- Dependency Rule (inward only)
- Framework Independence
- Testability
- UI Independence
- Database Independence

Tech Stack: Java, Spring Boot, JPA, React, PostgreSQL`,
    approved: true
  },
  {
    id: 'arch-5',
    name: 'Serverless Architecture',
    category: 'Architecture',
    language: 'Node.js/AWS',
    code: `Architecture: Serverless

Components:
- API Gateway (AWS API Gateway)
- Functions (Lambda/Azure Functions)
- Storage (S3/DynamoDB)
- Event Sources (SQS/SNS)

Benefits:
- Auto-scaling
- Pay-per-use
- No server management
- High availability

Use Cases:
- REST APIs
- Event Processing
- Scheduled Tasks

Tech Stack: Node.js, AWS Lambda, API Gateway, DynamoDB, S3`,
    approved: true
  }
];

const allTemplates = [...codeTemplates, ...architecturePatterns];

router.get('/library/templates', (req: Request, res: Response) => {
  res.json({ templates: allTemplates });
});

router.post('/library/templates', (req: Request, res: Response) => {
  const { name, category, language, code } = req.body;
  
  const newTemplate = {
    id: `custom-${Date.now()}`,
    name,
    category,
    language,
    code,
    approved: false
  };
  
  allTemplates.push(newTemplate);
  res.json({ success: true, template: newTemplate });
});

export default router;
