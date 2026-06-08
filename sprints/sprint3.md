# Sprint 3: QA, Optimization, and Launch

## Duration
- 2 weeks

## Preconditions
1. Sprint 2 implementation complete and routes are live in preview.
2. Content freeze in effect except blocking launch fixes.
3. Analytics instrumentation available in production-like environment.
4. Case Study 1 source from Sprint 1 remains canonical for QA reference.

## Inputs
1. NFR and release gates from [spec.md](../spec.md).
2. QA checklist and KPI targets from [spec.md](../spec.md).
3. Sprint 1 route map and IA: [sprints/artifacts/sprint1/route-map.md](artifacts/sprint1/route-map.md).
4. Sprint 2 implementation outputs (routes/components/tracking).
5. Content sources:
- [content/pages/home.md](../content/pages/home.md)
- [content/pages/about.md](../content/pages/about.md)
- [content/case-studies/case-study-1.mdx](../content/case-studies/case-study-1.mdx)
- [content/templates/case-study-template.mdx](../content/templates/case-study-template.mdx)

## What Needs To Be Done

### Task Checklist
1. [ ] Run accessibility automated checks and resolve all critical issues.
2. [ ] Run manual keyboard-only walkthrough for each core route: `/`, `/work`, `/work/[slug]`, `/about`, `/contact`, `/resume`, `/404`.
3. [ ] Validate heading hierarchy and semantic structure across all core pages.
4. [ ] Optimize images/loading to meet performance targets.
5. [ ] Execute 3 performance measurement runs and record median values.
6. [ ] Validate metadata on all core pages: title, description, canonical, OG image.
7. [x] Verify case study metadata completeness for Case Study 1, 2, and 3.
8. [x] Re-test analytics events AR-01 through AR-04 in preview/production-like environment.
9. [x] Validate event payload schema fields for each tracked action.
10. [x] Re-test Home CTA, contact channels (email + LinkedIn), and resume download end-to-end.
11. [ ] Complete readiness scoring and confirm no open P0 items.
12. [ ] Publish launch decision note (go/no-go), including remaining risks and owner actions.

### Execution Order
1. [ ] Accessibility pass first (tasks 1 to 3).
2. [ ] Performance pass second (tasks 4 and 5).
3. [ ] SEO/content metadata pass third (tasks 6 and 7).
4. [ ] Analytics + conversion reliability pass fourth (tasks 8 to 10).
5. [ ] Release governance pass last (tasks 11 and 12).

### Stop/Go Rule
1. [ ] If any P0 remains open, release is blocked.
2. [ ] If AR-01 to AR-03 are not firing with required fields, release is blocked.
3. [ ] If accessibility has critical issues, release is blocked.

### Output Paths
1. [ ] Accessibility report saved in `sprints/artifacts/sprint3/qa/accessibility-report.md`.
2. [ ] Performance report saved in `sprints/artifacts/sprint3/qa/performance-report.md`.
3. [ ] SEO and metadata validation notes saved in `sprints/artifacts/sprint3/qa/seo-metadata-report.md`.
4. [x] Analytics validation notes saved in `sprints/artifacts/sprint3/qa/analytics-validation.md`.
5. [x] Route-by-route QA checklist saved in `sprints/artifacts/sprint3/qa/route-checklist.md`.
6. [ ] Release checklist and go/no-go note saved in `sprints/artifacts/sprint3/release/go-no-go.md`.

### Verification Evidence
1. [ ] Accessibility scan output plus manual keyboard test notes linked in report.
2. [ ] Lighthouse and CWV evidence with median values linked in report.
3. [x] Event validation captures for AR-01 to AR-04 linked in report.
4. [x] Link-check proof for Home CTA, contact channels, and resume download.
5. [ ] Final P0 status snapshot and readiness score logged in go/no-go note.

### Quality Gate Checklist
1. [ ] NFR-01 pass.
2. [ ] NFR-02 pass.
3. [ ] NFR-03 pass.
4. [ ] NFR-04 pass.
5. [ ] QA checklist from spec completed.
6. [ ] Build validation KPI check completed or remediation plan documented.
7. [x] AR-01 through AR-04 schema validation complete.

## Deliverables
1. Route-by-route QA checklist.
2. Accessibility report.
3. Performance/Lighthouse report.
4. SEO and metadata verification notes.
5. Analytics validation notes.
6. Release checklist and go/no-go decision note.

## Completed This Cycle
1. Responsive screenshot capture completed across mobile/tablet/desktop (18 artifacts).
2. Runtime analytics payload capture completed with full schema validation.
3. Conversion interaction checks completed for Home CTA, contact channels, and resume download.

## Done Criteria
1. All launch-critical quality gates are passed.
2. No open P0 requirements remain.
3. Portfolio is live with verified tracking and working contact paths.
4. Launch decision artifacts are archived and linked.
5. Every output path listed above contains a completed artifact.
