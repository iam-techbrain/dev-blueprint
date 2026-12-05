import type { StackKnowledge } from "@/types/architecture";

export const expressKnowledge: StackKnowledge = {
  createdBy: "TJ Holowaychuk (Now OpenJS Foundation)",
  firstReleased: "November 2010",
  language: "JavaScript / TypeScript (Node.js)",
  usedBy: ["Uber", "PayPal", "IBM", "Accenture", "MySpace", "MuleSoft"],
  originTitle: "Why Express.js Was Created",
  originStory:
    "When Ryan Dahl introduced Node.js in 2009, developers were excited to run JavaScript on the server with non-blocking I/O. However, Node's built-in http module was extremely bare-bones — handling URL parameters, query strings, JSON request bodies, or static files required writing tedious boilerplate from scratch. Inspired by Ruby's Sinatra framework, TJ Holowaychuk released Express.js in November 2010 to give Node.js a fast, minimal, and unopinionated web framework.",
  problemBefore:
    "Using raw Node.js http.createServer() meant writing massive if/else URL checks, manually parsing stream chunks into JSON, and setting HTTP headers and status codes by hand for every single endpoint.",
  howItSolved:
    "Express introduced expressive routing (app.get, app.post, express.Router) and a composable middleware pipeline where security, auth, validation, logging, and error handling plug in cleanly.",
  coreConcepts: [
    {
      title: "Middleware Pipeline",
      summary:
        "Middleware functions receive (req, res, next), inspect or modify the request, and either finish the response or pass control forward using next().",
      analogy:
        "Like airport security checkpoints: ticket check -> ID check -> baggage scan -> boarding gate.",
    },
    {
      title: "Modular Routing (express.Router)",
      summary:
        "Instead of putting 100 endpoints inside app.js, each feature (auth, orders, users) defines its own mini-router and mounts cleanly at /api/v1/<module>.",
      analogy:
        "Like a receptionist directing visitors to the right department floor.",
    },
    {
      title: "3-Layer Separation (Route -> Controller -> Service)",
      summary:
        "Routes map URLs, Controllers handle HTTP req/res, and Services contain pure business logic and database queries so logic stays reusable and testable.",
      analogy:
        "Like a restaurant: Menu (Route) -> Waiter (Controller) -> Chef (Service).",
    },
    {
      title: "Centralized Error Handling",
      summary:
        "A special 4-argument middleware (err, req, res, next) catches all thrown errors in one place and returns clean, uniform JSON responses.",
      analogy:
        "Like a customer support desk that handles every issue politely with a standard ticket format.",
    },
  ],
  realWorldExampleTitle: "Real-World Example: Placing an Order in an API",
  realWorldExample:
    "When a user clicks Checkout in a React app, the POST /api/v1/orders request enters Express: Helmet & CORS secure headers, rateLimiter blocks spam, authMiddleware verifies the JWT token, Zod validation checks item quantities, ordersController passes the clean payload to ordersService, which saves the order in the database and returns a clean 201 JSON response.",
  codeExample: {
    title: "Clean Modular Route & Controller",
    filename: "src/modules/auth/auth.routes.js",
    code: `import { Router } from "express";
import { validate } from "../../middlewares/validate.js";
import { loginSchema } from "./auth.validation.js";
import { loginController } from "./auth.controller.js";

const router = Router();

// Route -> Validation Middleware -> Controller -> Service
router.post("/login", validate(loginSchema), loginController);

export default router;`,
    explanation:
      "Routes stay clean and readable — validation runs before the controller, and business logic stays inside auth.service.js.",
  },
  ecosystem: [
    { name: "Zod / Joi", role: "Strict request body & query validation" },
    { name: "Prisma / Mongoose", role: "PostgreSQL, MySQL, or MongoDB ORM/ODM" },
    { name: "Helmet & CORS", role: "HTTP security headers & cross-origin access" },
    { name: "express-rate-limit", role: "Brute-force and DDoS rate protection" },
    { name: "Pino / Winston", role: "Fast structured production logging" },
    { name: "Supertest + Jest/Vitest", role: "Automated HTTP API integration tests" },
  ],
  commonMistakes: [
    {
      mistake: "Writing database queries and business logic directly inside route handlers.",
      fix: "Move logic into *.service.js so it can be reused and unit-tested independently.",
    },
    {
      mistake: "Forgetting to catch rejected async promises (in Express 4), crashing the server.",
      fix: "Wrap async controllers with asyncHandler or upgrade to Express 5 native async handling.",
    },
    {
      mistake: "Trusting req.body directly without schema validation.",
      fix: "Validate req.body, req.params, and req.query with Zod before hitting controllers.",
    },
    {
      mistake: "Running heavy CPU tasks (video encoding, huge loops) on the main event loop.",
      fix: "Offload heavy work to worker threads or background queues like BullMQ/Redis.",
    },
  ],
  milestones: [
    { year: "2010", event: "First released by TJ Holowaychuk as a Sinatra-inspired Node framework." },
    { year: "2014", event: "Express 4 decoupled middlewares into independent npm packages." },
    { year: "2016", event: "Became the foundation of the MERN & MEAN full-stack movement." },
    { year: "2019", event: "Moved under the OpenJS Foundation for neutral community maintenance." },
    { year: "2024+", event: "Express 5 released with native async error forwarding and modern Node support." },
  ],
  whenToUse: [
    "Fast, lightweight REST APIs, BFF (Backend for Frontend) layers, and microservices",
    "Full-stack JS/TS teams pairing directly with React or Next.js frontends",
    "Projects where you want clean 3-layer modular freedom without rigid framework rules",
  ],
  whenNotToUse: [
    "Heavy CPU-bound scientific/ML computing (use Python/FastAPI, Rust, or Go)",
    "Teams that strictly want an all-in-one opinionated framework out of the box (consider NestJS or Laravel)",
  ],
  interviewQA: [
    {
      question: "What is middleware in Express.js?",
      answer:
        "Middleware is a function with access to req, res, and next() that runs during the request-response cycle. It is used for logging, parsing JSON, authentication, validation, and centralized error handling.",
    },
    {
      question: "Why should app.js and server.js be kept in separate files?",
      answer:
        "app.js configures Express middlewares and routes without binding to a network port, while server.js connects the database and calls app.listen(). This lets integration tests import app.js directly with Supertest without port conflicts.",
    },
    {
      question: "How does Express handle errors centrally?",
      answer:
        "By registering a 4-parameter middleware (err, req, res, next) at the very end of app.js. Any error passed to next(err) skips normal routes and lands in this handler.",
    },
    {
      question: "How does Node/Express handle thousands of concurrent requests on a single thread?",
      answer:
        "Through the non-blocking asynchronous Event Loop powered by libuv. While waiting for DB queries or network I/O, the thread stays free to serve other incoming requests.",
    },
  ],
};

export default expressKnowledge;
