# Cavo — Lovable Starter Prompt
### Phase 1 only · Paste this directly into Lovable · Upload all HTML files alongside it

---

## THE PROMPT

Build a SaaS web app called **Cavo** for solo freelance SEO specialists. Use React, Tailwind CSS, and Supabase. Connect Supabase for auth and database. Export code to GitHub on completion.

---

### DESIGN SYSTEM

Reproduce the exact visual design from the uploaded HTML reference files. Do not invent a new design — match what you see in the files pixel for pixel.

Design tokens to use throughout:
- `--navy: #1F3864` — sidebar background, primary headings
- `--coral: #E8503A` — primary action buttons, active nav items, logo accent
- `--coral-light: #F06548` — hover state on coral buttons
- `--coral-bg: #FEF0ED` — coral tint backgrounds
- `--zinc-950: #09090B` — primary text
- `--zinc-600: #52525B` — secondary text
- `--zinc-200: #E4E4E7` — borders and dividers
- `--zinc-50: #FAFAFA` — page background
- `--green: #16A34A` — success states, done badges
- `--amber: #D97706` — warning states, today badges
- `--red: #DC2626` — critical issues, overdue, blocked
- `--blue: #2563EB` — info states, in progress

Font: **Geist** (import from Google Fonts)
Border radius: 8px cards/buttons, 5px inputs/badges, 12px modals
Sidebar width: 224px fixed
Topbar height: 56px fixed

---

### SUPABASE TABLES

Create all tables with Row Level Security (RLS) enabled. Users can only access their own rows.

**users**
- id: UUID (primary key, linked to Supabase Auth)
- full_name: text
- plan: enum ('starter', 'growth', 'pro') — default 'starter'
- addon_packs: integer (0–2) — default 0
- ls_customer_id: text (nullable)
- onboarding_complete: boolean — default false
- created_at: timestamp

**projects**
- id: UUID (primary key)
- user_id: UUID (foreign key → users.id)
- client_name: text
- website_url: text
- client_email: text
- gsc_property: text (nullable)
- ga_property_id: text (nullable)
- google_access_token: text (nullable)
- google_refresh_token: text (nullable)
- google_token_expiry: timestamp (nullable)
- drive_folder_id: text (nullable)
- drive_folder_url: text (nullable)
- target_keywords: jsonb (nullable, array of keyword strings)
- monthly_report_enabled: boolean — default false
- report_send_day: integer — default 1
- last_audit_date: timestamp (nullable)
- created_at: timestamp

**tasks**
- id: UUID (primary key)
- project_id: UUID (foreign key → projects.id)
- user_id: UUID (foreign key → users.id)
- title: text
- status: enum ('todo', 'in_progress', 'blocked', 'done') — default 'todo'
- due_date: date (nullable)
- notes: text (nullable)
- source: enum ('manual', 'audit') — default 'manual'
- audit_issue_ref: text (nullable)
- created_at: timestamp

**reports**
- id: UUID (primary key)
- project_id: UUID (foreign key → projects.id)
- user_id: UUID (foreign key → users.id)
- date_from: date
- date_to: date
- type: enum ('monthly', 'on_demand')
- ai_narrative: text (nullable)
- pdf_url: text (nullable)
- drive_file_id: text (nullable)
- sent_to_client: boolean — default false
- sent_at: timestamp (nullable)
- delivery_status: enum ('not_sent', 'delivered', 'opened', 'bounced') — default 'not_sent'
- resend_message_id: text (nullable)
- created_at: timestamp

**ai_conversations**
- id: UUID (primary key)
- project_id: UUID (foreign key → projects.id)
- user_id: UUID (foreign key → users.id)
- messages: jsonb (array of {role: 'user'|'assistant', content: string})
- created_at: timestamp
- updated_at: timestamp

---

### PLAN LIMITS LOGIC

Enforce these project limits based on users.plan + users.addon_packs:
- starter: 3 projects + (addon_packs × 5)
- growth: 7 projects + (addon_packs × 5)
- pro: 11 projects + (addon_packs × 5)

When a user tries to create a project beyond their limit, show an upgrade prompt modal linking to /settings?tab=billing.

---

### AUTH

**Login / Signup screen** (unauthenticated, no sidebar, reference: cavo_login.html)
- Email + password fields via Supabase Auth
- "Sign in with Google" button (placeholder for now — show button, no OAuth connected yet)
- Toggle between login and signup
- Forgot password link (Supabase sends reset email)
- Routing: if onboarding_complete = false → redirect to /onboarding. If true → redirect to /dashboard

---

### ONBOARDING FLOW

4-step flow shown once to new users. Clean full-page layout, no sidebar. Progress indicator at top.

**Step 1 — Welcome**
- Static screen with Cavo logo, brief 2-sentence description of what the tool does
- CTA button: "Get started →"
- No data saved

**Step 2 — Create first project**
- Form: Client name (required), Website URL (required), Client email (required)
- On submit: insert row into projects table with user_id from auth session
- CTA: "Create project →"

**Step 3 — Connect Google Account**
- Placeholder button: "Connect Google Account" (styled in coral, not functional yet — Phase 2)
- Explanatory text: "This connects Google Search Console, Analytics, and Drive in one click"
- Skip link: "I'll do this later" — advances to Step 4 without connecting

**Step 4 — Select properties**
- Two placeholder dropdowns: "Select GSC property" and "Select GA4 property" (not functional — Phase 2)
- Skip / Continue button
- On submit: set onboarding_complete = true on users table, redirect to /dashboard

---

### SIDEBAR (persistent on all authenticated screens)

Reference file: cavo_dashboard.html — left panel

- Cavo logo at top (navy sidebar, "cavo" in white with coral "o")
- Nav items with icons: Dashboard, Projects (links to last viewed project), Reports (badge: reports sent this month), Tasks (badge: total open tasks across all projects)
- Settings nav item at bottom
- Plan widget above user widget: shows plan name + "X of Y projects used" + progress bar
- User widget at very bottom: name, email, click opens Settings > Account
- Active nav item highlighted in coral

---

### PAGES TO BUILD IN PHASE 1

**1. Dashboard** — reference: cavo_dashboard.html

- Grid of project cards (2 columns desktop, 1 column mobile)
- Each card shows: client name, website URL, coloured left accent stripe (assign a colour per project, consistent), GSC connected dot (green/grey), GA connected dot (green/grey), last audit badge ("Audited X days ago" or "Not audited"), open task count, next report date if monthly_report_enabled = true
- Card buttons: "Open project" (→ /project/[id]), "Run Audit" (placeholder — show loading state only), "Generate Report" (→ /report-flow/[id])
- Empty state: prompt to create first project with a CTA button
- Two summary panels below cards: Open Tasks (list of 5 most urgent tasks across all clients, sorted by due_date ASC) and Recent Reports (last 5 reports across all clients)
- Top bar: "X of Y projects" usage indicator

**2. Project View** — reference: cavo_project.html

9 tabs. **Tasks tab is fully functional (CRUD). All other tabs are placeholders showing the correct UI shell with empty/mock states.**

Tabs:
- Overview: placeholder with correct layout (metric cards, sparkline area, issues list shell)
- GSC Data: placeholder with correct table/chart layout, "Connect Google to see data" message
- GA4 Data: placeholder with correct layout, same message
- Keywords: placeholder with keyword input field (non-functional) and empty table
- Audit: placeholder with severity group layout (Critical / Warning / Info), "Run Audit to see results" message
- **Tasks: FULLY FUNCTIONAL** — table of tasks with title, status badge (todo/in_progress/blocked/done), due date, notes preview. Create task button opens modal (title, status, due_date, notes, source=manual). Edit task inline or via modal. Delete task. Filter by status. Tasks sorted by due_date ASC, overdue highlighted.
- AI Assistant: placeholder chat UI shell with message input, "Connect integrations to use AI Assistant" message
- Reports: placeholder table with report rows (date range, type, status badge, action buttons greyed out)
- Drive: placeholder with "Connect Google Drive to see files" message

**3. Global Tasks Page** — reference: cavo_tasks.html

- Tasks grouped by status: Blocked, In Progress, To Do, Done — each group as a separate section
- Table per group: client name (with colour dot), task title, due date badge, notes preview
- Click on a task row opens a slide-in side panel showing full task details + notes (editable)
- Create task button (opens modal, user selects which project)
- All CRUD operations functional (same as Tasks tab in Project View)

**4. Reports Page** — reference: (global reports list)

- Table of all reports across all projects: project name (with colour dot), date range, type, delivery status badge, generated date
- Filter by project dropdown
- Action buttons greyed out with tooltip "Coming in next phase"
- Empty state: "No reports generated yet"

**5. Settings Page** — reference: cavo_settings.html

4 tabs:

- **Account**: full_name field (editable, saves to users table), email (read-only from auth), change password link (triggers Supabase reset email), delete account button (confirmation modal — deletes user data and auth account)
- **Billing**: current plan card showing plan name + project limit. Three plan cards (Starter €34/mo, Growth €57/mo, Pro €89/mo) with features listed. "Upgrade" buttons are placeholders — show a "Coming soon" tooltip (Lemon Squeezy connected in Phase 4). Add-on pack section (placeholder).
- **Integrations**: Google account connection status per project (list of projects, each showing Connected/Not connected). "Connect" buttons are placeholders.
- **Notifications**: toggle switches for "Monthly report reminder", "Audit complete notification", "Task due date reminder" — save preferences to a notifications_preferences JSONB column on users table (add this column).

**6. 404 Page** — reference: cavo_404.html

- Match the design in the reference file exactly

---

### WHAT IS PLACEHOLDER vs FUNCTIONAL IN PHASE 1

**Functional (build these properly):**
- Auth (email/password login, signup, password reset, logout)
- Onboarding flow (4 steps, saves to Supabase)
- Project CRUD (create, view, edit name/URL/email, delete with confirmation)
- Tasks CRUD everywhere (create, edit, delete, status change, due dates)
- Plan limit enforcement (block project creation at limit, show upgrade prompt)
- Settings Account tab (edit name, change password, delete account)
- All navigation and routing

**Placeholder (correct UI shell, no live data, no API calls):**
- Google OAuth button (show it, no connection)
- GSC / GA4 data tabs (show layout with empty state message)
- Keywords tab (show UI, no DataForSEO calls)
- Audit tab (show layout, no Apify calls)
- AI Assistant tab (show chat UI, no Claude calls)
- Report generation (show report list, greyed out actions)
- Drive tab (show layout, empty state)
- Billing upgrade buttons (show plans, placeholder CTAs)
- Run Audit button on dashboard cards (show loading state only, no actual call)

---

### ROUTING STRUCTURE

- `/` → redirect to `/login`
- `/login` → Login/Signup screen
- `/onboarding` → Onboarding flow (redirect to `/dashboard` if onboarding_complete = true)
- `/dashboard` → Dashboard (requires auth)
- `/project/[id]` → Project View (requires auth, requires ownership)
- `/project/[id]?tab=tasks` → Project View with Tasks tab active
- `/tasks` → Global Tasks page (requires auth)
- `/reports` → Global Reports page (requires auth)
- `/settings` → Settings page (requires auth)
- `/settings?tab=billing` → Settings with Billing tab active
- `*` → 404 page

---

### IMPORTANT NOTES FOR LOVABLE

- All API integrations (Google, Claude, DataForSEO, Apify, Lemon Squeezy, Resend) are built in Cursor in later phases. Do NOT attempt to add any of these in Phase 1.
- Match the HTML reference files exactly for layout, colours, spacing, and component style. The HTML files are the source of truth for design.
- Enable RLS on every Supabase table — users must never see each other's data.
- The app is responsive — sidebar collapses on mobile.
- Use Geist font throughout (import from Google Fonts).
- Connect code to GitHub repository on export.
