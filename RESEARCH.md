# Why this page is promotional

Research reviewed **27 November 2026, before implementation**. This is a design rationale, not a conversion experiment or an endorsement by any researcher. No measured signup improvement is claimed.

## Reviewed primary and practitioner sources

1. Cialdini Institute, *Robert Cialdini’s 7 Principles of Persuasion, Explained*, undated; retrieved 27 November 2026. <https://cialdini.com/principles>
2. Influence at Work, *Dr. Robert Cialdini’s Seven Principles of Persuasion*, undated; retrieved 27 November 2026. <https://www.influenceatwork.com/7-principles-of-persuasion/>
3. B. J. Fogg, *Fogg Behavior Model*, author-maintained explanation, undated; retrieved 27 November 2026. <https://www.behaviormodel.org/>
4. Huei-Hsin Wang, Nielsen Norman Group, *Homepage Design: 5 Fundamental Principles*, 15 March 2024; retrieved 27 November 2026. <https://www.nngroup.com/articles/homepage-design-principles/>
5. Raluca Budiu, Nielsen Norman Group, *The Reciprocity Principle: Give Before You Take in Web Design*, 16 February 2014; retrieved 27 November 2026. <https://www.nngroup.com/articles/reciprocity-principle/>

These five article bodies and their canonical destinations were verified during the research review. A redirected Baymard candidate and a blocked ACM paper were not used as reviewed evidence.

## Research → implementation hypotheses

| Rationale | Homepage decision | Boundary |
| --- | --- | --- |
| Cialdini: reciprocity and voluntary commitment [1, 2]; NN/g’s qualifications about reciprocity [5] | Show a genuine product preview and give an ungated, reusable focus-plan example. Invite a small, intentional signup. | No forced quiz, withheld result or promised follow-up service. The example is useful copy, not evidence of a clinical or productivity effect. |
| Fogg: motivation, ability and a prompt [3] | Explain the intended outcome, retain one email field and label the action **Notify me at launch**. | Applying the model to this waitlist is a hypothesis, not a product-specific conversion result. |
| NN/g: explain purpose, use representative examples and clear hierarchy [4] | Put the real weekly planner beside concrete scheduling copy, then show per-session targets and the blocking surface. | Screenshots demonstrate UI, not effectiveness, adoption or social proof. |
| Cialdini’s evidence-dependent social proof/scarcity principles [1, 2] | Omit testimonials, usage counts, capacity limits, deadlines and endorsement marks. | There is no supplied evidence for any such claim. |
| A clear, proportionate exchange [4, 5] | Say that joining is free and is for launch emails; preserve adjacent consent and the privacy route. Later invitation returns to the same form. | “Free to join” describes the waitlist, not future app pricing. No priority, discount or early-access promise. |

## Product claim provenance

Feature review is pinned to Clarity Android source **`5b800a95209b0fe7f01adf922585c9d367c11cfd`**. Paths below are relative to the app repository, not website files. Website implementation starts from **`d43ba175fd80515cd9635e816d47a2b86015e5fb`**. The app was read-only throughout this change.

Java paths are under `app/src/main/java/com/thom/clarity/`.

| Public copy / purpose | Reviewed source | Scope and qualification |
| --- | --- | --- |
| Plan focused time around your week; recurring sessions repeat automatically | `BlockingSession.java:23–34,274–291`; `SessionEditorActivity.java:778–875`; app `README.md:16–24` | Named sessions with weekdays and start/end times. No calendar integration or task-manager claim. |
| Block the apps and websites you choose; different lists for different sessions | `Service.java:121–175,249–309`; `BrowserBlockingRules.java:12–34,77–89`; `BlockingSession.java:23–34` | Android requires Accessibility access and a connected service. Website interception is best-effort in supported browsers, not universal browser/window coverage. The platform row describes planned reach, not current parity. |
| Add blocks while a session runs, not quietly remove them | `CommitmentMutationPolicy.java:37–95`; `SessionEditorActivity.java:330–355,843–850,1011–1023` | Normal active-session editing cannot remove targets or change/delete the session. Temporary Unblock permits editing. This is not an unbreakable or anti-uninstall guarantee. The adjacent image is the blocked surface, not an editable active session. |
| A deliberate pause, then return to the plan | `ListActivity.java:718–734,793–856`; `CommitmentMutationPolicy.java:55–77` | Timed global Temporary Unblock; blocking returns for sessions still running, or earlier on Resume blocking. No price promise. Default None is free; any optional paid penalty requires an explicit Google Play checkout. |
| Planned Android, iOS and all major browsers | Owner’s explicit intended platform scope; app `README.md:5–9,42–58`; extension `README.md:3–22,36–58` | Existing Android implementation is not a new release qualification. iOS and broad browser availability/parity are not established; no store links, release date or live-download claim. |
| Free waitlist, launch emails only, optional removal | Maintained `index.html`, `assets/config.js`, `assets/waitlist.js`, `privacy/index.html` | Main form uses `source: "clarity"`; legacy iPhone consent and endpoint are separate. No confirmation-mail or campaign-delivery claim. |

“Stop scrolling. Start what matters.” is an invitation describing the intended benefit, not a guaranteed behavioural result. No medical, hours-saved, impossibility-of-bypass, account-sync or universal offline/privacy claims are made.

## Screenshot provenance

All three previews show **earlier Android UI**, captured 4 November 2026 with fictional example sessions. They were produced by the real production activities/layouts using `MarketingCaptureTest.realMarketingSurfacesRenderWithSafeDemoData`, Robolectric native Android graphics, API 36, at **824 × 1100**. They are not physical-device/emulator screenshots, the latest release, Accessibility-service qualification or payment acceptance.

- `assets/previews/weekly-planner.webp`: lossless derivative of retained `assets/weekly-planner.png`. It shows the real horizontally scrolled planner viewport, including a partially visible next day. Its earlier toolbar says **QUICK**; current active-session toolbar actions have changed.
- `assets/previews/session-targets.webp`: lossless derivative of retained `assets/session-targets.png`. It shows an inactive editable session, scrolled to app/site targets; the Apps heading is partly above the viewport. It is not used to imply that active-session targets can be freely deleted.
- `assets/previews/active-block.webp`: lossless derivative of the app’s `play-assets/marketing/raw/active-block.png`. It shows the real moon mark, blocking message and Back button. There is no invented countdown, session name or motivational message.

Pillow lossless WebP conversion preserves **every decoded RGB pixel** and the complete original aspect ratio. No crop, retouching, generated UI, phone frame or browser frame is added. The blocking screen’s gradient is part of the actual app UI. Captions identify Android UI previews and warn that the design may change; the availability answer also identifies these as earlier previews. Exact source/output hashes and sizes are in [`assets/previews/provenance.json`](assets/previews/provenance.json), with brand/icon notes in [`ASSET-PROVENANCE.md`](ASSET-PROVENANCE.md).

## Verification and limits

See [`VERIFICATION.md`](VERIFICATION.md) for the locally exercised form, viewport, enlarged-text, keyboard and image checks, plus separate current public-source and controlled durable-signup readback. Local HTTP fixtures alone do not prove hosted storage or inbox delivery. This published promotional revision adds no tracking, experiment vendor, backend change or broader consent purpose. Mail delivery and measured conversion effects remain outside its acceptance.
