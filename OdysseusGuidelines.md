# Smart Classroom System — Build Guidelines
### Comprehensive Workflow + Tech Stack Specification (for Antigravity / AI build agent)

---

## 1. Purpose of This Document

This document merges two prior deliverables into one build-ready spec:

1. **The workflow** — how a user moves through the system (Login → Teacher's Slot / Timetable, or Login → Syllabus Setting), depending on curriculum type.
2. **The tech stack mapping** — which technology from the three reviewed literature papers (P1 CampusSmart, P2 Sports Dance, P3 LMSOPT) powers each feature.
3. **Transformer integration (§4.1–4.2)** — high-priority drop-in upgrades of the RNN/LSTM components to transformer architectures, plus one net-new transformer-based capability for syllabus sequencing.

The goal is a single reference an AI build agent (e.g., Antigravity) can use to scaffold the actual website: screens, data flow, and which engine/library sits behind each interaction.

---

## 2. System Architecture Overview

```
        ┌───────────────────────────────────────┐
        │   1. Landing Page — "Odysseus"          │
        │   Full black, elegant background         │
        │   Huge "Odysseus" wordmark                │
        │   Role select: [ Student ]  [ Teacher — idle/disabled ] │
        └───────────────────┬───────────────────┘
                             │ Student clicked
                             ▼
        ┌───────────────────────────────────────┐
        │   2. Student Sign-In Page                │
        │   Same black bg + Odysseus wordmark       │
        │   Institutional email + credential fields │
        └───────────────────┬───────────────────┘
                             │ authorized
                             ▼
        ┌───────────────────────────────────────────────────┐
        │   3. Main Page — Odysseus pinned top-left, black theme │
        │   ┌──────────────────────┬──────────────────────┐   │
        │   │  Credit-based:        │  Non-credit:          │   │
        │   │  2-PANE layout        │  Syllabus / Hour-     │   │
        │   │  Left: teacher        │  Distribution page    │   │
        │   │  gradient cards       │  (§3.4)               │   │
        │   │  Right: blank         │                        │   │
        │   │  timetable grid       │                        │   │
        │   └──────────────────────┴──────────────────────┘   │
        │   Which branch a student lands on is set by faculty/  │
        │   admin config, not chosen by the student.            │
        └───────────────────────────────────────────────────┘
```

**Backend engine layer** (shared across both paths): constraint solver + forecasting + rule scoring, sitting behind every screen listed above as an API layer, not a visible screen itself.

**Teacher role:** the Teacher button on the Landing Page is visually present but non-functional for now (disabled/greyed, no route wired) — build it as a stub so the button exists in the UI without needing the teacher-side flow yet.

---

## 3. Screen-by-Screen Specification

### 3.1 Landing Page — "Odysseus" Splash + Role Select

| Aspect | Detail |
|---|---|
| **Purpose** | First screen anyone sees; establishes brand identity and routes into Student vs. Teacher paths |
| **Visual theme** | Full black background (near-black `#0A0A0A` — see Design System Instructions §6 for the exact exception this carves out from the grayscale rule). "Odysseus" wordmark set huge, centered, Times New Roman, generous letter-spacing for an elegant/editorial feel — this is the one place on the site where type size is allowed to dominate the whole viewport |
| **UI elements** | Wordmark; below it, two role buttons: **Student** (active) and **Teacher** (visibly present but disabled/greyed, e.g. with a "coming soon" tooltip) |
| **Interaction** | Click **Student** → navigate to Sign-In Page (§3.2). **Teacher** button is inert for now — no route, just a disabled state |
| **Primary tech** | Static React route, no backend call needed on this screen |
| **Data needed** | None (no user state yet) |

---

### 3.2 Student Sign-In Page

| Aspect | Detail |
|---|---|
| **Purpose** | Authenticate the student before granting access to the timetable system |
| **Visual theme** | Identical shell to the Landing Page — same black background, same Odysseus wordmark treatment — so the transition feels continuous rather than a page swap |
| **UI elements** | Institutional/college email field, password (or OTP) field, Submit button. Optional secondary option: "Continue with Google" restricted to the institution's email domain, per your earlier sign-in note — treat this as an alternate path into the same form, not a replacement for it |
| **Interaction** | Submit → validate credentials → on success, route to Main Page (§3.3); on failure, show inline error, stay on this screen |
| **Primary tech** | Spring Boot auth endpoint (email/password or OTP) + optional OAuth2/Google provider; ReactJS form |
| **Source paper** | P1 – CampusSmart (auth/REST layer) |
| **Data needed** | User table (id, role='student', institutional_email, credential_hash or sso_id, curriculum_type_id) |
| **API** | `POST /api/auth/student/login` → returns JWT/session + `curriculum_type` |

---

### 3.3 Main Page — Credit-Based Curriculum (2-Pane Layout)

**Layout instruction for the build agent:** this page is explicitly **two panes**, not three. If Antigravity's default template scaffolds a three-column shell, override it — remove the third column entirely rather than leaving an empty one.

| Aspect | Detail |
|---|---|
| **Purpose** | Student builds their own weekly timetable by assigning a teacher to each open slot |
| **App shell** | "Odysseus" wordmark pinned top-left (smaller than the landing-page treatment, but same typeface/theme), black elegant background persists as the page chrome around both panes |
| **Right pane — Timetable grid** | Days as columns, hours as rows, all cells blank/empty initially, each cell independently clickable |
| **Left pane — Teacher gradient cards** | Rectangular cards laid out in a multi-column grid ("column-wise"), each with a distinct color gradient assigned per teacher (e.g., Von Neumann = pink gradient) — this gradient is that teacher's persistent visual identity across the whole page |

#### Teacher card contents (left pane)

| Field | Detail |
|---|---|
| Teacher name | e.g. "Von Neumann" |
| Preference rate | e.g. "90%" — soft-constraint score (Drools) |
| Bookings used | e.g. "63/65" — hard capacity of **65 seats per teacher per slot**; show remaining seats prominently as it nears full (e.g. "2 seats left") |
| Location | Room number assigned by that teacher, e.g. "Room 1403" |

#### Assignment interaction (2-step, confirmed against your example)

1. **Click an empty cell** on the right-pane grid (e.g. Monday, 1st hour) → that cell becomes the "active slot" (visibly highlighted); the left pane immediately filters to show only teachers with availability at that exact day + hour
2. **Click a teacher card** on the left pane (e.g. the pink Von Neumann card) → commits the assignment: the right-pane cell fills with the teacher's name and adopts that teacher's gradient (the Monday/1st-hour cell turns pink, labeled "Von Neumann"), the active-slot highlight clears, and that teacher's booked count increments toward 65
3. Repeat across the week's remaining slots
4. **Submit** → finalizes the full timetable in one action

**Capacity enforcement:** once a teacher's count for a given day+hour reaches 65/65, that teacher's card should grey out / become unselectable for that specific slot (they may still be selectable at other hours where they have room).

| Aspect | Detail |
|---|---|
| **Primary tech (left pane data)** | OptaPlanner (CSP + GA) for availability/capacity, Drools for preference rate — same engine as before, now scoped per day+hour instead of per day only |
| **Primary tech (assignment write)** | OptaPlanner CSP conflict-free generator — write-time validation against the 65-seat cap and against the student's own schedule (no double-booking themselves) |
| **Capacity/availability sizing** | Demand forecasting (P3 – LMSOPT). **Upgrade path:** LSTM → Temporal Fusion Transformer / Informer (§4.1.1) |
| **Data needed** | TeacherSlotAvailability (teacher_id, day, hour, room, preference_rate, capacity=65, booked_count, gradient_color_id); StudentTimetable (student_id, day, hour, teacher_id, status) |
| **API** | `GET /api/teachers/available?day=Monday&hour=1` → filtered list with `{teacher_id, name, preference_rate, booked_count, capacity, location, gradient_color_id}`<br>`POST /api/timetable/assign` `{student_id, day, hour, teacher_id}` → validates capacity + conflicts, increments booked_count, returns the updated cell<br>`POST /api/timetable/submit` `{student_id}` → finalizes the week |

**Open items to confirm before build:**
- Does each cell-assignment save immediately (so Submit is just a final lock/confirmation), or does nothing persist until Submit is pressed? The description implies immediate per-cell commits (since booked counts update live as "63/65" during browsing), with Submit as a final confirmation step — worth confirming this reading is correct.
- Must the student click the empty cell *before* the teacher card, or should the reverse order (teacher first, then cell) also work? Building both directions is more forgiving but adds complexity — flag as a scope decision.
- Gradient assignment: is each teacher's gradient fixed globally (set once, e.g. by admin/faculty), or could two teachers ever be assigned visually similar gradients that are hard to tell apart at a glance? Worth defining a fixed, pre-approved gradient palette (see Design System Instructions §6) rather than generating gradients dynamically.

---

### 3.4 Main Page — Non-Credit-Based Curriculum (Syllabus / Hour-Distribution)

| Aspect | Detail |
|---|---|
| **Purpose** | Predefined set of classes assigned by teachers ahead of time; students don't build their own schedule here the way they do on the credit-based path |
| **Distribution model** | Total distribution stated as **40 hours per day** in your description — this is very likely meant as **40 hours per week** (a 40-hour single day isn't physically schedulable); flagged in §6 as a figure to confirm before building the hour-distribution logic |
| **Syllabus splitter** | Each hour within the total distribution can be altered based on a "syllabus splitter" — a tool given to all teachers in advance that breaks the syllabus into hour-sized units. Treat this as an input artifact teachers configure before the student ever sees the page (extends the existing Syllabus Setting spec from §3.3 in the earlier draft — the CP/GA sequencing engine consumes the syllabus-splitter output as its topic list) |
| **Primary tech** | Constraint Programming (CP) for sequencing/hour-slot feasibility, GA + Tabu Search for refinement — same as originally specified |
| **Prerequisite auto-detection** | Transformer-based NLP model (§4.2.1) still applies here, now operating on the syllabus-splitter's hour-tagged topics |
| **Entry point** | Same Landing → Sign-In flow (§3.1–3.2) as the credit-based path; branch is determined by the student's assigned curriculum_type after login, same as before |
| **Data needed** | Syllabus table (course_id, topic_id, sequence_order, prerequisite_topic_id, hour_allocation, materials_url, topic_description); SyllabusSplitter table (teacher_id, course_id, hour_index, topic_id) |
| **API** | `POST /api/syllabus/topic`, `PUT /api/syllabus/reorder`, `POST /api/syllabus/suggest-sequence` (transformer-backed), `GET /api/syllabus/hour-distribution?course_id=` |

---

## 4. Backend Engine Layer (Not a Screen — Shared Services)

| Service | Tech | Powers |
|---|---|---|
| **Demand Forecasting** | LSTM baseline → **Temporal Fusion Transformer / Informer (upgrade, §4.1)** (P3) | Realistic capacity data feeding both the Teacher's Slot panel and syllabus scheduling |
| **Draft Schedule Generation** | RNN baseline → **Transformer encoder (upgrade, §4.1)** (P2) | First-pass timetable sketch from historical patterns, before RL adaptation |
| **Conflict-Free Scheduling Core** | OptaPlanner CSP + GA (P1) | Hard-constraint enforcement across all slot writes |
| **Preference/Soft-Rule Scoring** | Drools (P1) | Preference Rate values, ranking candidate assignments |
| **Real-Time Re-Optimization** | RL — policy gradient (P2) | Incremental re-solve on faculty leave, room change, elective change — no full recompute |
| **Well-Being / Load Balancing** | Wearables data + RL (P2) | Penalizes back-to-back high-intensity sessions; feeds cognitive-load constraint |
| **Lesson Plan Sequencing** | GA + Tabu Search (P3) | Syllabus topic-order refinement |
| **Syllabus Prerequisite Detection** | **Transformer NLP model (new, §4.2)** | Auto-suggests topic sequence/prerequisites from topic descriptions, feeding the CP solver |
| **Data Persistence** | PostgreSQL / MySQL (P1 & P3) | All tables above |
| **Scalable Service Architecture** | Microservices, API Gateway, Kubernetes, Redis (P3) | Once modules need independent scaling |

---

## 4.1 Transformer Integration — High Priority

These two are drop-in replacements for existing RNN/LSTM components already in the literature review — same input/output contract, stronger architecture underneath. Low integration risk, strong academic precedent.

### 4.1.1 Demand Forecasting: LSTM → Temporal Fusion Transformer / Informer

| Aspect | Detail |
|---|---|
| **Replaces** | LSTM demand forecasting (P3 – LMSOPT) |
| **Model choice** | Temporal Fusion Transformer (TFT) or Informer — both purpose-built for long-sequence, multi-seasonal time-series forecasting |
| **Why it's an upgrade** | Enrollment history spans multiple years with semester-cycle and elective-popularity seasonality; transformers generally capture these longer-range dependencies better than LSTM |
| **Where it plugs in** | Same forecasting service boundary — feeds the Teacher's Slot panel's capacity sizing and syllabus scheduling (§3.3, §4) |
| **Interface impact** | None externally — same forecast output contract (`predicted_demand` per course/section/term); only the model behind `GET /api/forecast/demand` changes |
| **Target metric** | Same MAPE ≤ 5% target already stated in your deliverables |

### 4.1.2 Draft Schedule Generation: RNN → Transformer Encoder

| Aspect | Detail |
|---|---|
| **Replaces** | RNN sequential pattern learning (P2 – Sports Dance) |
| **Model choice** | Transformer encoder with self-attention over past schedules |
| **Why it's an upgrade** | Captures sparse, long-range patterns an RNN tends to miss (e.g., a teacher consistently avoiding Friday afternoons even if that signal only appears a few times per semester) |
| **Where it plugs in** | Sits immediately before the RL re-optimization stage — produces the first-pass draft that RL then nudges (§4, Real-Time Re-Optimization row) |
| **Interface impact** | None externally — same draft-schedule output handed to the RL stage |

---

## 4.2 Transformer Integration — Medium Priority

### 4.2.1 Syllabus Sequencing: Transformer-Based Prerequisite Detection (New Capability)

| Aspect | Detail |
|---|---|
| **Adds to** | Syllabus / Hour-Distribution page (§3.4) — non-credit curriculum path |
| **Model choice** | Transformer-based NLP model (e.g., a sentence-transformer or fine-tuned encoder) reading topic descriptions |
| **What it does** | Auto-suggests a sequence order and flags missing prerequisites directly from topic text — e.g., inferring "Inheritance" should follow "Classes and Objects" without a human manually wiring the dependency graph |
| **Why it's worth building (not just swapping)** | This is net-new, not a replacement — it reduces manual syllabus-setup effort and gives the CP solver better-quality constraints as input, directly strengthening the weakest-specified part of the original workflow (§3.3) |
| **New data field required** | `topic_description` (free text) added to the Syllabus table |
| **New API** | `POST /api/syllabus/suggest-sequence` `{course_id}` → returns suggested `sequence_order` + flagged missing prerequisites, which a human then confirms before the CP solver commits to it |
| **Build dependency** | Needs the Syllabus/Hour-Distribution CRUD (build step 8) in place first — this is an enhancement layer on top of it, not a prerequisite for it |

---

## 5. Recommended Build Order (for Antigravity)

1. **Landing Page** — Odysseus splash, role select (Student active, Teacher stub/disabled)
2. **Student Sign-In Page** — email/credential form, auth wiring, JWT
3. **Data layer** — Postgres/MySQL schema: User, Teacher, Room, TeacherSlotAvailability, StudentTimetable, Syllabus, SyllabusSplitter
4. **Teacher gradient cards (left pane, read-only first)** — static availability list, fixed gradient palette, before wiring the solver
5. **Student timetable grid (right pane, UI only)** — blank grid rendering, cell click → active-slot state, no persistence yet
6. **Wire the 2-step assignment flow** — cell click → filter left pane by day+hour → teacher card click → write API (basic validation only, no solver yet)
7. **Integrate OptaPlanner + Drools** — real hard/soft constraint + 65-seat capacity checking on write
8. **Non-credit path: Syllabus/Hour-Distribution page** — CRUD + CP sequencing validation + syllabus-splitter ingestion
9. **Forecasting layer** — build with LSTM baseline first, then swap in **Temporal Fusion Transformer / Informer** (§4.1.1) once the baseline pipeline is validated; feeds realistic availability numbers into steps 4–6
10. **Draft schedule generator** — build with RNN baseline, then swap in **Transformer encoder** (§4.1.2) — precedes step 11
11. **Real-time re-optimization (RL)** — disruption handling; consumes the draft from step 10
12. **Syllabus prerequisite auto-detection (Transformer NLP, §4.2.1)** — enhancement layer on top of step 8; not a blocker for core functionality
13. **Well-being layer (wearables/HRV)** — optional/advanced, add once core flow is stable
14. **Scale-out (microservices/K8s/Redis)** — only once functionality is proven; not needed for MVP

---

## 6. Known Gaps / Assumptions to Resolve With Your Team

- **Teacher role scope**: currently a disabled stub on the Landing Page — confirm whether teacher-side screens (setting their own slot/location/preference rate) are in scope for this phase or a later one; right now the spec assumes faculty populate TeacherSlotAvailability through some other means not yet designed.
- **Real-time lock behavior** on the student timetable is now more concrete (65-seat cap per teacher per slot, decremented live) — but confirm whether a cell-assignment commits immediately on teacher-card click, or only on the final Submit (see §3.3 open items).
- **40 hours/day vs. 40 hours/week** (§3.4) — almost certainly a per-week figure; confirm before building the hour-distribution/syllabus-splitter logic, since a 40-hour day isn't schedulable as written.
- **Google OAuth vs. email/password**: your instructions mention both a Google/third-party sign-in option and a direct institutional-email-and-password form — spec currently treats Google as an optional secondary path alongside the primary form; confirm this is the intended relationship rather than an either/or choice.
- **Gradient palette governance**: confirm whether teacher gradients are assigned once by an admin from a fixed, pre-approved palette (recommended, avoids visually similar colors) or generated dynamically per teacher.
- **Wearable data integration (HRV/GPS)** — P2's well-being layer assumes external device data; confirm whether this is in scope for the initial build or a later phase.

---

## 7. Quick-Reference: Feature → Tech → Paper

| Feature | Tech | Paper |
|---|---|---|
| Landing page role select | Static React route (Student active, Teacher stub) | — |
| Student sign-in (email/OAuth) | Spring Boot + React, optional Google OAuth2 | P1 |
| Teacher gradient card list (day+hour filtered) | OptaPlanner (CSP+GA) | P1 |
| Preference Rate | Drools | P1 |
| Bookings used / 65 seats / Location | OptaPlanner hard constraints | P1 |
| 2-step slot assignment write | OptaPlanner conflict-free write | P1 |
| Slot capacity sizing | LSTM → **Transformer (TFT/Informer)** *(high-priority upgrade)* | P3 |
| Draft schedule generation | RNN → **Transformer encoder** *(high-priority upgrade)* | P2 |
| Real-time re-optimization | RL (policy gradient) | P2 |
| Syllabus setting / sequencing | Constraint Programming | P3 |
| Syllabus prerequisite auto-detection | **Transformer NLP model** *(medium-priority, new)* | — (new capability) |
| Lesson plan refinement | GA + Tabu Search | P3 |
| Well-being / load balancing | Wearables + RL | P2 |
| Data storage | PostgreSQL/MySQL | P1 & P3 |
| Scalability | Microservices/K8s/Redis | P3 |

**Priority key:** High = drop-in replacement of existing RNN/LSTM component, low integration risk. Medium = net-new capability, strengthens the weakest-specified part of the original workflow (syllabus sequencing).