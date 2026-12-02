# FastRepo — Phase 2: Shared-engine and route-level findings

Date: 2 December 2026  
Branch: `main`

## Files inspected
- `js/app.js` — launcher registry and card routing
- `shared/app.js` — shared workspace catalog, state, navigation profiles and render dispatch
- `shared/app.css` — shared workspace UI
- `writer-studio/index.html` — shared-engine entry point
- `todo/index.html` — separate Daylight Planner entry point

## Confirmed route architecture

- 51 workspace routes load `../shared/app.js` and `../shared/app.css`; they do not contain their own React page implementation.
- `shared/app.js` selects the app using the folder slug and a central catalog.
- A `kind` value selects the primary module renderer. A `navProfiles` map changes the primary/data labels and feature-tip text by kind.
- The shared engine provides the same top-level view set for its 51 apps: Overview, Workspace, Data, Activity, Settings and Help.
- Daylight Planner has a separate HTML/CSS/JS app and navigation.
- Shared shell/components are reasonable reuse, but current app-specific differentiation is largely catalog metadata + kind renderer + nav profile, not independently implemented app feature modules.
- Data is stored per app slug in browser localStorage; no API or shared database is wired.

## Current kinds and app families

| Kind | Apps using the kind (from catalog) | Notes for app-specific split |
|---|---|---|
| editor | Writer Studio, Publication Studio | Document authoring and publication workflow should diverge |
| grid | Grid Studio | Spreadsheet/workbook-specific |
| slides | Presentation Studio | Deck and slide-specific |
| mail | Mail Desk, Mail Service Desk | User mail versus service operations are distinct domains |
| notes | Notes Studio | Notebook-specific |
| drive | Cloud Files, Business Files | Personal file browsing versus business file governance |
| chat | Team Chat | Channels/conversations |
| forms | Form Builder | Builder, publish/response workflows |
| planner | Plan Board | Project kanban |
| list | Data Lists | Custom lists |
| loop | Shared Canvas | Collaborative content canvas |
| portal | Team Portal | Portal/site publishing |
| booking | Booking Desk | Appointment booking |
| video | Video Studio, Media Library | Video creation versus asset library |
| design | Design Canvas | Graphic design/editor |
| story | Story Builder | Narrative sequencing |
| diagram | Diagram Studio | Diagram authoring |
| whiteboard | Whiteboard | Freeform board |
| project | Project Timeline | Timeline/project planning |
| database | Data Manager | Structured data management |
| dashboard | Insight Dashboard | BI/analytics |
| appbuilder | App Builder | App/form builder |
| automation | Flow Builder | Workflow automation |
| assistant | AI Companion, Assistant Workspace | Similar UI kind but distinct assistant product contexts |
| security | Safety Centre, Identity Centre, Cloud App Safety, Business Protection, Endpoint Protection, Identity Protection, Mail Protection | Distinct security domains should not share a generic checklist/dashboard as their completed app |
| device | Device Centre, Endpoint Desk, Mobility Centre | Inventory, endpoint operations and mobility management need distinct workflows |
| insights | Focus Insights | Focus/wellbeing analytics |
| places | Room Planner | Room/resource scheduling |
| pages | Page Builder | Site/page composition |
| crm | Customer Desk | Customer/contact workflows |
| archive | Archive Vault, Backup Centre | Records retention versus backup/recovery |
| browser | Browse Studio | Bookmark/start-page workflow |
| proofread | Writing Assistant | Text review workflow |
| mobile | Mobile Hub | Shortcut hub |
| windows | Device Settings, Virtual Desktop | Device preferences versus virtual desktop session are distinct |

## Confirmed gaps / risk areas

1. **Same top-level navigation:** the shared engine's six-view navigation is used across the 51 routes. Some labels are app-aware, but this alone does not meet the requested app-specific page structure.
2. **Kind collisions:** several different apps share a renderer despite having materially different purposes (e.g. Mail Desk/Mail Service Desk; Video Studio/Media Library; Archive Vault/Backup Centre; Device Centre/Endpoint Desk/Mobility Centre; security products).
3. **Prototype boundaries:** app descriptions and README explicitly state local-only/sample behavior for mail, chat, booking, AI, security, device management, cloud files and automation.
4. **Framework/backend mismatch:** no React/TypeScript application or centralized API/database was found in inspected entry points.
5. **Verification:** browser testing is not evidenced by the existing QA report.

## Recommended implementation sequence

1. Preserve current prototype and create a migration branch before framework/backend changes.
2. Define typed app registry, app-specific route trees and feature modules; retain shared shell/design tokens only.
3. Implement distinct high-overlap app families first (mail vs mail operations; video vs media library; archive vs backup; device/endpoint/mobility; each security domain).
4. Add centralized API contracts, auth/workspace scoping and database migrations; do not disguise localStorage as backend.
5. Continue app-by-app official reference research and record source URLs plus assumptions in a separate reference matrix.
6. Run static/build tests, then browser route and workflow tests; report untested routes explicitly.

This is an architecture audit, not an implementation-complete report. No app is marked complete.
