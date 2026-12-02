# FastRepo — App-Specific Page & Module Plan (52 WebApps)

Status: planning baseline only. This file is not a claim that these pages have been implemented.
Architecture target: React + TypeScript, app-specific feature modules, shared shell/design system, one authenticated API/backend and shared database with workspace/role isolation. Keep the current prototype working during migration. Reference products inform capability patterns only; do not copy their branding, assets, or UI.

## Common platform pages
All apps may use shared: Sign in / workspace switcher, app home, notifications, profile, help, settings, audit/activity. These are platform services, not a substitute for app-specific pages. Every app needs loading, empty, error, success, permission-denied and validation states.

## App-specific page/module matrix

| # | WebApp | App-specific pages / modules |
|---:|---|---|
| 1 | Writer Studio | Documents; editor; templates; comments & suggestions; version history; sharing/export |
| 2 | Grid Studio | Workbooks; sheet editor; formulas/functions; charts; data import/export; sharing/version history |
| 3 | Presentation Studio | Decks; slide editor; themes/layouts; presenter view; comments; export/share |
| 4 | Mail Desk | Inbox; message detail/compose; folders/labels; search; contacts; rules; settings |
| 5 | Notes Studio | Notes; notebooks/tags; editor; backlinks/related notes; search; archive |
| 6 | Cloud Files | Files/folders; preview; upload/download; sharing/permissions; recent/starred/trash |
| 7 | Team Chat | Channels; direct messages; thread view; search; files; members/roles; notifications |
| 8 | Form Builder | Forms list; form designer; preview/publish; response inbox; analytics; integrations/settings |
| 9 | Plan Board | Boards; board detail; task/card editor; views (board/list/calendar); automation; members |
| 10 | Data Lists | Lists; list/table editor; item detail; views/filters; import/export; permissions |
| 11 | Shared Canvas | Canvas library; canvas editor; block palette; collaboration/comments; history; share/export |
| 12 | Team Portal | Home/feed; announcements; announcement editor; departments/groups; engagement; admin settings |
| 13 | Booking Desk | Booking calendar; resource/room directory; booking details; availability rules; approvals; reports |
| 14 | Video Studio | Projects; media bin; timeline editor; preview/player; render/export queue; project settings |
| 15 | Design Canvas | Designs; canvas editor; assets; templates; brand/style controls; export/share |
| 16 | Media Library | Asset library; asset detail/metadata; collections; upload; search/filter; rights/access |
| 17 | Story Builder | Stories; story editor; scenes/cards; preview; publish/share; library |
| 18 | Diagram Studio | Diagram list; diagram editor; shape/connectors; layers; version history; export |
| 19 | Whiteboard | Boards; infinite canvas; objects/sticky notes; collaboration; templates; export |
| 20 | Project Timeline | Projects; timeline/Gantt; task detail/dependencies; milestones; resources; reports |
| 21 | Data Manager | Data sources; tables/records; record detail/editor; schema/fields; import/export; access |
| 22 | Insight Dashboard | Dashboard gallery; dashboard editor; widgets/charts; data connections; filters; scheduled reports |
| 23 | App Builder | Apps list; app designer; data model; pages/forms; preview/publish; permissions |
| 24 | Flow Builder | Flows; visual designer; triggers/actions; run history; test/debug; connections/settings |
| 25 | AI Companion | Assistant directory; conversation; prompt/instruction editor; knowledge/tools; evaluations; usage/settings |
| 26 | Safety Centre | Overview; alerts/incidents; policy/rules; investigations; reports; configuration |
| 27 | Device Centre | Device inventory; device detail; enrollment; compliance; actions; reports/settings |
| 28 | Community Feed | Feed; post detail/create; groups; members; moderation queue; notifications |
| 29 | Focus Insights | Overview; focus sessions; trends; goals; insights detail; preferences |
| 30 | Room Planner | Room/resource directory; floor/room view; availability; reservation detail; policies; reports |
| 31 | Page Builder | Sites/pages; page editor; sections/components; preview; publish/domains; analytics/settings |
| 32 | Publication Studio | Publications; issue editor; subscriber list; campaigns; preview/send; analytics |
| 33 | Mail Service Desk | Queue/inbox; mail item detail; routing/assignment; SLA/status; templates; reports |
| 34 | Identity Centre | Identity directory; user detail; access requests; roles/groups; access reviews; audit |
| 35 | Customer Desk | Customers/contacts; customer detail; interactions; tasks/follow-ups; segments; reports |
| 36 | Daylight Planner | Today; tasks; calendar; projects/lists; recurring tasks; focus/review; preferences |
| 37 | Archive Vault | Archive search; item detail; retention policies; legal holds; restore/export; audit |
| 38 | Backup Centre | Backup plans; protected assets; backup runs; recovery points; restore workflow; reports |
| 39 | Browse Studio | Start page; bookmarks; collections; history; search; preferences |
| 40 | Writing Assistant | Writing workspace; checks/results; rewrite suggestions; dictionaries/rules; history; settings |
| 41 | Endpoint Desk | Endpoint inventory; endpoint detail; enrollment; health/compliance; actions; reports |
| 42 | Mobility Centre | Mobile device inventory; device detail; enrollment; app/configuration policies; compliance; reports |
| 43 | Mobile Hub | App launcher; pinned apps; recent items; notifications; profile/preferences |
| 44 | Assistant Workspace | Assistant list; conversation; task/run detail; knowledge/tools; history; settings |
| 45 | Device Settings | Settings home; network; display; sound; accounts; privacy/security; updates; device info |
| 46 | Virtual Desktop | Desktop sessions; session launcher; active desktop; resource/performance; session history; preferences |
| 47 | Cloud App Safety | Cloud app inventory; app detail; risk findings; policies; remediation; reports/audit |
| 48 | Business Protection | Security overview; incidents; protection policies; assets; investigations; reports/settings |
| 49 | Endpoint Protection | Endpoint overview; detections; device detail; response actions; policy management; reports |
| 50 | Identity Protection | Identity overview; risk detections; identity detail; access controls; investigation; reports |
| 51 | Mail Protection | Mail security overview; threats/quarantine; message investigation; policies; allow/block lists; reports |
| 52 | Business Files | File catalog; folder/detail; metadata; access/sharing; search; upload/download; audit |

## Delivery gates
1. Confirm each app's existing files, behavior and reference capability set.
2. Implement app-specific React/TS routes and feature modules; avoid generic renderer collisions.
3. Connect real workflows to the shared API; do not label local-only behavior as backend functionality.
4. Test route loading, core actions, validation, empty/error states, responsive layout and authorization.
5. Mark each app Ready only after implementation and tests are evidenced.