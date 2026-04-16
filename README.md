# SecurePatch Manager

A production-ready web application for managing security patches in mission-critical government systems. Built as a university software engineering project demonstrating a real-world patch management workflow.

---

## Features

- **Dashboard** — System overview with per-system patch counts and a recent patches table
- **Patch Workflow** — Full lifecycle: Add → Approve (Admin) → Apply (Operator)
- **Role-Based Actions** — Admin, Operator, Viewer roles with appropriate permissions
- **Filtering** — Filter patches by status, severity, or free-text search
- **Audit Logs** — Complete activity trail for every action
- **Critical Alerts** — Highlighted banners for unresolved critical patches
- **Patch Timeline** — Per-patch visual timeline (Created → Approved → Applied)

---

## Project Structure

```
securepatch-manager/
├── app/
│   ├── api/
│   │   ├── patches/route.ts          # GET all / POST new
│   │   ├── patches/[id]/route.ts     # GET one / PATCH approve|apply
│   │   ├── logs/route.ts             # GET audit logs
│   │   └── systems/route.ts          # GET systems
│   ├── patches/page.tsx              # Patches list
│   ├── patches/[id]/page.tsx         # Patch detail + timeline
│   ├── logs/page.tsx                 # Audit logs
│   ├── page.tsx                      # Dashboard
│   ├── layout.tsx                    # Root layout
│   └── providers.tsx                 # Role context + Navbar
├── components/
│   ├── layout/Navbar.tsx
│   └── ui/  (PatchCard, SystemCard, Badges, FilterBar, StatsBar, AddPatchModal, RoleSelector)
├── lib/
│   ├── store.ts                      # In-memory data + mock data
│   └── utils.ts                      # Helpers
└── types/index.ts                    # TypeScript types
```

---

## How to Run Locally

Prerequisites: Node.js 18.17+

```bash
git clone https://github.com/your-username/securepatch-manager.git
cd securepatch-manager
npm install
npm run dev
# Open http://localhost:3000
```

No database setup required — mock data loads automatically.

---

## Roles

| Role     | Approve | Apply |
|----------|---------|-------|
| Viewer   | No      | No    |
| Admin    | Yes     | No    |
| Operator | No      | Yes   |

Switch roles using the Role switcher in the navbar (demo only, no real auth).

**Lifecycle:** `Pending → [Admin approves] → Approved → [Operator applies] → Applied`

---

## Deploy on Vercel

### Via Vercel CLI

```bash
npm install -g vercel
vercel
```

### Via Vercel Dashboard

1. Push code to GitHub
2. Go to vercel.com → New Project → Import repo
3. Vercel auto-detects Next.js — click Deploy

> Note: In-memory storage resets between serverless invocations. For persistence,
> replace lib/store.ts with Vercel Postgres, Supabase, or PlanetScale.

---

## Tech Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS
- In-memory store (demo)
