# Architecture — Surepair

## Design principle
The MVP is a trust workflow system, not a generic freelance marketplace. Optimize for scoped outcomes, escrow control, and delivery telemetry.

## Recommended stack
- Frontend: Next.js or Remix, Tailwind, server-rendered marketing + app shell.
- Backend: Node/TypeScript API or Rails/Laravel for fast workflow CRUD.
- Database: Postgres.
- Auth: Clerk/Auth0/Supabase Auth with role-based access.
- Payments: Stripe Connect for marketplace payments, escrow-like milestone flows, payouts, and tax/KYC handling.
- Messaging: in-app comments + email notifications; avoid replacing project management at launch.
- AI: structured intake assistant, scope generator, acceptance-criteria generator, project-risk classifier.
- Analytics: PostHog/Segment + warehouse-ready event schema.

## Core data model
```text
Account(id, type: buyer|builder|advisor|admin, status)
BusinessProfile(id, account_id, industry, employee_count, systems, monthly_leads)
BuilderProfile(id, account_id, specialties, verification_status, references, sample_test_score)
Project(id, buyer_id, template_id, status, budget, desired_outcome, urgency)
Scope(id, project_id, summary, deliverables, assumptions, exclusions, acceptance_criteria)
Milestone(id, project_id, title, amount, due_date, status, release_status)
Match(id, project_id, builder_id, match_score, admin_status, buyer_status)
PaymentIntent(id, project_id, milestone_id, stripe_object_id, status)
Review(id, project_id, reviewer_id, rating, satisfaction, defects, notes)
TelemetryEvent(id, project_id, event_type, payload, created_at)
AdvisorReferral(id, advisor_id, buyer_id, project_id, fee_status)
```

## Workflow
1. Buyer completes assessment.
2. AI drafts structured scope from template.
3. Admin reviews scope and price band.
4. System recommends vetted builders based on vertical, template success, capacity, and reputation.
5. Buyer funds first milestone.
6. Builder delivers milestone artifacts.
7. Buyer accepts/rejects with rubric.
8. Stripe releases payout.
9. Completion data updates reputation and template benchmarks.

## AI/model strategy
Use AI only where it reduces ambiguity:
- Convert owner language into standardized scope fields.
- Suggest missing questions during intake.
- Draft acceptance criteria in buyer-readable terms.
- Flag risky scopes: missing integrations, unclear owner systems, aggressive deadlines.
- Summarize project updates for buyer dashboards.

Keep humans in the loop for matching, pricing, dispute resolution, and final scope approval until there is enough historical delivery data.

## Observability
Event taxonomy:
- `assessment_started`, `assessment_completed`
- `scope_generated`, `scope_approved`, `scope_rejected`
- `deposit_paid`, `match_sent`, `match_accepted`
- `milestone_started`, `milestone_submitted`, `milestone_released`, `milestone_disputed`
- `project_completed`, `review_submitted`, `monitoring_activated`

Dashboards:
- Marketplace liquidity: buyers, builders, match time.
- Delivery health: slippage, defects, disputes.
- Economics: GMV, take rate, subscription attach, referral fees.
- Template quality: completion, satisfaction, margin by template and vertical.
