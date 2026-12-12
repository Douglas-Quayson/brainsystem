# GWSQ Product Foundation

**Status:** Discovery baseline  
**Competition:** Gomoa West STEM Quiz (provisional name)  
**Product principle:** A nationwide-scalable competition ecosystem, not only a public website.

## 1. Product Requirements

### Functional scope
- Public CMS, news, resources, past questions, training, gallery, results, innovation, sponsor and contact experiences.
- Secure school onboarding, registration drafts, team/student records, document verification and registration approval.
- Student learning, practice examinations, timed assessments, manual objective review and performance reporting.
- Configurable competition editions, stages, rounds, fixtures, venues, officials and tie-break rules.
- Authoritative, audited scoring, judge approvals, live control-room operations and published historical results.
- Paystack sandbox and production payment contracts, server-side verification, webhooks, reconciliation and receipts.
- Campaign-based audience voting with server-side duplicate protection and configurable publication.
- Role-based portals, notifications, exports, reports, audit logs and CMS workflows.

### Non-functional requirements
- PostgreSQL with Supabase Auth and Storage; RLS policies for protected resources.
- Mobile-first and accessible WCAG-aligned interfaces.
- Server-authoritative business rules and immutable audit records.
- Multi-tenant-ready edition and district boundaries.
- Resilience for live competition disconnections and manual fallback operation.
- Secure payment processing with no card credential storage.
- Ghana Data Protection Act 843 and child-safeguarding review before launch.

### Explicit assumptions
- Next.js, TypeScript, Tailwind and Supabase are the baseline stack.
- Fees, team sizes, stage names, dates, score rules and official contacts remain configuration data.
- Demonstration schools and results are fictional and clearly identified.
- Paystack integration starts in test mode and requires organiser account approval.

## 2. Public Sitemap

- `/` Homepage
- `/about` About, mission, committee, history, rules and FAQs
- `/competition` Overview, stages, rules, eligibility and dates
- `/schools` Searchable public school directory
- `/resources` Resource centre
- `/resources/[id]` Resource details
- `/past-questions` Past-question archive
- `/training` Training calendar and materials
- `/news` News listing
- `/news/[slug]` Article
- `/gallery` Albums and video library
- `/results` Published editions, fixtures and standings
- `/innovation` Project submissions and exhibition
- `/sponsors` Approved partners
- `/contact` Enquiries and support
- `/privacy` `/terms` `/faq`

## 3. Role Permission Matrix

| Capability | Super Admin | Platform Admin | Competition Director | Academic | Finance | School Head/Coordinator | Student | Judge | Quiz Master | Voter |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Manage users/roles | full | full | limited | - | - | - | - | - | - | - |
| Manage editions/stages | full | full | full | limited | - | - | - | - | - | - |
| Approve registrations | full | full | full | - | - | submit only | - | - | - | - |
| Manage payments | full | limited | - | - | full | own only | - | - | - | - |
| Manage confidential questions | full | full | limited | full | - | - | - | - | - | - |
| Operate fixtures/live rounds | full | full | full | limited | - | view | - | assigned | assigned | - |
| Submit/verify scores | full | full | full | - | - | - | - | submit | limited | - |
| Publish results | full | full | full | limited | - | - | - | - | - | - |
| Vote | - | - | - | - | - | - | eligible | eligible | eligible | eligible |
| CMS and news | full | full | limited | limited | - | - | - | - | - | - |

## 4. Core User Journeys

### School registration journey
Public homepage → school registration → account verification → complete profile → competition draft → team and students → consent/document uploads → review → test payment or configured Paystack checkout → server verification → receipt → pending approval → administrator decision → official confirmation.

### Competition journey
Create edition → configure stages/rounds → approve schools/teams → generate fixtures → assign officials → open control room → display question → timer and answer handling → judge submission → duplicate-safe score verification → publish → archive.

### Learning journey
Sign in → view approved resources → choose practice examination → instructions → timed attempt → submit → objective marking → authorised subjective review → published result and explanation.

### Public voting journey
Campaign page → nominee details → eligibility verification → server-issued vote token/account check → confirmation → database uniqueness enforcement → closure → verified publication.

## 5. Database Entity Map

Core groups: identity (users, roles, permissions, user_roles, sessions); organisations (schools, profiles, coordinators, students, teams, team_members); competition (editions, registrations, categories, stages, fixtures, venues, rounds, judges, quiz_masters, score_records, adjustments); academics (questions, options, sets, examinations, attempts, responses); finance (payments, payment_transactions, receipts, refunds); content (resources, categories, training, attendance, announcements, news, media, innovation_projects, sponsors); voting (campaigns, nominees, votes); operations (notifications, enquiries, audit_logs, system_settings).

Use UUID primary keys, edition foreign keys for historical isolation, unique constraints for account, school-edition, team-member and payment-reference combinations, and append-only audit/score history.

## 6. System Architecture

Next.js public and authenticated experiences → server actions/API routes → domain services → Supabase PostgreSQL/Auth/Storage/Realtime. Payment webhooks and provider verification run only on the server. RLS enforces row access and application role checks provide action-level authorisation. Supabase Realtime delivers live competition state, while scoring remains database and server authoritative.

## 7. Screen Inventory

Public: 26 screens. School: 21 screens. Student: 8 screens. Administrator: 30 screens. Competition: 10 screens. Voting: 7 screens. This baseline is a tracking requirement; routes will be implemented and tested rather than marked complete merely because a URL exists.

## 8. Development Roadmap

1. Product foundation and design system.
2. Homepage and clickable school registration journey.
3. School/student/authentication backend.
4. Administration, registration approval and finance test mode.
5. Question bank and practice examinations.
6. Competition editions, fixtures and control room.
7. Judging, verified scores and public results.
8. Voting, CMS, communications and innovation.
9. Reporting, exports and analytics.
10. Security testing, privacy review and deployment readiness.

## 9. Checklist

- [x] Product requirements baseline
- [x] Sitemap
- [x] Permission matrix
- [x] User journeys
- [x] Database entity baseline
- [x] Architecture baseline
- [x] Screen inventory
- [x] Homepage first visual milestone
- [x] Registration journey demonstration
- [x] School dashboard demonstration
- [x] Test payment screen
- [x] Registration confirmation
- [x] Admin approval demonstration
- [x] Optional Supabase account creation and school login
- [x] Competition control-room demonstration
- [x] Judge scoring demonstration
- [x] Audience voting demonstration
- [x] Public results archive demonstration
- [ ] Supabase authentication and persistent data
- [ ] Real Paystack server verification
