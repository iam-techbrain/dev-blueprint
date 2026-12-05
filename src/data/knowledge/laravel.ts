import type { StackKnowledge } from "@/types/architecture";

export const laravelKnowledge: StackKnowledge = {
  createdBy: "Taylor Otwell",
  firstReleased: "June 2011",
  language: "PHP 8+",
  usedBy: ["Pfizer", "BBC", "9GAG", "Invoice Ninja", "Statamic", "Startups Worldwide"],
  originTitle: "Why Laravel Was Created",
  originStory:
    "In 2011, PHP powered the majority of the web, but popular PHP frameworks like CodeIgniter lacked built-in authentication, clean database migrations, and expressive ORM syntax. Many PHP projects degraded into fragile scripts mixing raw SQL and HTML. Taylor Otwell built Laravel to give PHP developers an elegant, expressive, batteries-included framework focused on developer happiness and rapid production delivery.",
  problemBefore:
    "PHP developers either wrote messy unorganized scripts or spent weeks gluing together dozens of incompatible third-party libraries just to get auth, email, queues, and migrations working.",
  howItSolved:
    "Laravel combined clean MVC structure, Eloquent ORM, Artisan CLI, Blade templating, database migrations, background Queues, and Sanctum auth into one cohesive, well-documented ecosystem.",
  coreConcepts: [
    {
      title: "Eloquent ORM & Migrations",
      summary:
        "Version-control database tables with Migrations and query records cleanly using expressive ActiveRecord models (User::with('orders')->get()).",
      analogy:
        "Like talking to your database in clean English sentences instead of wrestling with long raw SQL joins.",
    },
    {
      title: "Artisan CLI",
      summary:
        "Laravel's command-line companion generates controllers, models, migrations, FormRequests, runs tests, and manages cron/queue workers in seconds.",
      analogy:
        "Like a Swiss Army knife that automates repetitive boilerplate with one command.",
    },
    {
      title: "FormRequests & API Resources",
      summary:
        "FormRequest classes isolate validation and authorization rules, while JsonResource classes shape models into clean, predictable API responses.",
      analogy:
        "A dedicated quality inspector on the way in and a clean packaging station on the way out.",
    },
    {
      title: "Queues, Events & Service Container",
      summary:
        "Offload slow work (emails, PDFs, webhooks) to Redis/database Queues and let Laravel's Service Container auto-inject Services and Repositories into controllers.",
      analogy:
        "Like taking an order at the counter immediately while the back kitchen prepares slow items asynchronously.",
    },
  ],
  realWorldExampleTitle:
    "Real-World Example: Launching a Full SaaS Billing App Fast",
  realWorldExample:
    "Suppose a SaaS product needs user signup, email verification, monthly invoices, and payment webhooks. In Laravel, a FormRequest validates signup fields, a UserService creates the account via Eloquent, and a queued Job emails the welcome PDF in the background so the user gets an instant response.",
  codeExample: {
    title: "Thin Laravel Controller with FormRequest & Service",
    filename: "app/Http/Controllers/OrderController.php",
    code: `<?php

namespace App\\Http\\Controllers;

use App\\Http\\Requests\\StoreOrderRequest;
use App\\Http\\Resources\\OrderResource;
use App\\Services\\OrderService;

class OrderController extends Controller
{
    public function __construct(private OrderService $orderService) {}

    public function store(StoreOrderRequest $request): OrderResource
    {
        $order = $this->orderService->create($request->user(), $request->validated());
        return new OrderResource($order);
    }
}`,
    explanation:
      "Validation runs in StoreOrderRequest, business logic lives in OrderService, and OrderResource formats the JSON response.",
  },
  ecosystem: [
    { name: "Laravel Sanctum / Passport", role: "SPA & mobile API token authentication" },
    { name: "Inertia.js", role: "Seamless React/Vue + shadcn/ui monolith bridge" },
    { name: "Laravel Horizon", role: "Beautiful Redis queue dashboard & monitor" },
    { name: "Laravel Reverb", role: "First-party real-time WebSockets server" },
    { name: "Pest PHP", role: "Modern expressive testing framework" },
    { name: "Laravel Forge / Cloud", role: "Zero-downtime server & cloud deployment" },
  ],
  commonMistakes: [
    {
      mistake: "Triggering N+1 database queries inside loops ($order->user->name for 100 orders).",
      fix: "Use eager loading (Order::with('user')->get()) to fetch relationships in 2 queries instead of 101.",
    },
    {
      mistake: "Writing hundreds of lines of validation and business logic inside Controllers.",
      fix: "Extract validation to FormRequests and core logic to dedicated app/Services/ classes.",
    },
    {
      mistake: "Sending emails or calling slow third-party APIs synchronously during web requests.",
      fix: "Dispatch queued Jobs (ShouldQueue) so HTTP responses stay fast.",
    },
    {
      mistake: "Leaving APP_DEBUG=true in production .env files.",
      fix: "Always set APP_DEBUG=false in production so stack traces and secrets are never exposed.",
    },
  ],
  milestones: [
    { year: "2011", event: "Laravel 1 released by Taylor Otwell with built-in auth and routing." },
    { year: "2015", event: "Laravel 5 introduced FormRequests, Scheduler, and modern app structure." },
    { year: "2020", event: "Sanctum, Jetstream, and Inertia.js brought modern React/Vue workflows." },
    { year: "2023", event: "Laravel 10 adopted native PHP 8.1+ strict type declarations." },
    { year: "2024+", event: "Laravel 11 & 12 streamlined bootstrap files and launched Reverb & Laravel Cloud." },
  ],
  whenToUse: [
    "Fast SaaS MVPs, e-commerce backends, CRMs, and business web platforms",
    "Teams wanting auth, ORM, queues, mail, caching, and cron jobs out of the box",
    "Full-stack PHP + React/Inertia.js teams shipping rapidly with small headcount",
  ],
  whenNotToUse: [
    "Python-native AI/ML inference pipelines (prefer FastAPI)",
    "Ultra-low-level systems or high-frequency real-time gaming servers (prefer Go/Rust/C++)",
  ],
  interviewQA: [
    {
      question: "What is the N+1 query problem in Eloquent and how do you fix it?",
      answer:
        "Fetching a list of 50 parent records (1 query) and then accessing a relationship inside a loop runs 50 extra queries. Using eager loading with Model::with('relation')->get() reduces it to just 2 queries.",
    },
    {
      question: "What is the role of FormRequests in Laravel?",
      answer:
        "FormRequests are dedicated classes that handle request authorization and validation before the controller method even executes, keeping controllers short and readable.",
    },
    {
      question: "How does Laravel's Service Container work?",
      answer:
        "It is a powerful Dependency Injection (IoC) container that automatically resolves class dependencies typed in constructors (like OrderService) without manually calling new.",
    },
    {
      question: "When should you use Laravel Sanctum vs. Passport?",
      answer:
        "Use Sanctum for lightweight SPA cookie auth and simple personal API tokens. Use Passport when you need a full OAuth2 server with third-party client grants.",
    },
  ],
};

export default laravelKnowledge;
