# Decisions

## 2026-09-30 — [Claude Code] Public forms use the shared PWD bot-defence layers

CAPTCHA alone is porous (tokens are purchasable) and honeypots are skipped by current bots,
so every public form runs cheap signals (honeypot, fill time, content sanity) first, then
server-verified Turnstile that fails closed, then the durable per-IP limit, and only then
saves and emails the owner. One Cloudflare widget is shared across PWD sites; hostnames are
added per site. Soft signals are flagged in the notification, never auto-deleted.

## 2026-09-15 — [Codex] Review scope

Readiness assessment only: preserve application code, branches, and production data. Fix authorization and lead capture before launch sign-off. Verify target Supabase/Vercel environment before changes; historical project references conflict.

## 2026-09-15 — [Codex] Authorized repair scope

Stephen subsequently authorized fixing the readiness issues. Implemented local repairs; production rollout must follow the tested migration. Preserve unrelated tenants and marketing history. Await the replacement management token Stephen agreed to provide.

## 2026-09-15 — [Codex] Training preview safety and registration design

Use dedicated private PWD training tables and the confirmed cohort JSON; protect duplicate registration with a unique normalised-email/cohort constraint and privately mapped receipt references. Do not overwrite anonymous repeats. Payment remains manual. Preview mail is sandbox-only and credentials are scoped to the deployment. Production needs an explicitly reviewed fresh build/environment, not promotion of the sandbox preview.

## 2026-09-15 — [Codex] LMS access model

Students receive dashboard/introduction access after ordering; paid lessons require verified bank payment or server-confirmed Stripe payment. Dedicated private PWD LMS tables; server ownership checks on every student request. Existing campaign remains, with checkout linked into training centre.

## 2026-09-15 — [Codex] Mentorship programme

Owner requested VUV 25,000 for three months; presented as one total fee. Schedule agreed individually after payment, with private per-enrolment lessons and replays retained after mentoring ends. Private storage replaces unlisted YouTube for individual recordings. Closed business course has no public price until launch details are supplied.

## 2026-09-15 — [Codex] Corrected mentorship package

Supersedes the previous VUV 25,000 note: owner corrected price to VUV 250,000 total for three months. Includes building one software project during the programme and three free months of Digi Assist AI Pro. Pro activation is arranged by the team; the website does not provision Digi Assist entitlements automatically.

## 2026-09-15 — [Codex] Group communities and account emails

Paid group-course students share lounge discussions; instructors (active site admins/super admins) manage announcements and public/private subgroups. Private mentorship remains separate. Existing verified accounts must receive sign-in instructions when signup is retried, never silently claim an email was sent. Account mail shows course recommendations and records provider receipts for admin delivery checks.

## 2026-09-15 — [Codex] Student profile privacy and dashboard

Student profiles and photos are private to their account, not published in course chat. Profile fields are optional except full name; editing them never rewrites past purchase details. Photos are decoded, cropped to 384px WebP and served through signed private URLs. Dashboard schedules and results use owned enrolment records, including individually assigned mentorship sessions.

## 2026-09-16 — [Codex] Training email correspondence

Use existing Resend sender and admin Campaigns area for course follow-ups, with explicit draft/review/send. SMS stays in Vanuconnect. Replies stay in steve@ inbox. Campaign audiences are limited to training-associated verified accounts and opted-in legacy leads, never all auth.users from the shared project. Persist per-recipient status and unsubscribe preferences; do not resend uncertain sends beyond provider idempotency lifetime.

## 2026-09-18 — [Codex] Owner activity notifications

Stephen wants website account/form activity at steve@pacificwavedigital.com. Use separate account summaries rather than BCCing credentials or verification/reset links. Public course caching contains only published metadata; student information stays uncached and authenticated.

## 2026-09-18 — [Codex] LMS administration expansion in progress

Building manual package access, course coupons and advanced assessments. Manual grants use explicit granted/revoked status and zero collected amount; paid orders remain untouched. Coupon allocations are serialized in PostgreSQL and consumed when applied, not on payment; one per order. Questions and settings are snapshotted per server-timed attempt; answer keys stay server-side. Eight question types include instructor-graded essays. Existing MCQ data remains supported. Migration not yet applied; verification/release pending. Memory CLI remains unavailable due missing numpy; shared markdown updated.

## 2026-09-18 — [Codex] Package access and assessment rules

Manual package assignment selects existing verified training accounts by email and one or more courses; it is not a new bundle storefront. Grants record zero collected payment with explicit granted/revoked statuses; real paid/refunded transactions are not overwritten. Coupon redemption consumes an allocation when applied to an order, uses one code per order, snapshots amount/currency and expires any open Stripe session before repricing. Questions/settings are snapshotted per attempt; student question text is released only after the server starts/resumes the attempt. Essay feedback appears in the lesson attempt history. Automatic question scoring is all-or-nothing per question; no partial automatic credit. See docs/LMS-ADVANCED-ADMIN.md.

## 2026-09-18 — [Codex] Lesson thumbnail handling

Lesson artwork uses private course-scoped storage paths and one-hour signed URLs for admins and the existing authorized lesson list. Uploads accept decoded JPG/PNG/WebP up to 3 MB, strip metadata and become 960×540 WebP. Save attaches/removes the path; old files are retained because duplicated lessons can share artwork. Artwork does not publish a lesson. The admin label is Draft until published; students see Coming soon for unpublished lessons.

## 2026-09-22 — [Codex] Training deployment recovery

Production application source must be committed alongside SEO before Git production deployment. Required-route build guard and combined SEO/training browser coverage protect against partial application releases.

## 2026-09-22 — [Codex] Simplified training enrollment

User requested signup-first CTAs and immediate account access without mailbox confirmation. Implementing training-only new-account creation (existing users unchanged, shared Supabase auth settings unchanged), required name/phone/location/attendance/consent, pending enrollment at the server-side course price, immediate password login, and non-blocking welcome email. Payment/grant checks still protect paid lessons. Verification in progress.

## 2026-09-23 — [Codex] Course communication privacy and delivery

- Community messages/mentions notify inside course conversations with unread badges; no automatic chat email campaign.
- Group courses support course lounge, instructor announcements and instructor-managed private groups. Mentorship gets one private room per paid/granted enrollment, with fixed student membership; instructors can access it, other mentees cannot.
- Community attachment storage is private. Downloads proxy through current course/group authorization; membership removal or refund revokes access. Accepted images are re-encoded; up to three files per message, 4 MB per file.
- Eight-second foreground feed polling and fifteen-second conversation count updates; browsing older history pauses live feed replacement. Mention names/IDs come from the current room roster, without exposing student emails.

## 2026-09-25 — [Codex] Course-wide video tutors

All paid/granted courses automatically expose onboarding, class assistant, business-development and branding roles. Reuse authorized Digiassist Anam personas only as avatar/voice/model sources; build PWD-specific ephemeral prompts with verified student/course context. No shared persona edits. Student/course notes are editable and shared across roles; recent device transcripts are explicitly unverified context, never grades. Private lessons stay enrollment-scoped, no answer keys/payment/identity documents enter prompts. Per-user atomic reservation: one active 15-minute session, eight starts per rolling day. Minimize within a course; leaving it ends the session. Wait for the Anam data channel before enabling typed questions (stream readiness alone drops early input).

## 2026-09-25 — [Codex] Specialist coaching roles

User authorized the three recommended additions. Seven roles use the existing private context and shared eight-session allowance. Sales and marketing reuse the strategy avatar; project review reuses the technical tutor avatar. Sales role-play is fictional practice, marketing cannot publish, and project feedback is formative based on shared text rather than unseen files or URLs. No new provider credentials required.

## 2026-09-26 — [Codex] Structured onboarding and meeting lifecycle

Fixed cohort schedules come from the linked cohort config; October curriculum reuses the public outline. Personal practice does not reschedule classes. Explicit Complete onboarding is once per student/course and only accepts a nonempty two-sided dialogue; ordinary ending/interruption permits retry. No retroactive completion of earlier sessions. Coaching availability follows published course end boundaries, with an admin date override and unknown-end courses retaining paid/granted access. Student camera is optional local-only preview alongside Anam in equal tiles, never uploaded or recorded. Seven distinct generated meeting illustrations use the actual configured avatar references; prompts retained.

## 2026-09-27 — [Codex] Voice-only coaching and private report delivery

Use one account-level saved consent across courses; preserve per-course onboarding completion. Anam tools are ephemeral per-session, with awaited authenticated live research. GPT-5.4 hosted web search and DNS-pinned link verification support current sourced guidance. Keep transcript-only summaries separate from supplementary research. Queue reports in Supabase with leased retries and idempotent Resend delivery to the student's account only. All reports/PDFs remain private. Reuse the private recording bucket for course-owned cohort uploads while retaining assigned-student mentorship guards.

## 2026-09-29 — [Claude Code] Affiliate commissions via database trigger
**Context:** Orders become paid in four places (Stripe `fulfill`, admin bank review, 100% coupon RPC, grants). **Decision:** Create commissions in an AFTER UPDATE OF status trigger on `pwd_lms_orders`, with attribution stored on the order (`affiliate_id`) from a server-set httpOnly cookie. **Reason:** One place covers every payment path and future ones; referral cannot be forged client-side and never blocks checkout (best-effort attach). Owner chose: application + approval, 15% of amount paid, manual payouts, no buyer discount.

## 2026-09-30 — [Claude Code] Instructors and student messaging design (owner-approved)
**Context:** "Instructor" was any admin on every course; chat was course-scoped only. Owner wants per-course instructors with their own login/profile and LinkedIn-style student DMs.
**Decision:** Phase 1: `pwd_lms_course_instructors` (many per course), same Training Centre login, admin Instructors tab (invite by email + assign courses), instructor profile (title/bio/expertise) shown on course pages, `/training-center/teach` workspace with FULL teaching control for assigned courses (roster, lessons, recordings, quizzes, grading, announcements, groups, messages) but no payments/banks/coupons/affiliates. Chat instructor powers = assigned instructor or admin. Phase 2: student directory of ALL students (visible by default, can hide; never email/phone), connection requests (accept/ignore, 30-day re-send block, daily cap), 1:1 DMs reusing chat engine, instructors↔their students DM without request, Messages tab; email for requests + one unread-DM reminder after 1h (opt-out); DMs private — admins see only reported conversations.
**Reason:** Owner chose all recommended options 2026-09-30.

## 2026-10-01 — [Codex] Private BLP workshop approval
Owner confirmed no participant fee and admin approval before access; forwarded links must not grant access. Use existing pending → granted/revoked enrollment records with an explicit requires_approval flag, admin participant queue, and no payment/coupon bypass. No OTP is needed for this approval-based path. Private participant eligibility controls discovery/DM/read/download/notification access, even for old connections. Active private participation takes priority over a public enrollment; assigned instructors retain access.

## 2026-10-01 — [Codex] Approved BLP student resources
Owner explicitly requested all three approved v4 PDFs, including facilitator/course guide, in the student dashboard. Store in private bucket and stream only to approved BLP enrollees, with View/Download. Admin approval is the selected eligibility mechanism; no OTP issued. The shared page is unlisted/noindex, while actual learning/chat/resources remain enrollment-protected.

## 2026-10-01 — [Codex] Private-course email scope
Owner requested no other-course promotions or generic payment language for private BLP participants. Private-course account emails skip the catalogue entirely; BLP welcome and approval updates use its branding, schedule, workshop dashboard and eligibility instructions. Public-course recommendations remain unchanged. No old emails are resent.

## 2026-10-01 — [Codex] Locked BLP topic previews
BLP topics without a linked/uploaded recording display a darkened image with lock icon and “Recording coming after training”. Selecting a topic shows the instructor upload notice, without the workbook activity or completion button. Uploading/linking the recording restores the normal player and completion flow. Progress API rejects completing an unrecorded BLP topic; other courses retain their existing behavior. Two targeted tests (including API denial/no progress write), lint/type/build, all nine topic views on desktop/mobile and eight required public release checks passed. No migration or existing progress deletion.

## 2026-10-01 — [Codex] BLP session recording administration
Use the existing private recording uploader and shared lesson editor for all nine BLP sessions. Add explicit upload/save/publish instructions and per-session pending/available/draft status; leave shared course enrollment selected for all approved participants. Actual private storage limit verified at 500 MB with MP4/WebM MIME types. Instructor assignment exists; no separate BLP upload subsystem or migration needed.

## 2026-10-03 — [Codex] October digital workbook implementation

Added 12-lesson October workbook source, course component, authenticated save/export API and additive migration. Scope: participant-private answers with optimistic concurrency, blank PDF and workbook-with-answers PDF export. Source content and DOCX master live in Training Hub/Vanuatu October 2026/workbook-v1. Implementation is under verification; no live release claimed yet.

## 2026-10-03 — [Codex] Workbook visibility and supported learning

Stephen requested actual cover entry card, assigned-instructor read access and per-student AI workbook context. Implementing course-scoped read-only teaching review, bounded labelled session-start AI excerpts and clear student sharing notices. Other students remain denied; no instructor write capability. Verification in progress.

## 2026-10-03 — [Codex] Course languages prepared; translation permission pending

Stephen requested English-default course page with Bislama/French and original-language workbook answers. Found existing Language Hub Bislama gold references (grammar.md, glossary.md, examples.md with 152 curated pairs). Prepared context-based selector, browser-local preference, course/workbook/faculty/community interface translation hooks and AI session language; student answer values/IDs remain unchanged. Prepared scripts/localization/source.json (875 authored strings, no learner data) and documented generation script. bi.json/fr.json are EMPTY placeholders: DO NOT PUBLISH unfinished language work. Automatic approval review rejected sending authored course text + private gold references to Anthropic because this payload/destination was not explicitly authorised. No external generation occurred; script saved for review only. Ask Stephen for approval before running or any indirect transmission. Type/lint/build and six focused tests pass. Live remains main 34e34e3.

## 2026-10-03 — [Codex] Gold translation transfer approved

Stephen explicitly approved authored course text and private gold Bislama reference transmission to Anthropic through the existing service. Prior transfer approval blocker resolved. Generation running; no student data included. Verify coverage/content and language switching before publishing.

## 2026-10-04 — [Codex] Course-first student lists

Stephen requested Students show courses first, then only the chosen course roster. Implemented course drill-down/back navigation, separate no-course account entry, scoped proof/reminder/bulk-contact lists, and selection reset on course change. Existing CRM features retained. Verification in progress; no student data changed or messages sent.


## 2026-10-04 — [Codex] Zoom classroom handoff
Use same-account Zoom Meeting SDK client view for desktop/mobile; instructors host in Zoom. Credentials remain server-only; no contact/recording scopes or paid Video SDK. Encrypted invite pwd is not a plain passcode. App creation requires pending browser security confirmation.


## 2026-10-05 — [Codex] Zoom connection verified
App creation approval resolved. Production secrets/migration and 12-session October meeting configured; first lesson published. Real temporary-student endpoint returned 200, corrected passcode, desktop/mobile real SDK pre-join screen verified. Ten release checks pass. QA Join explicitly accepts Zoom terms; separate confirmation pending, deployment proceeds. No full audio/video claim.


## 2026-10-05 — [Codex] Reusable classroom branding
Use shared PWD shell with lesson thumbnail → course artwork → generic training fallback; course/lesson titles and Vanuatu schedule supplied from existing course data. Desktop panel/mobile banner, focus view preserving iframe, native keyboard modal. User reports successful joining. Verification/publication in progress.


## 2026-10-05 — [Codex] Live-day access and replay lifecycle
User requests Zoom for all twelve days, no live-only completion, and uncropped artwork. Confirmed all twelve existing meeting links; days 2–12 are drafts with empty content/quiz/recordings. Publishing these scheduled lessons under explicit request, retaining enrolment checks. Shared live-recording guard prevents completion until replay; wide artwork uses contain and stacked mobile card. Verification in progress.


## 2026-10-05 — [Codex] Course Challenges in progress
Building Challenges under AI Faculty, private evidence submissions, course-scoped instructor review and admin prize publication/fulfilment. Earliest verified achievement after closing wins; ties use submission time. Awards serialize and respect prize capacity. Configurable drafts for affiliate week 1/2, business launch and first customer. Prize preference asked; no unconfirmed cash commitment.


## 2026-10-05 — [Codex] Challenge prizes approved
Stephen approved VT 2,000 + one Pro month for Week 1 (5–11 October), VT 1,000 + one Pro month for Week 2 (12–18 October), total VT 3,000/two Pro months. Seeded these two published challenge records; business-page/first-customer ideas remain drafts. RLS/service-only schema applied; no cash transfers/subscription changes. Build passed after clearing generated cache to recover disk space. End-to-end verification underway.


## 2026-10-05 — [Codex] Storian participation and AI milestones
User requests Storian AI rewards and weekly participation awards. Implementing a 20-point staff-verified rubric (attendance/recording engagement, activity, contributions, peer support), practical-work/contribution tie-breaks, explained final ties and one participation prize per student/course. Existing affiliate races retain chronological ranking. Proposed four weekly Storian months plus one practical AI milestone month; awaiting exact prize-count approval before publication.


## 2026-10-05 — [Codex] Five Storian prize months approved
Stephen explicitly approved the pending four weekly Participation Champion prizes plus one Put AI to Work prize, one free Storian AI month each (five total). Publishing the exact five prepared records for the October course. Existing affiliate cash/Digi Assist prizes and two unrelated drafts stay as configured. No subscription credits issued automatically.

## 2026-10-05 — [Codex] Ordered class recordings
User requests multiple YouTube links per class via Add another video. Store up to 20 normalized ordered IDs, maintain legacy first ID, show one active student embed with numbered parts. Existing private mentorship and publication/enrolment protections remain. Live class 1 had no saved link/upload at inspection; no video URL invented or existing class content changed.

## 2026-10-05 — [Codex] Independent recording publication
User requests recording controls separate from live settings. Separate form and narrow API update only replay fields; Publish recordings releases, Save recording draft saves and hides, Unpublish hides without altering live meeting. Existing replay visibility preserved by additive default-true flag. Approved course/lesson access still required; unpublished replay IDs, uploaded-video availability, new signed links and completion are withheld. Prior signed media URLs retain original expiry. Lesson metadata saves omit recording fields.

## 2026-10-06 — [Codex] YouTube previews and identification
Show real YouTube thumbnail cards before player load; keep one selected iframe and the existing privacy-enhanced domain. Scope strict-origin-when-cross-origin to YouTube iframe/link so global no-referrer stays unchanged elsewhere. Basic embeds need no API key. YouTube verification cannot be bypassed or guaranteed away; same-video external fallback helps complete its own sign-in. Both actual published Class 1 IDs returned official oEmbed 200.

## 2026-10-17 — [Codex] Preserve current service canonicals and repair stale crawl through verification

- Current public service HTML declares correct self-canonicals in head with HTTP 200 and no observed external redirect for browser/Googlebot user agents. Do not introduce competing HTTP canonical headers or change bot serving speculatively.
- Add missing homepage canonical only on its route, preventing layout inheritance from canonicalising unrelated pages to home. Correct business schema with owner-confirmed address/phone and omit unverified geo coordinates.
- Deploy complete current source including Oct 14 signup protection; original historical checkout is dirty and unsafe as a deployment source.

## 2026-10-17 — [Codex] Service intent owns one URL

- One combined AI/business-automation page covers assistants and connected workflows, avoiding two overlapping thin pages. Hosting/maintenance has a separate scope and search intent. Existing seven service URLs retain their mapping.
- Prioritise Vanuatu commercial relevance plus useful regional service information. GSC disclosed queries are sparse and omit most clicks, so no volume/rank-demand claims or mass country pages. No changes to ads, paid providers or customer data.

## 2026-10-17 — [Codex] Enquiry measurement definitions

- Count generate_lead only after HTTP 201 with server-generated persisted receipt; deduplicate that receipt locally without sending it to Google. Notification may remain pending without losing saved lead. Phone/WhatsApp clicks are contact intent, not connected calls/conversations.
- No enquiry PII or full destination URLs in custom event dimensions. Preserve training analytics opt-in and exclude private routes. Existing automatic GA form events do not define successful leads.
- Keep verified QA evidence; production QA deletion requires explicit approval after auto-review rejection. No bypass share link or production-credential QA server created.

## 2026-10-17 — [Codex] Factual project evidence in progress

- Added server-rendered internal PWD Training Centre case study, portfolio feature and links from web/software development and AI automation; canonical/Article/breadcrumb metadata and sitemap inclusion. Uses verified platform capabilities; no usage/outcome metrics, client endorsement or private workshop details.
- Existing portfolio claims need owner substantiation; no expansion of those claims. Validation and release pending.

## 2026-10-17 — [Codex] Visual redesign implementation

- Four custom Higgsfield artworks completed; eight real public desktop/mobile homepage captures for the three owner-selected clients and PWD training centre. Image-led project collection and reusable browser/mobile preview frames; case-study heroes include real screenshots and descriptive metadata imagery.
- Custom art added across homepage, about/products/contact/blog, service hub, nine service-detail heroes and quote form. Public marketing stylesheet scoped away from private training tools. No generated client UI or invented results. Optimisation/build/browser checks pending.

## 2026-10-17 — [Codex] Owner-confirmed generic claims removed

- Stephen confirmed the three named testimonials and headline statistics “are generic not real.” Removed the testimonial array/section, both homepage number rows, repeated TechStack outcome/support metrics and About project-count claims; replaced ten-plus-years badge with actual Port Vila location. Existing verified client project showcases provide factual evidence. Hosting hub now scopes monitoring/support instead of promising 24/7 service.
- Review requests remain drafts. Audit identifies separate unsourced percentage results in three blog articles and unverified historical/product claims for factual review; no CMS or Google writes made. Validation/release pending.

## 2026-10-17 — [Codex] Remaining source trust corrections prepared

- Removed unsupported founding/launch years and award claim; replaced timeline with verified project links. Conceptual artwork no longer captioned as actual staff or Stephen’s portrait.
- Product cards now use bounded descriptions, accurate client/product distinctions and direct information/enquiry links instead of conflicting Live/Beta labels. Removed unsupported TrainerSim sports-feature card. Current Akwaaba public site supports Twi/English assistant description; VanuWay product site is public despite older company KB status. Avoided substituting unverified launch claims.
- Root metadata no longer claims market leadership. Broad shared AI service wording scopes human escalation. Three audited CMS result blocks saved with originals and verified. Validation/release pending.

## 2026-10-17 — [Codex] Local editorial image resolution

- Retain original CMS content/URLs and resolve exact image URLs at shared blog read boundary to versioned local assets. Avoid broadening allowed remote hosts. Unknown/failed covers recover to local topic artwork. Homepage uses server component slot to keep current posts visible without JS; all public cards share compact responsive layout.

## 2026-10-17 — [Codex] Payment service eligibility wording

- Market payment integration for Vanuatu without claiming every provider directly onboards Vanuatu merchants. Stripe/PayPal require eligible account/country/settlement checks. Mobile-money merchant QR/manual confirmation differs from an automated gateway; promise automation only with supported access and approval. Use authentic logos with no claimed partnership. Service-page content is marketing only; existing live payment configuration remains unchanged.

## 2026-10-18 — [Codex] Weekly article repair in progress

- Authorised weekly PWD cloud draft generation and private approval dashboard; existing cron secret/admin auth retained. Twelve distinct source-backed briefs and persisted focus keywords. Save Draft corrected to force unpublished; local covers verified. No article published. Verification and activation pending.

## 2026-10-18 — [Codex] Weekly blog verification and approval boundaries

- First real draft158210f2-416e-4efe-96bd-b167aca14d72 fact-reviewed and held unpublished; repeated runs reuse it.14mapped keywords saved without invented volumes. Existing cloud credentials/cron enabled status verified. Six focused tests pass. Existing worker retirement localb89fda6; no remote configured in BuildProfitAI. Weekly PWD approval is the existing PWD Blog editor, no new Toti Room card or automatic publisher. No emails/Google/video/other-site changes. Final source build and cloud activation verification pending.

## 2026-10-18 — [Codex] Weekly PWD scheduling and approval ownership

- Use the website’s existing protected Vercel cron infrastructure and credentials; this avoids the broken local unauthenticated admin call and works while the Mac is off. Daily checks create at most one draft per Monday-based Vanuatu week. Preserve existing admin protection, no auto-publish or outgoing notifications. PWD’s Blog editor is its explicit approval surface; no new Toti Room card is required. The existing shared publisher remains unchanged for other brands.
- Private seo_settings CAS records store lease/provenance; public keywords contain only reader topics. Current source retrieval and mechanical quality checks assist human factual review, never guarantee accuracy or rankings. Originality checks do not establish measured search volume. Use per-command GitHub owner identity for PWD without switching a shared global MEDD account.

## 2026-10-18 — [Codex] Toti Room central approval requested

- Stephen wants all business SEO records and approvals in Toti Room. Supersedes PWD-editor-only decision above. Adding private immutable article snapshot/fingerprint cards to existing owner-only pending_actions; worker verifies the card before reporting ready. No publisher or approval bypass; publication remains a separate checked step after the owner approves. Existing article stays unpublished.

## 2026-10-18 — [Codex] PWD DataForSEO service

- Stephen requested measured rankings in Toti. Added fixed PWD/Vanuatu2548/English/desktop/depth100 owner-authorised manual service with exact-origin CORS, existing admin+Toti-operator checks, private daily CAS lease, deterministic per-keyword history IDs, one completed batch/day and at most two attempts. Credentials remain existing server env. No cron or credit purchase. Rank extraction uses organic rank_group and strict hostname matching; stores returned coverage/task/time/cost, not fabricated missing positions. Existing PWD SEO Hub guards mixed provenance/competitor JSON. Six focused tests/type/changed-filelint/build8guards pass. First attempt saved6of14; slow checks recovering with bounded40s/concurrency3. Verification/deployment pending.

## 2026-10-18 — [Codex] Paid rank checks remain explicit and bounded

- Manual owner refresh only, no paid requests on dashboard load and no recurring paid schedule. One completed PWD/Vanuatu/English/desktop batch per local date, two bounded attempts reusing saved IDs. Keep14tracking/active targets separate from5paused historical rows. Positions are organic rank_group with hostname matching and actual returned coverage; provider errors are unavailable rather than out-of-range. No inferred other-country/global/Maps rank. Private provenance is stored alongside rank rows and current snapshot; the legacy PWD competitor-array reader is guarded for compatibility.

## 2026-10-18 — [Codex] Weekly automatic rank scheduler requested

- Stephen explicitly authorised recurring weekly DataForSEO measurements in Toti Room. Supersedes manual-only decision. Reuse existing protected cron/credentials and existing daily idempotency. Monday09:15Vanuatu primary,10:15missing-only recovery; one completed batch/day and two attempts maximum. New private rank_automation setting gates activation and records real scheduled outcomes; no new paid top-up or messages. Validation/activation pending.


## 2026-10-18 — [Codex] Weekly rank schedule

User-authorised weekly cloud updates supersede the earlier manual-only decision; Monday 09:15 Vanuatu plus bounded missing-only 10:15 recovery. Existing credit, no automatic purchase.


## 2026-10-19 — [Codex] Index outcome versus current repairs

Repair verified current defects (wwwTLS/redirect, crawlable supporting links) and strengthen real service proof. Preserve correct canonical URLs and existing indexed content. Do not invent historical compromise/rootcause, change/slugs/noindex to forcecanonical, repeatedlysubmitURLs or declare GoogleIndex success from a live test. Webdesign uses staticserverrenderedcontent and realexistingassets.

## 2026-10-20 — [Codex] BLP bulk paid published and live acceptance passed

App 9fbf5d7, production dpl_HabQfC6SDH1yzQSNqM6DahRXa4h3 live on pacificwavedigital.com. Full source in Training Hub/.work/pwd-blp-payments on pushed codex/blp-paid-enrolments. All six local/staged/live desktop/mobile browser regressions pass, as do four SQL behavioral tests, two BLP privacy tests, type/changed lint and complete local/remote builds with eight route guards. Actual admin/student/instructor API permissions and desktop/mobile change/save/leave/reopen/hard reload verified on local/stage/live with temporary synthetic fixtures; all cleaned, no emails queued. Exactly 15 real pending BLP no-fee registrations marked paid; existing 2 granted and other registrations preserved, per-order audit under owner identity. Future enrolments remain pending; bulk button is per selected course with preview/reason/confirmation, up to 1000 snapshot IDs, idempotent atomic audit, active-card-checkout skip and no emails/charges. Paid manual grants remain revocable. Report docs/BLP-BULK-PAID-2026-10-20.md; private evidence in ignored .deployment/blp-bulk-evidence. Prior source/root handoff updated to avoid old-lineage deployments.


## 2026-10-21 — [Codex] BLP saved workbook and AI context
Use existing course/user-scoped workbook storage and revision RPC for BLP v5, without a migration. All tutor roles get labelled, bounded saved answer excerpts at session start; never other students or courses. Default BLP learning context is Port Vila, Vanuatu; preserve explicit profile location and do not infer citizenship/residency/eligibility. Approved v5 PDFs are privately bundled for enrolled course users.


## 2026-10-21 — [Codex] BLP replay structure and publication ownership
Stephen wants exactly two replay lessons: Morning Session and Afternoon Session. He will enter their YouTube links and publish each separately using the existing recording editor. Keep links blank until supplied; retain the editable workbook and teaching curriculum. Do not restore nine old lesson tabs with the seed.


## 2026-10-21 — [Codex] Recording links and thumbnail path rule
BLP morning JtBMs3IFGfY and afternoon rQK8ceenl9M are now live, superseding the earlier owner-will-fill note. When attaching lesson thumbnails, use the existing upload endpoint or its exact course-UUID/file-UUID.webp convention. Descriptive filename prefixes fail lessonSchema and block Save lesson even when the image itself loads. Keep the validation intact.


## 2026-10-23 — [Codex] Quote release review

Release uses production environment with --skip-domain, then verification before promotion. Retain complete BLP lineage and unlisted/noindex policy.


## 2026-10-23 — [Codex] Quote page released

Live application e7a0740 (review of Claude 1fb58e6), production dpl_7yQApJJNVUB354Drghr55U6E7EjE, https://pacific-wave-website-4q8om2opu-pacificwaveprojects.vercel.app promoted to pacificwavedigital.com. Complete source: /Users/stephentotimeh/Projects/Pacific Wave Digital/PWD Home/pacific-wave-website/.deployment/quote-release-20261023. Keeps full BLP lineage. Removed underlying service names, clarified Starter revision exception and set quote-specific social metadata. Typecheck, changed-file lint, production build/eight route guards, staged desktop/mobile content/metadata/noindex/navigation/sitemap checks and 3-page A4 PDF pass. Live domain deployment identity and desktop/mobile quote checks pass; all six live public/training/admin/sitemap route checks pass. Rollback dpl_DRHybfhQnHDxNNVqtpN6ZjVqBAUA. Git push rejected (local credentials meddaustralia lack repository permission); commit retained locally, remote branch still 1fb58e6. Do not deploy older checkout or overwrite reviewed fixes.

## 2026-10-30 — [Codex] Separate November cohort
Use a separate course/cohort and workbook keys; retain originalOctober students/history/recordings and legacy admin default. Upcoming public marketing targetsNovember. PreserveMon/Thu/Sat3–5pm andVUV35,000; longer run adds three finalrevision sessions. Clean Git source deployment only; do not archive a QA working directory.

## 2026-10-30 — [Codex] Business course positioning
Use owner-requested title Build Your Business in 30 Days with AI for the upcoming November cohort. Welcome physical and digital business types. Keep actual full class dates visible and describe final revisions separately. “Profitable” was discussed as an alternative; it was not selected. Historical October course and existing lessons retained.

## 2026-10-30 — [Codex] Affiliate payout policy
Owner selected monthly payout, US$50 equivalent approved unpaid minimum with carry-forward, USD or suitable local currency and full commission without transfer/conversion-fee deduction. Payer is Global Digital Prime Inc. (USA). Verification is proportionate before first payout/account changes; additional sensitive documents only when necessary, using an arranged secure channel. Do not collect IDs in payout notes or ordinary email. Staff review/payment remains manual; no monthly transfer date or automatic FX/payout engine was requested.

## 2026-10-30 — [Codex] Affiliate page geography and presentation
User requested removing singled-out PNG references. Describe affiliate eligibility as worldwide, across the Pacific and beyond. Keep all established payout conditions. Use existing brand colours and approved illustrative photography, show payout facts before full terms, preserve full expanded TOS/dashboard terms while public landing uses accessible native accordions. Affiliate page contact widgets stay hidden to keep mobile payout content readable; explicit header/FAQ contact remains.

## 2026-10-30 — [Codex] Personal programme fees and mentorship
Owner confirmedVUV 150,000 foundations plus one month,VUV 250,000 software plus three months,VUV 350,000 both plus three months AFTER BOTH phases. Eachphase six weeks, 18 private 90-minute lessons,three weekly. Human follow-up mentoring is arranged about weekly/as needed, distinct from formal teaching. Reuse unbooked existing IDs/slugs; preserve all real student history and private own-order lessons.

## 2026-10-30 — [Codex] Detailed personal curriculum
Use the October workbook's substantive business topics in the first private course and explicitly include mastering Digi Assist AI and digital agency setup. The second course builds one student-chosen software project during class and teaches connected AI agents for admin, marketing, video and supported meeting workflows. Reuse approved navy/orange/white service illustrations. Preserve existing lessons/history; only new orders receive refreshed lesson outlines.

## 2026-10-31 — [Codex] Programme layout consistency
Use complete three-column rows on desktop:9business topics including invoice/receipt generation,6weekly roadmap cards per phase and6outcomes. At narrow sizes stack into one column. Public learning-space content should be short benefit cards and steps rather than repeating the full course introduction. Preserve full student-course introduction and all enrolment terms.

## 2026-10-31 — [Codex] Social share metadata
Use complete nested OG/Twitter metadata per public page because Next metadata objects replace parent fields. Serve1200×630 JPEG cards from approved assets. Affiliate crawler requests return metadata before any database tracking; normal human referral behavior stays intact. Preserve private/unlisted boundaries; do not expose private course names in share previews. Regenerate cards when shared course prices/dates change.

## 2026-11-01 — [Codex] Finished October cohort
Owner closed October registration. Keep course published and enrolled student lessons/history intact; hide finished cohort from public discovery/recommendations and direct old enrolment links to November–December. Do not reopen October registration when deploying historical configurations. Other personal training offers remain available.

## 2026-11-04 — [Codex] Paid-status actions follow checked registrations
Owner requires individual pending students to be marked paid. Never infer a course-wide batch from course/search selection. Require explicit checked pending registration IDs; show exact names/count before save and preserve every unchecked registration. Select all shown is an explicit multi-selection, not an automatic fallback.

## 2026-11-04 — [Codex] Paid student welcome policy supersedes no-email action
Owner expressly requests an automatic welcome when a selected student is newly marked paid. Queue one per enrolment with useful dashboard and pre-class guidance. Dispatch only dedicated welcome jobs, retain selected-ID safeguards and never sweep unrelated old email jobs. No general historical backfill; one separately confirmed prior student catch-up was authorised and delivered.

## 2026-11-04 — [Codex] Onboarding tutor
Onboarding sharing is per session with an unchecked explicit approval; only newly shared onboarding is readable by the assigned course teaching team. Never inject private specialist/history/workbook/notes, including asynchronous saves, into shared onboarding. Email uses animated preview linked to a secure course/sign-in return and live session; never auto-start microphone. Update future welcome templates without resending historical frozen payloads.

## 2026-11-11 — [Codex] Instructor unpaid follow-up
Grant unpaid follow-up per instructor assignment with a false default. Allow pending and rejected registrations in the flagged course for email/SMS and scoped history. Payment review, proof and private lesson assignment stay with their existing roles and enrollment requirements.

## 2026-11-17 — [Codex] Recording source options
Owner wants Zoom cloud share links without downloading, with YouTube retained for recordings stored elsewhere. Treat replays separately from live Zoom joining. Links/passcodes appear only to paid/granted enrolments after explicit recording publication; private one-to-one programmes keep private uploads. External Zoom sharing rules still apply.

## 2026-11-21 — [Codex] Returning students reuse details
An existing student selecting a new paid course proceeds directly to payment using their own saved profile/prior-order contact, with only a pending server-priced/idempotent order. Collect required contact only if missing. No automatic charge or paid/granted access. Preserve original account/password and course through sign-in/reset.

## 2026-11-30 — [Codex] SEO priorities and truthful reporting
Improve existing service URLs rather than duplicate thin pages. Empty alt remains correct for decorative art; article covers receive authored text/title fallback. Reviews must reflect genuine experiences without incentives or positive-only selection. Google cached indexing issues and live fetch success are separate signals; do not claim current compromise or guaranteed ranking. Preserve private training noindex/access gates.

## 2026-12-21 — [Codex] Render contextual links after sanitization
- One generated link per paragraph and destination, three per article. Preserve authored links and headings. Keep existing article approvals and database records intact. Use matching related service cards.
