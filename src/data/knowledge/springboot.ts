import type { StackKnowledge } from "@/types/architecture";

export const springbootKnowledge: StackKnowledge = {
  createdBy: "Pivotal / Spring Team (Phil Webb & Dave Syer)",
  firstReleased: "April 2014 (v1.0)",
  language: "Java / Kotlin (JVM)",
  usedBy: ["Netflix", "Amazon", "Walmart", "JPMorgan Chase", "LinkedIn", "eBay"],
  originTitle: "Why Spring Boot Was Created",
  originStory:
    "The classic Spring Framework (launched in 2003) saved enterprise Java from heavy EJB servers, but over a decade, configuring a Spring app became notoriously slow: developers wrote hundreds of lines of XML configuration, resolved conflicting JAR versions manually, and installed external Tomcat servers just to run Hello World. In April 2014, the Spring team launched Spring Boot with opinionated auto-configuration and an embedded server so enterprise Java APIs could boot in seconds.",
  problemBefore:
    "Starting a traditional Spring project required huge XML wiring files, manual dependency version alignment, WAR packaging, and deploying onto externally managed application servers.",
  howItSolved:
    "Spring Boot introduced Starters (spring-boot-starter-web, data-jpa), smart Auto-Configuration based on classpath libraries, and an embedded Tomcat/Netty server launched directly from a single Java main() method.",
  coreConcepts: [
    {
      title: "IoC Container & Dependency Injection",
      summary:
        "Spring manages application objects (Beans) automatically and injects dependencies via constructor injection, making components decoupled and easy to mock in tests.",
      analogy:
        "Like a factory manager who hands each worker the exact tools they need instead of making workers build their own tools.",
    },
    {
      title: "Auto-Configuration & Starters",
      summary:
        "Add spring-boot-starter-web or spring-boot-starter-data-jpa to pom.xml/build.gradle and Spring Boot configures JSON serialization, web server, and database pools automatically.",
      analogy:
        "Like buying a pre-assembled workstation that works the moment you plug it in, while still letting you swap any part.",
    },
    {
      title: "Layered Architecture (Controller -> Service -> Repository)",
      summary:
        "@RestController validates DTOs, @Service handles business logic and @Transactional boundaries, and @Repository talks to SQL/NoSQL via Spring Data JPA.",
      analogy:
        "Like a bank branch: Teller Window (Controller) -> Branch Manager Rules (Service) -> Secure Vault (Repository).",
    },
    {
      title: "Spring Security & Actuator",
      summary:
        "Enterprise-grade JWT/OAuth2 filter chains protect routes, while Spring Boot Actuator exposes /actuator/health and Prometheus metrics for production monitoring.",
      analogy:
        "Built-in security guards at the doors plus live dashboard gauges monitoring the engine.",
    },
  ],
  realWorldExampleTitle:
    "Real-World Example: Processing Bank Transfers Safely",
  realWorldExample:
    "When a banking user transfers $500 between accounts, Spring Security validates the JWT, @RestController validates the TransferRequest DTO with @Valid, and @Service executes debit and credit inside one @Transactional method — if the credit fails, Spring automatically rolls back the debit so no money is ever lost.",
  codeExample: {
    title: "Spring Boot REST Controller with Java Record DTO",
    filename: "src/main/java/com/app/controller/OrderController.java",
    code: `@RestController
@RequestMapping("/api/v1/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public ResponseEntity<OrderResponse> create(@Valid @RequestBody CreateOrderDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(orderService.createOrder(dto));
    }
}`,
    explanation:
      "Constructor injection, Bean Validation (@Valid), and DTO records keep REST controllers clean and safe.",
  },
  ecosystem: [
    { name: "Spring Data JPA / Hibernate", role: "Enterprise SQL ORM & repositories" },
    { name: "Spring Security", role: "JWT, OAuth2, RBAC & CSRF protection" },
    { name: "Spring Cloud", role: "Service discovery, API Gateway & config servers" },
    { name: "Spring Boot Actuator", role: "Health checks, metrics & Micrometer traces" },
    { name: "Flyway / Liquibase", role: "Versioned SQL database migrations" },
    { name: "JUnit 5 + Mockito + Testcontainers", role: "Unit & real-DB integration testing" },
  ],
  commonMistakes: [
    {
      mistake: "Returning JPA @Entity objects directly from @RestController endpoints.",
      fix: "Always map to request/response DTOs (Java records) to avoid lazy-loading errors and data leaks.",
    },
    {
      mistake: "Using field injection (@Autowired on private fields) instead of constructor injection.",
      fix: "Use constructor injection so dependencies are final, explicit, and easy to unit-test without Spring context.",
    },
    {
      mistake: "Catching exceptions inside every controller with repetitive try/catch blocks.",
      fix: "Use @RestControllerAdvice (GlobalExceptionHandler) to return uniform error responses everywhere.",
    },
    {
      mistake: "Using spring.jpa.hibernate.ddl-auto=update in production databases.",
      fix: "Use ddl-auto=validate with Flyway or Liquibase migrations for safe production schema changes.",
    },
  ],
  milestones: [
    { year: "2014", event: "Spring Boot 1.0 launched with auto-configuration and embedded Tomcat." },
    { year: "2018", event: "Spring Boot 2 introduced reactive WebFlux and Micrometer metrics." },
    { year: "2022", event: "Spring Boot 3 upgraded to Java 17+, Jakarta EE, and GraalVM Native compilation." },
    { year: "2023", event: "Java 21 Virtual Threads (Project Loom) enabled high-scale concurrency with simple code." },
    { year: "2025+", event: "Spring AI & Spring Boot 3.4+ brought structured observability and LLM integrations." },
  ],
  whenToUse: [
    "Large enterprise platforms, banking, fintech, payments, and mission-critical systems",
    "High-scale distributed microservices needing strict typing, security, and observability",
    "Long-lived engineering teams that value strong architecture conventions and JVM maturity",
  ],
  whenNotToUse: [
    "Tiny throwaway scripts or ultra-light serverless lambdas where Node.js/Go cold-starts faster (unless using GraalVM Native)",
    "Small solo prototypes where a lighter stack ships faster",
  ],
  interviewQA: [
    {
      question: "How is Spring Boot different from the traditional Spring Framework?",
      answer:
        "Spring Framework requires manual XML/Java configuration and external servers. Spring Boot builds on top of Spring with auto-configuration, starter dependencies, and an embedded server for rapid production readiness.",
    },
    {
      question: "Why is constructor injection preferred over @Autowired field injection?",
      answer:
        "Constructor injection makes required dependencies immutable (final), prevents hidden circular dependencies, and lets you instantiate classes directly in plain JUnit tests without booting Spring.",
    },
    {
      question: "What does @Transactional do in a Spring Service?",
      answer:
        "It wraps a method in a database transaction so all DB writes succeed together or roll back automatically if an unchecked exception occurs, preventing partial corrupt data.",
    },
    {
      question: "What is the purpose of @RestControllerAdvice?",
      answer:
        "It acts as a global exception interceptor across all controllers, letting you catch custom exceptions in one place and return consistent HTTP status codes and JSON error bodies.",
    },
  ],
};

export default springbootKnowledge;
