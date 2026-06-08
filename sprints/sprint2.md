# Sprint 2: Build Core Experience

## Duration
- 2 weeks

## Preconditions
1. Sprint 1 route map and drafts are available.
2. Case study template is finalized.

## Inputs
1. Functional and analytics requirements in [spec.md](../spec.md).
2. Breakpoint definitions in [spec.md](../spec.md).

## What Needs To Be Done

### Task Checklist
1. [x] Build route structure for Home, Work, Case Study Detail, About, Contact, Resume, and 404.
2. [x] Implement shared layout shell (header, footer, navigation).
3. [x] Implement responsive behavior for mobile/tablet/desktop breakpoints.
4. [x] Publish Case Study 1, Case Study 2, and Case Study 3 from template.
5. [x] Verify each case study includes AI Contribution, Startup Lens, and Scale Lens.
6. [x] Implement analytics events `view_work_click`, `case_study_open`, `contact_click`, `resume_download`.
7. [x] Ensure each analytics event includes required schema fields.
8. [x] Wire and test Home CTA, contact channel links, and resume download.
9. [x] Run smoke test on all routes and fix blocking issues.

### Execution Order
1. [x] Build routes and layout first (tasks 1 and 2).
2. [x] Implement responsive behavior next (task 3).
3. [x] Publish content pages after layout is stable (tasks 4 and 5).
4. [x] Add analytics and conversion wiring after page rendering is complete (tasks 6 to 8).
5. [x] Finish with smoke tests and bug fixes (task 9).

### Output Paths
1. [x] Route/page implementation in app routes folder.
2. [x] Shared UI in components/layout folder.
3. [x] Case study content in content/case-studies folder.
4. [x] Analytics instrumentation in tracking/analytics module.

### Verification Evidence
1. [x] Route test checklist with pass/fail status.
2. [x] Responsive screenshots for mobile/tablet/desktop.
3. [x] Event payload captures for AR-01 to AR-04.
4. [x] Link validation notes for contact and resume actions.

### Analytics Schema Checklist
1. [x] event_name
2. [x] page_path
3. [x] timestamp
4. [x] device_type
5. [x] cta_location where relevant
6. [x] case_study_slug where relevant
7. [x] channel_type where relevant
8. [x] file_version where relevant

## Deliverables
1. Implemented core routes and layout.
2. Three published case study pages.
3. Analytics instrumentation and validation notes.

## Sprint 2 Evidence Files
1. [x] `sprints/artifacts/sprint2/implementation-summary.md`
2. [x] `sprints/artifacts/sprint2/route-smoke-test.md`
3. [x] `sprints/artifacts/sprint2/analytics-validation.md`
4. [x] `sprints/artifacts/sprint2/link-validation.md`
5. [x] `sprints/artifacts/sprint3/qa/responsive-screenshots.md`
6. [x] `sprints/artifacts/sprint3/qa/analytics-events.json`

## Done Criteria
1. FR-01 through FR-08 are implemented.
2. AR-01 through AR-04 are firing with required fields.
3. Core user flows work across all three breakpoint groups.
4. Sprint 3 can focus only on quality hardening and launch checks.
5. No P0 functional work remains open.

## Status
Sprint 2 implementation and runtime verification evidence are complete.
