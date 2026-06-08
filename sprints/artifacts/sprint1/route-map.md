# Sprint 1 Route Map and IA

## Navigation Labels
1. Home
2. Work
3. About
4. Resume
5. Contact

## Canonical Route Map
1. `/` -> Home
2. `/work` -> Work Index
3. `/work/case-study-1` -> Case Study 1
4. `/work/case-study-2` -> Case Study 2
5. `/work/case-study-3` -> Case Study 3
6. `/about` -> About
7. `/resume` -> Resume Download Route
8. `/contact` -> Contact
9. `/404` -> Not Found

## Page-Level Content Hierarchy

### Home (`/`)
1. Hero (value proposition + primary CTA)
2. Role and domain focus
3. Featured case studies (3 cards)
4. AI practice teaser
5. Trust markers
6. Contact CTA

### Work (`/work`)
1. Intro and filtering labels (optional MVP static)
2. Case study cards with challenge + impact
3. CTA to contact

### Case Study (`/work/[slug]`)
1. Snapshot
2. Problem and opportunity
3. Goals and metrics
4. Process and methods
5. AI contribution and validation
6. Key decisions
7. Solution
8. Delivery and collaboration
9. Outcome and impact
10. Reflection
11. Startup lens
12. Scale lens

### About (`/about`)
1. Professional narrative
2. Domain strengths
3. Collaboration style
4. How I use AI
5. Contact CTA

### Resume (`/resume`)
1. File download action
2. Optional inline preview (post-MVP)

### Contact (`/contact`)
1. Email action
2. LinkedIn action
3. Optional scheduler link

## IA Decisions
1. Keep top-level nav to 5 items max for scan speed.
2. Make Work the single source of project evidence.
3. Keep AI narrative in both About and case studies for hiring relevance.
4. Use resume route instead of only external file link for analytics tracking.

## Open Questions
1. Include optional scheduler link in MVP or post-MVP?
2. Should Work include tag filters in MVP or static ordering only?
