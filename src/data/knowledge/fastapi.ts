import type { StackKnowledge } from "@/types/architecture";

export const fastapiKnowledge: StackKnowledge = {
  createdBy: "Sebastián Ramírez (tiangolo)",
  firstReleased: "December 2018",
  language: "Python 3.8+",
  usedBy: [
    "Uber",
    "Netflix",
    "Microsoft",
    "OpenAI Ecosystem",
    "Hugging Face",
    "Explosion AI",
  ],
  originTitle: "Why FastAPI Was Created",
  originStory:
    "For years, Python backend teams faced a frustrating trade-off: Flask and Django were synchronous WSGI frameworks that required manual request validation and separate OpenAPI documentation, while high-throughput async APIs forced teams to rewrite services in Node.js or Go. In December 2018, Sebastián Ramírez combined Starlette (high-speed async ASGI) with Pydantic (type-hint validation) to create FastAPI — giving Python Node/Go-level speed with unmatched developer ergonomics.",
  problemBefore:
    "Developers had to write manual type-checking code for every JSON field, keep Swagger docs updated by hand (leading to drift), and suffered from blocking synchronous I/O under concurrent load.",
  howItSolved:
    "FastAPI uses standard Python type annotations to validate requests, convert types, serialize JSON responses, and auto-generate interactive Swagger (/docs) UI — all running on async ASGI.",
  coreConcepts: [
    {
      title: "Pydantic Schemas & Type Hints",
      summary:
        "Define request and response shapes once using Python classes; FastAPI automatically validates incoming payloads and rejects bad data with clear 422 errors.",
      analogy:
        "Like a smart form bouncer that checks every field's exact format before letting it enter your code.",
    },
    {
      title: "Async / Await on ASGI",
      summary:
        "Built on Starlette and served by Uvicorn, async def endpoints pause cleanly during database or external API calls so other requests run concurrently.",
      analogy:
        "Like a barista taking the next customer's order while the espresso machine brews.",
    },
    {
      title: "Dependency Injection (Depends)",
      summary:
        "Share database sessions, JWT user lookup, pagination params, and role guards across endpoints using clean composable Depends() functions.",
      analogy:
        "Like plugging reusable tools into any route without repeating setup code.",
    },
    {
      title: "Automatic OpenAPI & Swagger Docs",
      summary:
        "Every route, parameter, and Pydantic model automatically builds live interactive documentation at /docs and /redoc — always 100% synced with code.",
      analogy:
        "A self-updating user manual that writes itself while you code.",
    },
  ],
  realWorldExampleTitle:
    "Real-World Example: An AI Chat or ML Prediction Endpoint",
  realWorldExample:
    "When a React frontend sends a user prompt to an AI service, FastAPI validates the JSON payload via Pydantic, injects the authenticated user via Depends(), awaits the LLM or ML model call asynchronously without blocking other users, and serves live testable docs at /docs for frontend teammates.",
  codeExample: {
    title: "Typed FastAPI Router with Pydantic Validation",
    filename: "app/modules/auth/router.py",
    code: `from fastapi import APIRouter, Depends
from app.modules.auth.schemas import LoginRequest, TokenResponse
from app.modules.auth.service import authenticate_user

router = APIRouter(prefix="/auth", tags=["Auth"])

@router.post("/login", response_model=TokenResponse)
async def login(payload: LoginRequest):
    return await authenticate_user(payload.email, payload.password)`,
    explanation:
      "Python type hints handle input validation, response filtering, and Swagger documentation automatically.",
  },
  ecosystem: [
    { name: "Pydantic v2", role: "Rust-powered data validation & settings" },
    { name: "SQLAlchemy 2.0 + Alembic", role: "Async ORM and database migrations" },
    { name: "Uvicorn / Gunicorn", role: "High-performance ASGI production server" },
    { name: "HTTPX", role: "Async HTTP client & FastAPI test client" },
    { name: "Celery / ARQ / Redis", role: "Background jobs and task queues" },
    { name: "Pytest", role: "Clean async unit and endpoint testing" },
  ],
  commonMistakes: [
    {
      mistake: "Calling blocking synchronous DB libraries inside an async def route.",
      fix: "Use async drivers (asyncpg, Motor, httpx) inside async def, or use plain def so FastAPI runs it in a threadpool.",
    },
    {
      mistake: "Returning raw SQLAlchemy ORM models directly without a response_model.",
      fix: "Always define Pydantic response schemas so sensitive fields (like password_hash) never leak.",
    },
    {
      mistake: "Putting all routes, models, and logic into one giant main.py.",
      fix: "Split cleanly into app/modules/<feature>/{router,schemas,service,models}.py.",
    },
    {
      mistake: "Hardcoding secrets instead of using pydantic-settings.",
      fix: "Load and validate all .env variables via BaseSettings in app/core/config.py.",
    },
  ],
  milestones: [
    { year: "2018", event: "First open-source release by Sebastián Ramírez." },
    { year: "2020", event: "Exploded in popularity among ML/data and microservice teams." },
    { year: "2023", event: "Pydantic v2 (Rust core) boosted validation performance up to 20x." },
    { year: "2024", event: "FastAPI CLI (fastapi dev / run) simplified local and Docker workflows." },
    { year: "2025+", event: "De-facto standard Python framework for AI agents, LLM gateways, and async APIs." },
  ],
  whenToUse: [
    "AI, Machine Learning, LLM gateways, and data-science Python backends",
    "High-concurrency REST microservices needing automatic Swagger/OpenAPI docs",
    "Teams wanting rapid Python development with strict runtime type safety",
  ],
  whenNotToUse: [
    "Traditional server-rendered HTML websites needing a built-in admin panel (Django fits better)",
    "Teams with zero Python experience already standardized on Node.js or Java",
  ],
  interviewQA: [
    {
      question: "Why is FastAPI faster than traditional Flask or Django?",
      answer:
        "FastAPI runs on ASGI (Starlette + Uvicorn) with native async/await concurrency and uses Pydantic v2 (written in Rust) for blazing-fast validation and serialization.",
    },
    {
      question: "What happens if you use def vs. async def in a FastAPI route?",
      answer:
        "async def runs directly on the main async event loop (best for non-blocking async I/O), whereas a standard def route is automatically executed in a background threadpool so blocking code won't freeze the event loop.",
    },
    {
      question: "How does Dependency Injection work in FastAPI?",
      answer:
        "Using Depends(func) in route parameters, FastAPI automatically executes shared functions (such as getting a DB session or verifying a JWT token), caches them per request, and cleans up resources via yield.",
    },
    {
      question: "How does FastAPI generate Swagger UI automatically?",
      answer:
        "It inspects route paths, HTTP methods, and Pydantic type annotations to build a standard OpenAPI 3 schema and renders interactive Swagger UI at /docs.",
    },
  ],
};

export default fastapiKnowledge;
