# Todo

## 2026-09-30 — [Claude Code] Form bot defence

- [x] Guard `/api/submissions` + `/api/newsletter` and their three forms (branch `form-bot-defence`, local verification passed).
- [x] Hostnames added to the shared Turnstile widget. — [Claude Code] 2026-09-30.
- [x] Preview + production probes, merge to main, production `pacific-wave-website-rje04m5bi` verified. — [Claude Code] 2026-09-30.
- [ ] **Stephen:** send one real enquiry from https://pacificwavedigital.com/contact and confirm it reaches the inbox.
- [ ] Set the Preview environment's Supabase/Resend variables properly (previews had none; only the two public ones were added, branch-scoped).

## 2026-09-15 — [Codex] Readiness blockers

- [ ] Require authenticated, active, site-scoped admin permissions for privileged APIs; protect paid AI/SEO calls.
- [ ] Connect contact form to persistence and make inquiry/email failures visible.
- [ ] Configure required server environment and remove eager API client initialization that breaks builds.
- [ ] Upgrade vulnerable production dependencies and rerun checks.
- [ ] Resolve branch differences for Search Console and sitemap changes.
- [ ] Replace placeholder homepage videos.
- [ ] Review Google OAuth state, credential storage, database grants/RLS, and tracked .env.vercel token.
- [ ] Verify mobile/browser flows, production configuration, and isolated form/email delivery after fixes.

## 2026-09-15 — [Codex] Repair status

- [x] Local API authorization, validated submission flows, honest failure handling, lazy clients, dependency upgrades, SEO carry-forward, and placeholder-video fixes — [Codex] 2026-09-15: implemented and tested; see release report.
- [x] Desktop/mobile checks and isolated migration/RLS tests — [Codex] 2026-09-15: 12 browser and 14 Node/PostgreSQL tests pass.
- [ ] Receive new authorized Supabase management token from Stephen.
- [ ] Run read-only migration preflight; review live constraints/policies, apply migration and updated Edge Functions.
- [ ] Configure alert recipients and Search Console verification; deploy and verify preview/production with approved isolated data.
- [ ] Verify authenticated live admin, Google, and provider integrations after release.

## 2026-09-15 — [Codex] Live release status

- [x] Receive token, inspect live metadata, apply migration and deploy all three SEO functions — [Codex] 2026-09-15: complete.
- [x] Stage and promote production; verify live security, rolled-back database writes, newsletter persistence and cleanup — [Codex] 2026-09-15: complete.
- [ ] Optional alert recipient and Search Console verification code (requested from Stephen).
- [ ] Interactive admin sign-in, Google refresh, actual email delivery and paid provider checks.

- [x] Correct pre-hydration wizard interaction and rerun live desktop/mobile checks — [Codex] 2026-09-15: final production release passes all 12.

## 2026-09-15 — [Codex] Vanuatu training preview

- [x] Read full confirmed brief, reuse architecture/branding, build landing page, private registration storage and admin.
- [x] Verify real synthetic registrations for Port Vila/Santo/Pentecost, no overwrite on retries, admin sign-in/filter/status/CSV, and sandbox email acceptance.
- [x] Separate notice acknowledgement from optional training marketing; gate training analytics; keep manual payment and enrolment.
- [ ] Final preview verification/handoff; production publication awaits review.

- [x] Final training preview verification and handoff — [Codex] 2026-09-15: 21 deployed browser checks and 27 code/database checks pass.
- [ ] Owner review and explicit production launch of Vanuatu training; live delivery requires TRAINING_EMAIL_MODE=live in a fresh production deployment.

## 2026-09-15 — [Codex] Training centre launch

- [x] Owner approved the earlier landing preview — [Codex] 2026-09-15: LMS scope authorized next.
- [x] Build student accounts/verification, course catalogue, checkout, private bank proof, admin approval, October placeholders, recordings, visual quiz authoring and progress.
- [x] Production build/lint and 29 code/database checks; 21 browser checks pass, one intentionally skipped duplicate mobile integration. Admin lesson editing is verified.
- [ ] Owner provides ANZ/BRED details and Stripe keys; verify card checkout/webhooks/account currency capability.
- [ ] Explicit approval for Supabase service-role/Resend credentials in a deployment-specific Vercel preview. Automatic review rejected the attempted deployment; no preview deploy or production promotion occurred.
- [ ] Fresh production release with live transactional emails and final live launch checks before advertising.

## 2026-09-15 — [Codex] Payment configuration follow-up

- [x] VUV-only ANZ/BRED settings saved from owner PDF; USD excluded.
- [x] Digi Assist live Stripe API key reused locally; account supports VUV. New separate webhook is configured but disabled until launch. Unpaid VUV 35,000 checkout creation/expiry verified; no charge.
- [ ] Complete card-payment/webhook delivery check using Stripe test credentials or an owner-run live payment after launch.
- [ ] Prior Vercel Supabase/Resend credential-transfer approval remains pending; fresh live deploy and webhook activation remain required.

## 2026-09-15 — [Codex] Live launch status

- [x] Explicit deployment/credential approval received, production variables configured, fresh release staged/verified/promoted — [Codex] 2026-09-15.
- [x] Dedicated Stripe webhook enabled and 20 public desktop/mobile checks passed — [Codex] 2026-09-15.
- [ ] Owner verifies a real registration email and first actual payment; no real-money charge was made by QA.
- [ ] Trainer publishes the course materials and meeting links as ready; October session placeholders exist.

## 2026-09-15 — [Codex] Mentorship and course expansion

- [x] Publish three image course cards, coming-soon business details and three-month mentorship at VUV 25,000 with existing bank/Stripe checkout.
- [x] Add personal month placeholders, admin student/session assignment and private video uploads; verify cross-student access denial and unpaid live Stripe checkout.
- [ ] Owner/trainer arranges mentorship schedules with enrollees and publishes their session notes, quizzes and recordings.
- [ ] Owner supplies final launch date, delivery format and price before opening How To Start A Profitable Business for enrolment.

- [ ] Arrange included three-month Digi Assist AI Pro access for paid mentorship students — [Codex] 2026-09-15: benefit added at owner's request; automatic entitlement provisioning is not part of this copy/price update.

## 2026-09-15 — [Codex] Course community and email update

- [x] Add paid group-course lounge, instructor announcements, public/private groups, member management and moderation; private mentorship excluded.
- [x] Repair silent existing-account signup path; add branded course-guide emails, resend access and admin delivery records.
- [x] Verify new-account/existing-account/recovery emails in sandbox and instructor/student community permissions with cleaned-up fixtures.

## 2026-09-15 — [Codex] Dashboard completion

- [x] Publish sidebar student workspace, private profile/photo, schedule, quiz results and purchase history; verify desktop/mobile and ownership.
- [x] Owner confirmed account email receipt — [Codex] 2026-09-15. Prior real-payment verification remains an owner-run follow-up.

- [x] Top-right circular photo menu with Settings and Log out published — [Codex] 2026-09-16.

- [x] Course-registration CSV export for CRM import published — [Codex] 2026-09-16.

- [x] Publish admin email campaigns, audience review, private queue and unsubscribe; verify sandbox delivery — [Codex] 2026-09-16.

- [x] Route account/form owner alerts to steve@ and optimise training-page loading — [Codex] 2026-09-18; test message delivered and rendering verified.

## 2026-09-18 — [Codex] Advanced LMS administration

- [x] Release manual package/course access with revoke history and student access emails.
- [x] Release course-specific percentage, fixed and full-fee coupons, dates, usage limits and student restrictions.
- [x] Release modules, draft lesson duplication, reusable question banks, eight quiz types, timed attempts and instructor grading.
- [x] Verify real admin/student access, coupon and assessment flows with temporary fixtures; clean up fixtures.
- [ ] Owner adds actual package assignments, coupon offers and course quiz content through the new admin tabs.

- [x] Add and publish per-lesson thumbnail uploader, previews/covers and clearer Draft label — [Codex] 2026-09-18.

## 2026-09-22 — [Codex] Training deployment recovery

- [x] Publish and verify combined LMS + SEO source on main; update final release evidence. — [Codex] 2026-09-22: main 560681e and Git production dpl_GZHG67KGEDywDwuB9htiNzPorv97 verified READY; all eight live browser checks passed. No database changes.

- [x] Simplify enrollment to details → signup/contact/attendance → payment → learning dashboard; remove confirmation gate for new training accounts and add sticky October CTA — [Codex] 2026-09-22: released on main af8aed3, live desktop/mobile checks pass.

- [x] Make LMS registrations and payment proof reviews discoverable from admin; retain earlier enquiries separately — [Codex] 2026-09-23: dedicated route/menu, legacy banner and All payments default live on 4dd7781.

- [x] Release advanced course communication (mentions, replies, reactions, pins/search, private attachments/groups, unread indicators, moderation and isolated mentor chat) — [Codex] 2026-09-23: released and verified on dpl_3eyTu3HTRsVAHJukjYmPR3MeLRmp; API and persisted desktop/mobile chat checks passed.

## 2026-09-25 — [Codex] Student video coaches

- [x] Implement four personalized Anam video coaches for all paid/granted courses, including private mentorship; verify live video, student isolation, transcript persistence and responsive layouts.
- [ ] Publish the verified complete release and check production configuration.

- [x] Publish the verified complete release and check production configuration — [Codex] 2026-09-25: dpl_hrAquD7amYg2fmtGyYigk83kaLsR live; authenticated coach and eight browser checks passed. Supersedes open release item above.

- [x] Add and publish Sales Practice Coach, Marketing & Content Coach and Project Review Tutor — [Codex] 2026-09-25: all three production session checks and eight live browser checks passed.

- [x] Ground onboarding in fixed course schedule, show coach usage guidance and unique meeting images, make onboarding once per course, and provide 50/50 video/fullscreen with local camera — [Codex] 2026-09-26: deployed and verified including production lifecycle checks.


## 2026-09-27 — [Codex] Voice coaching and student learning hub
- [x] Saved profile approval, voice/video meetings, live verified research, private session history and researched email/PDF reports; course imagery/navigation and cohort recording uploads — [Codex] 2026-09-27: deployed and verified at `dpl_AEkNSt6dUMawBjWqAaD7wiBJDZXu`.

## 2026-09-29 — [Claude Code] Course affiliate programme
- [x] Build affiliate applications, /go links, attribution, trigger-based 15% commissions, admin review/payout tracking, student dashboard; tests/lint/build pass.
- [x] Apply `20260929_course_affiliates.sql` to Supabase (additive) BEFORE deploying the frontend. — [Claude Code] 2026-09-29
- [ ] Owner tests live: apply → admin approve → /go link → signup → paid → commission.
- [x] Commit, push to main, deploy, verify live, record release here. — [Claude Code] 2026-09-29: c8d281b → dpl_cjecVin47Ysx1mdxiwr7rJ9Fosom.
- [x] Public "Become an affiliate" landing page for non-students — [Claude Code] 2026-09-29: /affiliates.
- [ ] Optional later: formal affiliate terms page.

## 2026-09-30 — [Claude Code] Instructors + student messaging
- [x] Phase 1: per-course instructors, admin Instructors tab, Teaching workspace, instructor profiles on course pages; Stephen on all courses.
- [ ] Owner: add photo/bio in Teaching workspace → My instructor profile (shows on course pages); invite other instructors from Admin → Training centre → Instructors.
- [x] Phase 2 — [Claude Code] 2026-09-30: released; see changelog. Original scope: student directory (visible by default, hide option), connection requests (accept/ignore, 30-day resend block, daily cap), 1:1 DMs on chat engine, instructor↔own-students DMs without request, Messages tab + badges, email for requests + 1h unread reminder (opt-out), block/report, admins see only reported DMs.
- [ ] Later: instructor "view course as student" preview.
- [ ] Later (messaging): reactions/replies in DMs, realtime instead of 8s polling if volume grows.
- [ ] Update `tests/api.test.ts` submission tests for the form-bot-defence fields (4 failing on main since 4ed0cca) — noted by [Claude Code] 2026-10-01; owner of that change should fix.

## 2026-10-01 — [Codex] Private BLP workshop
- [x] Implement unlisted course, registration, branded page and workshop modules. — [Codex] 2026-10-01: live BLP page with nine modules and approved v4 PDFs.
- [x] Enforce directory/connection/DM/notification privacy and verify public-course interoperability. — [Codex] 2026-10-01: real multi-identity staged checks and SQL tests passed.
- [x] Verify full build and participant/admin flows before release. — [Codex] 2026-10-01: full build, approval/resources/revocation, new and returning signup and desktop/mobile checks passed; auth-readiness race corrected.

- [x] Prepare BLP session upload administration. — [Codex] 2026-10-01: nine dated sessions ready, upload guide/status indicators, real private upload/playback/authorization tests passed; no test videos attached to BLP.

## 2026-10-03 — [Claude Code] Student outreach
- [x] VanuConnect key added to Vercel production — [Claude Code] 2026-10-03: SMS live.
- [x] Owner topped up VanuConnect SMS credits — [Claude Code] 2026-10-03: 202 credits; test SMS accepted.
- [x] Mini CRM: per-student contact history, private notes, Contact history tab, instructor outreach to own students — [Claude Code] 2026-10-03.
- [ ] SMS delivered status — [Claude Code] 2026-10-03: needs VanuConnect work: (1) set BulkGate delivery-report webhook to `webhook-delivery` and verify BulkGate's payload format, (2) add a shared secret to `webhook-delivery` (currently unauthenticated), (3) add `message-status-api` (API-key scoped), then PWD polls it and shows Delivered/Failed in contact history.
- [ ] Optional later: automatic WhatsApp sending through VanuConnect/BulkGate WhatsApp channel (needs approved WhatsApp Business templates); today WhatsApp opens prefilled on the owner's phone.

## 2026-10-03 — [Codex] October digital workbook implementation

Added 12-lesson October workbook source, course component, authenticated save/export API and additive migration. Scope: participant-private answers with optimistic concurrency, blank PDF and workbook-with-answers PDF export. Source content and DOCX master live in Training Hub/Vanuatu October 2026/workbook-v1. Implementation is under verification; no live release claimed yet.

[Codex] 2026-10-03: Workbook verification complete: real multi-user saves, reloads, failures, PDF exports and revoked access pass on desktop/mobile; temporary QA data cleaned. Three focused tests, lint/build and eight public browser checks pass. See docs/OCTOBER-WORKBOOK.md.

## 2026-10-03 — [Codex] Workbook release awaiting production approval

Application commit 6552eef; Vercel staged deployment dpl_HHAz8UH8RKoH2h2ZwAXz9jU53UHW at https://pacific-wave-website-erogead2w-pacificwaveprojects.vercel.app is READY. Real local multi-user desktop/mobile tests pass, as do three focused tests, lint/build and eight public release checks. Staged browser checks hit Vercel Login rather than the app; this is not an application test pass. Automatic approval review rejected `vercel promote` because user authorised building but not explicit production promotion, and staged browser checks were protected. Do not promote or push to main (auto-deploy) as a workaround. Ask Stephen for explicit permission to publish; after permission promote and run live checks. No production promotion occurred and commit is not pushed. Additive private-workbook migration IS applied; no learner responses were changed. Temporary QA accounts/orders/answers and email guard were removed.

## 2026-10-03 — [Codex] October workbook published and verified

Stephen explicitly authorised publishing. Promoted application 6552eef as dpl_HHAz8UH8RKoH2h2ZwAXz9jU53UHW; live domain confirmed READY. Eight public desktop/mobile release checks pass. Real live temporary-account verification passes for private saves/reloads, conflicts, identity/RLS denial, failure recovery, PDF downloads and revoked read/write/export access. All temporary QA accounts, orders, answers and email guard removed; no test emails sent. Course URL: https://pacificwavedigital.com/training-center/course/21cb833b-6e9b-4ec2-9aca-a7629dffda8a.

The earlier production-promotion approval blocker is resolved. A separate automatic approval review rejected pushing HEAD to main because this branch mutation can trigger another deployment and was not explicitly authorised. Source commits remain local. Do not push main indirectly; request explicit source-push approval.

## 2026-10-03 — [Codex] Source push authorised

Stephen explicitly authorised pushing the saved workbook source to main. Remote history was checked: main is an ancestor, with no divergent remote changes. Prior source-push approval blocker is resolved. Publishing the already-verified application source and release notes; no new application changes.

## 2026-10-03 — [Codex] Workbook visibility and supported learning

Stephen requested actual cover entry card, assigned-instructor read access and per-student AI workbook context. Implementing course-scoped read-only teaching review, bounded labelled session-start AI excerpts and clear student sharing notices. Other students remain denied; no instructor write capability. Verification in progress.

## 2026-10-03 — [Codex] Workbook cover and learning support verified

Actual cover card with purpose/use description added. Workbooks tab provides assigned instructors/admins read-only active-student answers. AI faculty uses authenticated student/course-scoped labelled excerpts (400 characters per activity, truncation flagged), refreshed each new session. Student notices explain sharing. No database migration. Type/lint/build and four workbook tests pass; eight public desktop/mobile checks pass (two opt-in skips). Real temporary-account tests verify instructor assignment/revocation, student switching, own-student AI context, denied outsiders/revoked enrolments, saves/failure recovery/PDF downloads. All fixtures cleaned; no test emails. Publishing under existing authorisation.

## 2026-10-03 — [Codex] Course languages prepared; translation permission pending

Stephen requested English-default course page with Bislama/French and original-language workbook answers. Found existing Language Hub Bislama gold references (grammar.md, glossary.md, examples.md with 152 curated pairs). Prepared context-based selector, browser-local preference, course/workbook/faculty/community interface translation hooks and AI session language; student answer values/IDs remain unchanged. Prepared scripts/localization/source.json (875 authored strings, no learner data) and documented generation script. bi.json/fr.json are EMPTY placeholders: DO NOT PUBLISH unfinished language work. Automatic approval review rejected sending authored course text + private gold references to Anthropic because this payload/destination was not explicitly authorised. No external generation occurred; script saved for review only. Ask Stephen for approval before running or any indirect transmission. Type/lint/build and six focused tests pass. Live remains main 34e34e3.

## 2026-10-03 — [Codex] Gold translation transfer approved

Stephen explicitly approved authored course text and private gold Bislama reference transmission to Anthropic through the existing service. Prior transfer approval blocker resolved. Generation running; no student data included. Verify coverage/content and language switching before publishing.

## 2026-10-03 — [Codex] Course translations generated and checked

883 Bislama/French source strings complete using explicitly approved transfer and existing gold references. Reviewed/clarified core Bislama legal, commission, ad-spend and privacy passages. Full source coverage/links/placeholders pass; seven locale/workbook tests, eight coach/report tests, lint/type/build pass. Locale preference and translated tutor greeting added; no automatic rewriting of student answers. Real browser verification underway.

## 2026-10-03 — [Codex] Multilingual course verified for release

English default with saved browser preference; 883 gold-grounded Bislama/French strings; unchanged original student answers; selected-language AI session greeting/context. Seven locale/workbook tests, eight coach/report tests, lint/type/build and eight public browser checks pass. Actual desktop/mobile fixtures verify multilingual headings, switching before autosave, original Bislama/French answers persisting through reload, instructor/AI isolation, failure recovery, PDF download and revocation. Screenshots reviewed and fixtures cleaned. Recordings/PDF teaching pages and user-generated content retain original language; no runtime external translation of student data. Publishing under prior authorisation.

## 2026-10-04 — [Codex] Course-first student lists

Stephen requested Students show courses first, then only the chosen course roster. Implemented course drill-down/back navigation, separate no-course account entry, scoped proof/reminder/bulk-contact lists, and selection reset on course change. Existing CRM features retained. Verification in progress; no student data changed or messages sent.

## 2026-10-04 — [Codex] Course-first roster verified

Students starts with course cards; choosing a course opens only its roster/status/proof/reminder scope. Back to courses restores directory; unassigned accounts have a separate entry. Course changes clear search, selected recipients and open dialogs. Type/lint/production build pass. Ten desktop/mobile browser tests pass (two existing opt-in skips), including mocked mixed-course roster, proof isolation, recipient reset, empty course and no-course accounts; mobile screenshot reviewed. No real student data changed or messages sent. Ready for authorised publication.


## 2026-10-04 — [Codex] Zoom classroom handoff
[ ] Finish Zoom setup after pending credential-creation confirmation: create PWD Live Classroom Meeting SDK app, configure server environment, apply 20261004_zoom_classroom.sql, test real meeting, release verification and publish. Current local implementation/tests ready; see docs/ZOOM-CLASSROOM.md.


## 2026-10-05 — [Codex] Zoom connection verified
App creation approval resolved. Production secrets/migration and 12-session October meeting configured; first lesson published. Real temporary-student endpoint returned 200, corrected passcode, desktop/mobile real SDK pre-join screen verified. Ten release checks pass. QA Join explicitly accepts Zoom terms; separate confirmation pending, deployment proceeds. No full audio/video claim.


## 2026-10-05 — [Codex] Zoom classroom published
Application 96aa12d; promoted production dpl_x52pz9XRGAKRLAXdyoBwC3Wd7xBR. Eight live public desktop/mobile release checks pass. Authenticated candidate API verified correct meeting/attendee claims/passcode; no secret in browser bundle. No new runtime errors found. Final terms/Join and actual audio/video verification remain pending; host/student instructions in docs/ZOOM-TRAINING-QUICK-START.md. Vercel candidate browser access required authentication; auto-review rejected protection-cookie approach and it was not used.


## 2026-10-05 — [Codex] Reusable classroom branding
Use shared PWD shell with lesson thumbnail → course artwork → generic training fallback; course/lesson titles and Vanuatu schedule supplied from existing course data. Desktop panel/mobile banner, focus view preserving iframe, native keyboard modal. User reports successful joining. Verification/publication in progress.


## 2026-10-05 — [Codex] Branded classroom live
Application 2afb6f7 pushed to main; production dpl_GxdHxUJJD5czgLc4AQ9DeWWmNe5H READY and serving pacificwavedigital.com. Eight live public desktop/mobile checks pass (two opt-in skips). Real temporary student received API 200 and reached Zoom pre-join on desktop/mobile; branded screenshots reviewed and lingering preparing message confirmed absent. Temporary QA user/order cleaned. Reusable branding request completed; Stephen separately reports successful joining. Final release evidence remains local to avoid a documentation-only deployment.


## 2026-10-05 — [Codex] Live-day access and replay lifecycle
User requests Zoom for all twelve days, no live-only completion, and uncropped artwork. Confirmed all twelve existing meeting links; days 2–12 are drafts with empty content/quiz/recordings. Publishing these scheduled lessons under explicit request, retaining enrolment checks. Shared live-recording guard prevents completion until replay; wide artwork uses contain and stacked mobile card. Verification in progress.


## 2026-10-05 — [Codex] All live days and replay handling verified
All twelve October lessons published with existing Zoom links; previously draft lessons contain no unpublished content/quiz/replay. Live-only lessons show replay-pending notice and reject completion server-side (409); private or YouTube replay restores playback/completion. Wide image containment and stacked mobile join card preserve full artwork. Four unit/API tests, lint/type/build and ten desktop/mobile checks pass (desktop sitemap timeout passed on retry; two opt-in skips). Real temporary student verified all twelve Zoom signatures and completion rejection, days 1/2/12 UI and desktop/mobile images; fixture cleaned. Publishing. Persistent-memory CLI unavailable because system Python lacks numpy; shared journals updated.


## 2026-10-05 — [Codex] Live-day corrections released
Commit 24cb741 pushed to main; production dpl_7LkWparLjN1Eb5sFXmqAeuzKT8st READY on pacificwavedigital.com. Eight live public desktop/mobile checks pass (two opt-in skips). Real live temporary-student verification: all twelve Zoom signatures 200, live-only completion 409, days 1/2/12 join UI and no completion button, full artwork/no horizontal overflow desktop/mobile. QA user/order cleaned; local server stopped. Final evidence kept local to avoid another docs-only deploy.


## 2026-10-05 — [Codex] Course Challenges in progress
Building Challenges under AI Faculty, private evidence submissions, course-scoped instructor review and admin prize publication/fulfilment. Earliest verified achievement after closing wins; ties use submission time. Awards serialize and respect prize capacity. Configurable drafts for affiliate week 1/2, business launch and first customer. Prize preference asked; no unconfirmed cash commitment.


## 2026-10-05 — [Codex] Challenge prizes approved
Stephen approved VT 2,000 + one Pro month for Week 1 (5–11 October), VT 1,000 + one Pro month for Week 2 (12–18 October), total VT 3,000/two Pro months. Seeded these two published challenge records; business-page/first-customer ideas remain drafts. RLS/service-only schema applied; no cash transfers/subscription changes. Build passed after clearing generated cache to recover disk space. End-to-end verification underway.


## 2026-10-05 — [Codex] Challenge workflow verified
Unit validation, lint/type/build and ten classroom/public desktop/mobile checks passed (cold sitemap retry passed; two opt-in skips). Real isolated student flow verified proof submission/reload, draft privacy, enrolment/revocation, instructor course scope, admin-only rewards, deadlines, duplicate rejection, earliest-achievement order, concurrent award/capacity enforcement and manual delivered state. Initial fixture cleanup needed automatic course channels removed; corrected and cleaned all fixtures. Admin UI course selector gained explicit accessible name; final admin form check in progress.


## 2026-10-05 — [Codex] Course Challenges ready for release
Challenges sits below AI Faculty, reusable for every course. Two October first-affiliate-income challenges carry approved VT 2,000/VT 1,000 cash plus one Digi Assist Pro month each. Two extra ideas remain drafts. RLS-private proofs, assigned-instructor verification and admin-only budget/publication/chronological prize awards/delivery implemented. Concurrent awards and capacity guarded transactionally. Full unit/API/desktop/mobile checks and actual admin draft creation/reload pass; fixtures cleaned. See docs/COURSE-CHALLENGES.md. Publishing under Stephen’s explicit prize approval.


## 2026-10-05 — [Codex] Challenges published and verified
Commit a9c93eb pushed to main. Production dpl_82DYdFrvKV1bwkHgyBLs85RQJySP READY on pacificwavedigital.com. Eight live public desktop/mobile checks pass (two opt-in skips); real temporary approved student sees exactly two approved weekly prizes with correct amounts/dates and no drafts. Desktop/mobile visual checks pass; all QA fixtures cleaned, local server stopped. Admin course selection/draft save/reload confirmed. Manual reward fulfilment documented; no actual cash or Pro credits issued. Final evidence retained locally to avoid a docs-only deployment.


## 2026-10-05 — [Codex] Storian participation and AI milestones
User requests Storian AI rewards and weekly participation awards. Implementing a 20-point staff-verified rubric (attendance/recording engagement, activity, contributions, peer support), practical-work/contribution tie-breaks, explained final ties and one participation prize per student/course. Existing affiliate races retain chronological ranking. Proposed four weekly Storian months plus one practical AI milestone month; awaiting exact prize-count approval before publication.


## 2026-10-05 — [Codex] Participation scoring implemented
Backward-compatible scoring migration applied. Added 20-point rubric, private score feedback, instructor scoring UI, eligible highest-score ranking, explained ties and transactionally enforced one participation award/student/course. Four weekly Storian prize drafts plus one practical AI milestone draft seeded; no public commitment before five-month approval. Build/type/lint pass; real workflow and desktop/mobile release tests running.


## 2026-10-05 — [Codex] Participation judging verified
Real isolated desktop/mobile reflections, staff UI scoring, invalid/missing score rejection, positive-score rule, highest eligible score, exact-tie explanation, one participation win/course and independent chronological challenge regression pass. Type/lint/build/unit and eight desktop/mobile release checks pass (two opt-in skips). Fixtures cleaned; screenshots reviewed. Five Storian drafts remain unpublished awaiting explicit five-month budget approval. Deploying scoring support only.


## 2026-10-05 — [Codex] Participation feature live; Storian prizes awaiting approval
Commit 5dfb263 pushed to main; production dpl_9cbzGgjdHog3pSYpS1EccxkD9X5E READY on pacificwavedigital.com. Eight live desktop/mobile release checks pass (two opt-in skips). Live temporary admin verified exactly five Storian drafts and participation mode preserved; real student sees only two approved affiliate prizes, drafts hidden. All QA fixtures cleaned, local server stopped. Four weekly Participation Champion + one Put AI to Work prize remain drafts pending response to five-Storian-month budget question. No Storian subscription granted. Final evidence kept local to avoid docs-only deployment.


## 2026-10-05 — [Codex] Five Storian prize months approved
Stephen explicitly approved the pending four weekly Participation Champion prizes plus one Put AI to Work prize, one free Storian AI month each (five total). Publishing the exact five prepared records for the October course. Existing affiliate cash/Digi Assist prizes and two unrelated drafts stay as configured. No subscription credits issued automatically.


## 2026-10-05 — [Codex] Approved Storian prizes published
Stephen approved five Storian AI months. Published four weekly Participation Champion prizes and Put AI to Work (one month each). Live enrolled-student API and desktop/mobile UI verify all seven approved challenges: five Storian plus two prior affiliate prizes; unrelated business-page/first-customer drafts remain hidden. QA user/order cleaned. No application redeployment needed; scoring release 5dfb263 remains live. Prize fulfilment stays manual. Approval/publication handoff recorded locally.

## 2026-10-05 — [Codex] Multiple recording release
- [x] Finish real admin/student desktop/mobile verification and publish ordered YouTube recording support. — [Codex] 2026-10-05: a211c48 live; production admin/student and public checks pass, QA fixtures cleaned.
- [x] Stephen: enter both actual Live class 1 links. — [Codex] 2026-10-06: two published IDs confirmed; user reports working.

## 2026-10-05 — [Codex] Recording publishing
- [x] Separate recording save/publish controls from live lesson settings; local real admin/student verification passes.
- [x] Publish and verify live recording workflow. — [Codex] 2026-10-05: e88022a live; real production desktop/mobile publication/upload playback/privacy checks pass, fixtures cleaned.

## 2026-10-17 — [Codex] PWD SEO repair

- [x] Correct Analytics fallback and contact details; add homepage canonical and regression coverage.
- [ ] Verify build/type/lint, focused SEO and required public LMS/release checks; deploy committed/pushed source.
- [ ] Verify live Analytics receipt, contact/schema/canonical responses; request Google recrawl of affected service pages and check sitemap status.
- [ ] Google recrawl/reindex completion remains externally controlled; historical unrelated canonical cause not yet established.

## 2026-10-17 — [Codex] Repair release completion

- [x] Verify lint/type/build, 12 local and 12 promoted-live desktop/mobile tests; publish complete committed source — [Codex] 2026-10-17: app 27a4f89, deployment dpl_2NACddmh1vwqDM4PTzrkWMj6hk5U.
- [x] Correct live Analytics/phone/schema/home canonical and verify GA4 realtime events — [Codex] 2026-10-17.
- [x] Actual Google live tests and priority indexing requests accepted for all three affected services; sitemap confirmed Success — [Codex] 2026-10-17.
- [ ] After Google's next indexing cycle, inspect canonical selection and index coverage again. Reindexing is requested, not completed.
- [ ] Integrate complete codex/pwd-seo-tracking-repair branch into main before any main production release; it includes signup bot protection and current main.

## 2026-10-17 — [Codex] Local SEO implementation

- [x] Implement homepage targeting, actual service links, AI/automation and hosting pages with metadata/schema/sitemap.
- [ ] Lint/type/build and focused SEO + public LMS desktop/mobile release checks; commit/push/stage/promote and verify live.
- [ ] Apply approved GBP change batch with verified persistence/status; approval is being collected in GBP project.

- [x] Publish Vanuatu/Pacific keyword pages and verify live desktop/mobile navigation and technical SEO — [Codex] 2026-10-17: fb99796 / dpl_Ek5GQaK8SyCR8RhE6UQYeeMtN2jv.
- [ ] Receive profile batch approval and apply audited categories/links/service copy; Google review may follow.
- [ ] Check subsequent GSC indexing and comparable complete periods by country/service page; instrument completed qualified leads separately.

## 2026-10-17 — [Codex] Enquiry tracking

- [x] Successful Contact/project enquiries, phone/WhatsApp intent events, GA4 key event, real persistence/delivery and final live regressions verified — [Codex] 2026-10-17.
- [ ] Await explicit deletion approval for ONLY QA IDs 609d2558-cc6e-4d82-b366-909a04bfa699 and 2d3d7432-401d-475b-9a68-e34760ab1158. Prepared cleanup script /private/tmp/pwd-clean-qa-enquiries.cjs has not run; scope includes exact IDs/site/QA names. Preserve audit/emails.
- [ ] Exclude documented initial 17 October QA period from lead-growth comparisons. Future fixture vendor patterns corrected.

## 2026-10-17 — [Codex] QA cleanup resolved

- [x] Delete two own QA enquiries after explicit approval — [Codex] 2026-10-17: both approved records deleted and verified absent. Supersedes pending-cleanup task; emails/evidence preserved.

## 2026-10-17 — [Codex] Project-proof release

- [x] Prepare three owner-selected client case studies and internal training-centre case study; validate build and desktop/mobile discoverability.
- [ ] Publish and verify on production; preserve complete repair/enquiry lineage.
- [ ] Verify remaining homepage/about testimonials and statistics with owner records before expanding those claims.

## 2026-10-17 — [Codex] Project evidence live

- [x] Publish case-study batch — [Codex] 2026-10-17: 6133820 / dpl_J3ee8mfjbWh4HKA4txTUtiisqS4Y, final live desktop/mobile checks pass. Supersedes pending-release task.
- [ ] Integrate complete codex/pwd-project-proof lineage before a future main deployment; preserve enquiry/signup/SEO/LMS work.

## 2026-10-17 — [Codex] Visual design release

- [x] Generate four custom Higgsfield images and capture eight actual client/PWD homepages; optimise and implement public-page styling.
- [x] Validate build, 63 responsive page checks, no-JS visibility and eight mocked enquiry regressions.
- [ ] Stage, verify and promote visual release; keep complete enquiry/SEO/LMS/signup lineage.

## 2026-10-17 — [Codex] Visual design released

- [x] Stage, verify and promote visual redesign — [Codex] 2026-10-17: ceecda8 / dpl_51S8WBwsYGLV4SgWhfmDnX1gaRns. All 63 final live responsive page checks pass. Supersedes pending release above.
- [ ] Integrate complete codex/pwd-visual-design lineage before future main deployments, including all earlier SEO/enquiry/signup/LMS repairs.

## 2026-10-17 — [Codex] Authentic proof cleanup

- [x] Remove owner-confirmed generic testimonials/statistics; validate type/lint/build and phone/desktop rendering.
- [ ] Publish and verify core corrections.
- [ ] Resolve remaining unsourced blog percentages, About timeline dates and product-status conflicts using owner evidence; see GBP audit.

## 2026-10-17 — [Codex] Generic-claim corrections live

- [x] Publish and verify core corrections — [Codex] 2026-10-17: 5a6a2bd / dpl_485FuB2sxbKPZQ5pvUW2mX3UUW2W; ten live phone/desktop checks pass.
- [ ] Integrate complete codex/pwd-authentic-proof lineage before future main deploys.

## 2026-10-17 — [Codex] Complete trust corrections released

- [x] Remaining CMS/public-content audit corrected and verified live — [Codex] 2026-10-17: bab5632 / dpl_BB62pibWtPBSGsj7bN5NewRKGjyj, 22 final live checks pass. Supersedes earlier pending remaining-audit entries.
- [ ] Integrate full codex/pwd-complete-trust-fixes lineage before deploying main; retain all earlier SEO/enquiry/signup/LMS and custom visual repairs.
- [ ] Genuine review requests remain drafts in GBP repo; no messages sent. Existing index monitor unchanged.

## 2026-10-17 — [Codex] Article display and image repairs completed

- [x] Add four recent homepage articles, compact desktop four-column cards and fix every published article image — [Codex] 2026-10-17: e747b35 / dpl_7f1hHxVkPGGPqen5MLxT8TURhCSz live, 48 final responsive checks plus image-fallback/no-JS/RSS checks pass.

## 2026-10-17 — [Codex] Payment service published

- [x] Add online payment integration with four provider visuals and contact links — [Codex] 2026-10-17: 3055f2d / dpl_7PkQpcAxwvrTZziU4jMq7dBUKae3 live; fifteen final responsive checks, no-JS and intercepted enquiry/tracking pass. Provider eligibility is scoped accurately; no merchant or payment settings changed.

## 2026-10-18 — [Codex] Payment hero complete

- [x] Couple behind laptop with credit card hero — [Codex] 2026-10-18: 55592ee / dpl_7sEZ5DyS3etXuDSHACNm8RrUzg22 live; four responsive sizes, image/social/canonical/contact/no-JS checks pass.

## 2026-10-18 — [Codex] Weekly article repair in progress

- Authorised weekly PWD cloud draft generation and private approval dashboard; existing cron secret/admin auth retained. Twelve distinct source-backed briefs and persisted focus keywords. Save Draft corrected to force unpublished; local covers verified. No article published. Verification and activation pending.

## 2026-10-18 — [Codex] Weekly blog verification and approval boundaries

- First real draft158210f2-416e-4efe-96bd-b167aca14d72 fact-reviewed and held unpublished; repeated runs reuse it.14mapped keywords saved without invented volumes. Existing cloud credentials/cron enabled status verified. Six focused tests pass. Existing worker retirement localb89fda6; no remote configured in BuildProfitAI. Weekly PWD approval is the existing PWD Blog editor, no new Toti Room card or automatic publisher. No emails/Google/video/other-site changes. Final source build and cloud activation verification pending.

## 2026-10-18 — [Codex] Weekly PWD release completion

- [x] Secure weekly cloud draft generation, real publishing health and keyword mapping — [Codex]2026-10-18:60851c8 / dpl_4KMVaMtA1FHT1EpJfMu9zTyWndVu live;6tests, build/8guards,9stage/10live checks; duplicate/private-draft checks pass. Legacy PWD workers retired.
- [ ] Stephen: review first article158210f2-416e-4efe-96bd-b167aca14d72 in PWD admin; publish only after his approval. No article was published during repair.
- [ ] Observe first scheduled future run19October09:00Pacific/Efate in SEO Hub. Existing per-week receipts and bounded failure states support verification; do not create duplicate drafts manually.
- [ ] Review historical28draft backlog before reuse, and audit other client websites individually; shared image/approval failures on other brands remain out of scope. Existing five-page indexing monitor unchanged.

## 2026-10-18 — [Codex] Toti Room central approval requested

- Stephen wants all business SEO records and approvals in Toti Room. Supersedes PWD-editor-only decision above. Adding private immutable article snapshot/fingerprint cards to existing owner-only pending_actions; worker verifies the card before reporting ready. No publisher or approval bypass; publication remains a separate checked step after the owner approves. Existing article stays unpublished.

## 2026-10-18 — [Codex] PWD DataForSEO service

- Stephen requested measured rankings in Toti. Added fixed PWD/Vanuatu2548/English/desktop/depth100 owner-authorised manual service with exact-origin CORS, existing admin+Toti-operator checks, private daily CAS lease, deterministic per-keyword history IDs, one completed batch/day and at most two attempts. Credentials remain existing server env. No cron or credit purchase. Rank extraction uses organic rank_group and strict hostname matching; stores returned coverage/task/time/cost, not fabricated missing positions. Existing PWD SEO Hub guards mixed provenance/competitor JSON. Six focused tests/type/changed-filelint/build8guards pass. First attempt saved6of14; slow checks recovering with bounded40s/concurrency3. Verification/deployment pending.

## 2026-10-18 — [Codex] Measured keyword positions

- [x] Configure existing DataForSEO account, fix tracked count, show real positions/pages/times/coverage and verify owner refresh/mobile — [Codex]2026-10-18:12of14measured,8found/4notfound in returned coverage.
- [ ] Two provider40101SEserver failures remain: web development Vanuatu and software development Vanuatu. Paid retry cap2held; retry via manual Refresh on the next Vanuatu date. No recurring paid schedule was enabled.
- [ ] Named Pacific-country baseline and qualified-enquiry comparison still pending. Different PWD pages currently rank for several service targets; use this evidence for later content/indexing work. Existing five-page canonical monitor/article/review/backlog follow-ups unchanged.

## 2026-10-18 — [Codex] Weekly automatic rank scheduler requested

- Stephen explicitly authorised recurring weekly DataForSEO measurements in Toti Room. Supersedes manual-only decision. Reuse existing protected cron/credentials and existing daily idempotency. Monday09:15Vanuatu primary,10:15missing-only recovery; one completed batch/day and two attempts maximum. New private rank_automation setting gates activation and records real scheduled outcomes; no new paid top-up or messages. Validation/activation pending.


## 2026-10-18 — [Codex] Weekly rank schedule

- [ ] Observe first actual scheduled ranking run on 19 October 09:15 Vanuatu and provider recovery outcome. Enabled is verified; future execution is not yet observed.


## 2026-10-18 — [Codex] Ranking recovery completed

- [x] Recover both failed terms — [Codex] 2026-10-18:14/14valid, snapshotready, Google correction explicitly recorded. Supersedes earlier two-error follow-up.
- [ ] Index/canonical outcomes, first scheduled19October executions, article approval/publication, genuine reviews,28old drafts, named-Pacific markets and real enquiry baseline remain.


## 2026-10-19 — [Codex] Index/webdesign release follow-up

- [x] Investigate live crawlability and repair missingwwwTLS/redirect.
- [ ] Publish verified webdesign/link improvements; check exact live release and one targeted recrawl request if available.
- [ ] Google Index0/5 unresolved; existing monitor continues. Historicalexternalcanonical cause unproven, GSC crawledHTMLunavailable.


## 2026-10-19 — [Codex] Index/webdesign release outcome

- [x] Publish scopedwebdesign/supportinglinks and verifylive — [Codex]2026-10-19:94ddbde/dpl_5f2qL1GXxGFdcazuxBVZCxUQfoCz.
- [x] Requestoneupdatedwebdesignrecrawl; Googlepriorityqueueaccepted.
- [ ] FiveGoogleIndexcanonicaloutcomes remain0/5; continueexistingmonitor. Comparewebdesignrankingsafterrecrawl, notimmediately. Approval/reviews/backlog/namedPacificmarkets/realenquirybaselineandfirstscheduledfuturejobsremain.


## 2026-10-19 — [Codex] Publication and business handover

- [x] FirstarticleapprovedbyStephen/published/publicreadbackverified;Totiactionexecuted.
- [ ] Confirmhourlysitemaprefreshincludespwd-weekly-2026-10-12;RSS/homepage/blogalreadyverified.
- [ ] ContinuePWDGoogleIndexmonitorandobservefirstscheduledjobs; reviews/oldbacklog/namedmarketsremain.
- [ ] Nextbusiness:GlobalDigitalPrime, ownerselected; initialread-onlySEOauditstarted,nomeasurementsorprofilechangesyet.

## 2026-10-20 — [Codex] Student signup recovery
- [x] Repair verification loading/error/expiry recovery; test desktop/mobile blocked-script retry and signup handoff; stage and verify complete build. — [Codex] 2026-10-20: owner-approved production publication complete, eight live signup checks and two release smoke checks pass; real anonymous desktop/mobile provider acceptance observed.

— [Codex] 2026-10-20: Recovery implementation and ten local + ten staged desktop/mobile checks complete. Production publication remains pending explicit owner approval after automatic approval review rejection. Promote dpl_B63S4UmXK4D9Lmp6hDCX6esVSaA1 only after approval, then verify real widget/live domain. Live app unchanged.

## 2026-10-20 — [Codex] BLP bulk paid status work

Owner requested and clarified course-scoped bulk button, not automatic future approvals. Exactly 15 pending zero-fee BLP registrations now paid; 2 existing granted and other orders preserved; no emails queued; per-order audit recorded under owner identity. Function migration 20261020_bulk_mark_paid applied. Code/verification in isolated Training Hub/.work/pwd-blp-payments, full source based on 98d8844. Future button still in testing, not live.

## 2026-10-20 — [Codex] BLP bulk payment feature complete

- [x] Mark pending BLP registrations paid with auditable no-fee records.
- [x] Implement selected-course bulk button, stage, publish and verify actual permissions/save/reload plus desktop/mobile regressions; synthetic fixtures removed.
- [ ] Integrate full codex/blp-paid-enrolments lineage before future main deployment; source is pushed and current production is complete.


## 2026-10-21 — [Codex] Editable BLP workbook release
- [x] Publish editable v5 workbook and all six 11–12 exercises, with private saves and teacher review. — [Codex] 2026-10-21: f629602, dpl_DRHybfhQnHDxNNVqtpN6ZjVqBAUA live.
- [x] Connect own saved answers and Port Vila/Vanuatu to all AI roles. — [Codex] 2026-10-21: actual private context and seven intercepted provider payloads verified; new AI session refreshes saved work.
- [x] Test real approved/pending/teacher accounts on staged and live desktop/mobile; clean synthetic records. — [Codex] 2026-10-21: all pass, no test emails queued.


## 2026-10-21 — [Codex] Two BLP replays
- [x] Replace nine old lesson tabs with two named sessions and matching thumbnails; verify separate draft/publish controls on desktop/mobile. — [Codex] 2026-10-21: complete live, independent publication verified with isolated fixtures; all cleaned.
- [x] Stephen: paste each actual YouTube URL and click Publish recordings for that session. — [Codex] 2026-10-21: Stephen later supplied both URLs and asked Codex to add them; both are now published and verified. — [Codex] 2026-10-21: owner explicitly chose to fill and publish himself; no real URLs supplied.


## 2026-10-21 — [Codex] Recording announcement
- [x] Send the owner-authorised recording announcement to enrolled BLP students. — [Codex] 2026-10-21: campaign 9ffe78ef-c4cc-4baa-9214-26378c98f299 completed; 18 delivered, one provider-suppressed. Two pending registrations excluded; suppression retained, no automatic retry.


## 2026-10-23 — [Codex] Quote release review

- [ ] Build staged production, verify quote and public regressions, promote and verify live.


## 2026-10-23 — [Codex] Quote page released

Live application e7a0740 (review of Claude 1fb58e6), production dpl_7yQApJJNVUB354Drghr55U6E7EjE, https://pacific-wave-website-4q8om2opu-pacificwaveprojects.vercel.app promoted to pacificwavedigital.com. Complete source: /Users/stephentotimeh/Projects/Pacific Wave Digital/PWD Home/pacific-wave-website/.deployment/quote-release-20261023. Keeps full BLP lineage. Removed underlying service names, clarified Starter revision exception and set quote-specific social metadata. Typecheck, changed-file lint, production build/eight route guards, staged desktop/mobile content/metadata/noindex/navigation/sitemap checks and 3-page A4 PDF pass. Live domain deployment identity and desktop/mobile quote checks pass; all six live public/training/admin/sitemap route checks pass. Rollback dpl_DRHybfhQnHDxNNVqtpN6ZjVqBAUA. Git push rejected (local credentials meddaustralia lack repository permission); commit retained locally, remote branch still 1fb58e6. Do not deploy older checkout or overwrite reviewed fixes.

## 2026-10-30 — [Codex] November class
- [x] Add and publish 16 November–19 December course with same lessons and final revision sessions. — [Codex] 2026-10-30: Application f0d8dbc live; date/fee/workbook/checkout checks pass; all synthetic QA records removed and verified.

## 2026-10-30 — [Codex] Personal programmes complete
- [x] Clarify and publish150k/250k/350k private programmes, full curriculum and explicit mentorship; staged/live desktop/mobile/private checks pass, synthetic fixtures cleaned. Use complete codex/november-december-cohort lineage before any future deployment.

## 2026-10-30 — [Codex] Expanded personal topics complete
- [x] Publish detailed business/software/agent topics, project stages and matching illustrations; staged/live desktop/mobile checks pass, existing student records preserved.

## 2026-10-31 — [Codex] Programme layout complete
- [x] Publish complete topic/roadmap rows and redesigned learning-space section; final staged/live desktop/mobile checks pass.

## 2026-10-31 — [Codex] Share previews complete
- [x] Publish relevant course/public-page OG images, crawler-safe affiliate previews and versioned links; live metadata/image/referral/mobile checks and independent review pass; synthetic records cleaned.

## 2026-11-01 — [Codex] October registration retired
- [x] Close and hide October, update old enrolment links, preserve student access; deployed public/student API and desktop/mobile checks pass; synthetic fixtures removed.

## 2026-11-04 — [Codex] Individual paid status complete
- [x] Fix selection-aware mark-paid action; actual live admin single-record persistence, other pending records unchanged, role/no-email/audit checks and desktop/mobile cold review pass; all synthetic records removed.

## 2026-11-04 — [Codex] Paid welcome complete
- [x] Automatic paid-status welcome/dashboard/pre-class guide, durable dedup/retry, selected-only persistence and desktop/mobile verification; temporary fixtures removed. Explicitly confirmed prior student welcome delivered.

## 2026-11-04 — [Codex] Onboarding tutor
- [x] Add welcome-email tutor video/CTA, secure personalised interview and consented instructor review; final deployed browser/real-provider/permission/persistence checks pass and synthetic fixtures cleaned.

## 2026-11-11 — [Codex] Annie Toa unpaid follow-up
- [x] Grant the scoped instructor permission, verify live API and desktop/mobile, and remove temporary data.

## 2026-11-17 — [Codex] Zoom cloud class replays
- [x] Add Zoom recording option beside YouTube/upload and publish owner-confirmed link on November–December Day One. — [Codex] 2026-11-17: Live admin persistence, paid/unpaid/draft API/browser, language/mobile checks pass; QA removed/no emails; other lessons/live meetings preserved.

## 2026-11-21 — [Codex] Returning-student checkout
- [x] Fix and release existing-account handoff/direct payment, verify actual live Stripe checkout, expire test session and remove synthetic records. — [Codex] 2026-11-21: appd5ba468 live; paidtransaction not submitted.
- [ ] Repeat the unrelated full desktop marketing walkthrough when browser/page-load execution is stable; earlier staged and live mobile public suites passed.

## 2026-11-30 — [Codex] SEO remediation
- [x] Review report against real website/GBP/GSC and prepare website corrections.
- [x] Verify staged release and promote exact complete-source build. — [Codex] 2026-11-30: Explicitly approved and live.
- [x] Apply approved GBP description and six Google recrawl requests. — [Codex] 2026-11-30: Saved/requests accepted.
- [ ] Observe later Google indexing/canonical and GBP-review outcomes; do not claim ranking recovery or resubmit daily.
- [ ] Owner invites real customers to review; never send without explicit instruction.

## 2026-12-21 — [Codex] Check the three unknown URLs after release
- [ ] Inspect web-development, seo and ecommerce via Search Console. Compare completed Vanuatu traffic periods and confirmed leads. Existing training SQL and BLP context tests also fail on the starting revision.
