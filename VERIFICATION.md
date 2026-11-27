# Clarity website verification

## Published promotional revision — 27 November 2026

**Published and read back:** executable commit `eb04d9ecdecf38aaae637fa1ef3964b5ea5f8201`, built by GitHub Pages at `https://teejay.dev/clarity-website/`. The revision starts from website `d43ba175fd80515cd9635e816d47a2b86015e5fb`. Product-copy review is pinned to Android source `5b800a95209b0fe7f01adf922585c9d367c11cfd`; no app/backend/service files were edited. Current hosted proof is recorded below; earlier hosted evidence remains historical.

The root now contains a benefit-led copy/form + real-planner hero, per-session-target and active-block previews, a small ungated focus-plan example, two launch/signup answers and a closing link to the same form. The existing app palette/system type and all six planned-platform marks are retained. There are no download promises, fabricated reviews/counts/scarcity, duplicate forms, trackers or fake device/browser frames. Research and claim/image qualifications are in [`RESEARCH.md`](RESEARCH.md).

### Preserved signup and route contract

- Main form remains `#waitlist`, `data-waitlist-source="clarity"`, targeting **`https://clarity-api.tjagent.cc/launch/v1/waitlist`**.
- The `/iphone/` form still targets **`https://clarity-api.tjagent.cc/v1/waitlist`**, `source: "iphone"`, with its required consent checkbox.
- Both submit exactly `email`, `source`, `consent`, `website`. Main adjacent consent/privacy text is unchanged. Controlled live submission for this revision is recorded below; no unrelated subscriber was inspected.
- `assets/waitlist.js`, `assets/config.js`, `/iphone/`, `/privacy/`, `/support/`, `404.html`, original PNG previews, app icon and OG image are **byte-identical to the base**. Existing privacy/retention/removal terms are unchanged. No files were deleted.

### Executed local qualification

The maintained suite serves the actual checkout and task-owned scripted HTTP fixtures. Only that fixture server substitutes loopback config/CSP; production source keeps the HTTPS API allowlist. Non-loopback requests are blocked in scripted form checks.

```sh
PLAYWRIGHT_MODULE=/home/hermes/workspace/clarity-extension/node_modules/playwright \
CHROMIUM_EXECUTABLE=/usr/bin/google-chrome \
EVIDENCE_DIR=/home/hermes/workspace/clarity-website-evidence/2026-11-27-promotional/final npm test
```

Final result: **76 checks passed**, Chromium **148.0.7778.96**, no uncaught browser JavaScript errors; **12 recorded layouts and 19 screenshot artifacts**. The previous suite’s meaningful form/security/error/legacy checks remain; the obsolete “no promotional imagery” assertions were replaced by product-content assertions, plus preview and keyboard checks.

Evidence is outside the public repository:

`/home/hermes/workspace/clarity-website-evidence/2026-11-27-promotional/`

- `final/results.json`: checks, viewport receipts, exact runtime hashes, screenshot hashes and reserved-domain local fixture payloads.
- `final/home-{320,375,414,768,1440}.png`: actual CSS viewport readback, no horizontal overflow or clipped tested headings/controls, loaded images, preserved aspect ratios and primary targets at least 44×44px. Both maintained form routes cover these widths.
- `final/home-375-text200.png` and `final/iphone-375-text200.png`: 200% root text, no overflow or clipped tested controls. The enlarged CTA may wrap rather than suppress font scaling.
- `final/home-keyboard-return.png`: closing invitation goes to `#waitlist`; Tab reaches the email field with an immediate 3px focus ring. Primary notification submission is also exercised through Tab/Enter and accepts exactly one local fixture request.
- `final/clarity-submitting.png`, `final/clarity-success-fixture.png`, `final/clarity-error-fixture.png`, plus corresponding iPhone captures: maintained pending/success/recoverable-error presentation. These are local scripted responses, not real subscriber acceptance.
- `artifact-verification.json` and `verify-artifacts.py`: current runtime hash parity against the final test receipt; all 19 screenshot hashes rechecked; unchanged contract/routes/assets compared with base; lossless RGB pixel equality, sizes and computed contrast checked. Documentation-only updates followed the runtime gate.

Form checks retain required-email/legacy-consent validation; missing/insecure config refuses dispatch; precise path/source/four-field payload; pending email/consent and duplicate-submit locks; completed synthetic resubmit ignored; empty browser storage; honest no-JS guidance; reduced motion and skip link.

Only exact HTTP 200 plus boolean `accepted: true` succeeds. HTTP 400/429/500/201, malformed JSON, false/string acceptance, redirects, network/CORS failures and header/body deadlines never fake success. Fields recover and retry requires an intentional action. Both waits are bounded to 12 seconds; the header test also makes abort a no-op. One JavaScript dispatch is asserted; Chromium can internally replay a reset transport, so backend deduplication remains necessary.

Privacy/support/404 phone layouts, internal links, metadata, SEO assets and real nested-404 home navigation also pass.

### Screenshot, visual and design review

All five required root widths and the enlarged-text capture were visually inspected, with full-resolution crops for readable mobile/desktop detail. The first review found that DOM-complete offscreen images could still appear blank in a full-page capture; the capture helper now scrolls through the real images, awaits decoding/paint frames and restores the original view. Final captures show all three genuine previews, not blank placeholders. The headline was tightened to keep the standard 375px hero on two lines; enlarged text remains readable without breaking its long word into single-letter fragments.

The previews are earlier **4 November Android native UI renders**, not new code77/device captures. Captions identify Android UI previews, example sessions where applicable and possible design changes. The full original **824×1100** aspect ratio and every decoded RGB pixel are preserved. Three WebPs total **61,600 bytes**; source/output hashes and qualifications are in `assets/previews/provenance.json`.

Computed WCAG contrast: ink/paper **16.61:1**, muted/paper **7.05:1**, white/navy **17.97:1**, dark-section muted/navy **11.14:1**, link/paper **4.81:1**, error/paper **7.46:1**, success/paper **6.72:1**. Focus contrasts are paper **4.82:1**, white input **5.18:1**, navy **3.47:1**. Input border width stays constant; focus is not animated.

The Hallmark review checked hierarchy, restraint, honest/source-supported copy, genuine imagery without redrawn chrome, token use, reduced motion, focus/input states, contrast, mobile tracks/root clipping and ordinary CTA wrapping. Exact app colours/system font intentionally override generic catalog rules; short promotional prose/quotes intentionally use shorter measures, and the existing empty root helper stays collapsed until needed. No blanket claim of passing every generic Hallmark gate is made. The CSS critique and `.hallmark` records describe the inherited system and current composition.

### Open boundaries

Firefox was **not run**: no cached executable. Safari, physical-device and assistive-technology acceptance are not established by these local tests. No conversion uplift, latest native UI, app release, browser-store availability/parity, inbox delivery or email campaign is claimed.

### Current hosted qualification

The parent read back the exact built commit and public HTML, CSS, tokens, JavaScript, icon and all three preview images; each matched qualified local bytes. Actual public desktop/mobile captures show the complete promotional story with all images painted and no runtime browser errors.

The actual root form accepted one controlled reserved-domain address twice with HTTP200/accepted:true. Private readback found exactly one `clarity` row, correct source/consent and365-day first-acceptance retention, independently from the same controlled address in the Discipline list. Only those QA rows were deleted through the matching private CLI and read back absent. The legacy list had no controlled enrollment. No real subscriber was exported, removed or broadened to another purpose.

Evidence: `/home/hermes/workspace/product-marketing-evidence/hosted-2026-11-27/hosted-report.json`, actual hosted captures and controlled-record saved/removed receipts. Backend executable bytes remain unchanged from its separately qualified installation. This proves signup storage, not confirmation or launch-mail delivery.

## Historical hosted qualification — previous minimal page, 27 November 2026

The earlier executable commit **`7d89bf201c1270fe83c474002a2071d58c1a7b04`** was published at `https://teejay.dev/clarity-website/`. Its recorded GitHub Pages readback matched the built commit and local HTML/CSS/tokens/JavaScript. The parent inspected its hosted desktop/mobile captures. This is not publication proof for the promotional revision above.

That previous qualification recorded the isolated launch backend SHA-256 `648bd43f573d45ce80d760ca8b4849f7f6d98eb69539a06c691e179eb909914c` and 22 HTTP/SQLite tests. A controlled reserved-domain signup/duplicate returned HTTP200/accepted:true; private readback found one durable `clarity` record, separate list/source/consent and 365-day first-acceptance retention, persisting across service restart. Only controlled test rows were removed and read back absent. Legacy iPhone consent was not broadened.

Historical hosted evidence remains outside public source at `/home/hermes/workspace/product-sites-evidence/2026-11-27/`. It proves its named prior signup-storage flow, not actual inbox delivery or this revision’s deployment.

## Earlier hosted evidence — original product-tour site

The older product-tour site used executable source `c5fc3ec1f6afeac9a38dc9c1dc699c73cbc5bd64` via GitHub Pages deployment `43077203669`. Its records describe 48 local browser checks, a hosted iPhone signup/duplicate, private one-row readback and targeted QA removal, with 18 backend HTTP/SQLite tests. Those establish the previous legacy integration only, not this promotional candidate.
