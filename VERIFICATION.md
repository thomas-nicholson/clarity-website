# Clarity website verification

## Current local candidate — 27 November 2026

The root is a minimal launch-waitlist page, using Clarity’s genuine icon and inherited app design. It contains one email form, the requested pitch, adjacent launch-email consent, planned Android/iOS and Chrome/Firefox/Safari/Edge marks with “All major browsers”, and Privacy/Support. Download CTAs, screenshots, features, FAQ, pricing, platform choices and download navigation are absent. No source files or retained assets were deleted.

The general form targets **`https://clarity-api.tjagent.cc/launch/v1/waitlist`**, `source: "clarity"`. The preserved `/iphone/` form targets **`https://clarity-api.tjagent.cc/v1/waitlist`**, `source: "iphone"`, retaining its required checkbox. Both use exactly `email`, `source`, `consent`, `website`. No live endpoint or subscriber data was accessed for this implementation.

### Local qualification

The maintained Playwright suite exercises the actual static checkout and task-owned HTTP fixtures. Its fixture server alone substitutes loopback config and connection policy; production source retains the HTTPS API allowlist. Browser routing prevents accidental non-loopback requests in the scripted form checks.

Command used (existing package/browser, no install or browser download):

```sh
PLAYWRIGHT_MODULE=/home/hermes/workspace/clarity-extension/node_modules/playwright \
CHROMIUM_EXECUTABLE=/usr/bin/google-chrome \
EVIDENCE_DIR=/home/hermes/workspace/clarity-website-evidence/2026-11-27 npm test
```

Latest result: **73 checks passed** with Chromium **148.0.7778.96**, no uncaught browser JavaScript errors. **12 recorded layouts and 18 screenshot artifacts**, with screenshot hashes checked. Evidence and reserved-domain fixture payloads are outside public source:

`/home/hermes/workspace/clarity-website-evidence/2026-11-27/`

- `home-1440.png`: desktop root; `home-375.png`: mobile root. Other root and iPhone layouts cover 320/375/414/768/1440 CSS pixels and 375px with 200% root text. Requested viewport width is read back, not inferred from PNG dimensions.
- Real controls/images are present; no horizontal overflow or clipped tested controls; measured primary targets are at least 44×44px. Enlarged button text may wrap rather than clip.
- Privacy/support/404 have no horizontal overflow at 320/375/414/768; internal links, canonical metadata, SEO assets and nested-404 home navigation are exercised.
- Both forms: required input validation; unset/insecure config refuses dispatch; precise path/source and four-field payload; pending lock and submitted-email/legacy-consent lock; completed resubmit ignored; storage remains empty.
- Only HTTP 200 plus boolean `accepted: true` succeeds. HTTP 400/429/500/201, malformed JSON, false/string acceptance, redirects, network/CORS errors and header/body deadlines do not fake success. Fields recover and **Try again** requires intentional action.
- Both header and body waits are bounded to 12 seconds; the header test also makes abort a no-op to prove the explicit race deadline.
- The JavaScript dispatches once with no automatic retry. Chromium may internally replay a reset connection; the fixture assertions distinguish transport attempts from script retries. Backend deduplication is still required.
- No-JavaScript guidance and disabled native submit are checked for both routes; keyboard skip link and reduced motion are checked.

Firefox was **not run**: no cached executable. Safari, physical devices and assistive-technology acceptance remain unverified. Local fixtures are not proof of the new hosted backend, database isolation or mail delivery.

### Design review

Actual root desktop/mobile/tablet/enlarged-text screenshots were inspected. One left-aligned composition replaces the former product-tour page; no fake phone/browser chrome, metrics, testimonials, fonts or framework were added. Platform SVGs are Font Awesome Free brand marks with preserved attribution, not emoji or store buttons.

Computed WCAG contrast of the locked palette: body ink/paper **16.62:1**, muted/paper **7.05:1**, white/navy button **17.97:1**, link/paper **4.81:1**, error/paper **7.46:1**, success/paper **6.72:1**; focus/paper **4.82:1** and focus/navy **3.47:1**. Focus appears immediately and input border thickness does not change. Brand/system-font rules intentionally override generic catalog rules. The empty root helper is collapsed until an input error needs it; no blanket claim of passing every generic Hallmark gate is made.

The CSS includes the requested critique stamp. `.hallmark` records Single-focus, the inherited theme and the shortest journey. Planned platform marks are informational, not download claims.

## Hosted qualification — 27 November 2026

Published executable commit **`7d89bf201c1270fe83c474002a2071d58c1a7b04`** at `https://teejay.dev/clarity-website/`; GitHub Pages read back that exact built commit. Public HTML, CSS, tokens and JavaScript matched the qualified local bytes. The parent inspected actual hosted desktop and mobile captures.

The isolated launch service is enabled under its own noninteractive account, with loopback-only binding, strict sandboxing, directory0700 and files0600. The installed backend matches tested SHA-256 `648bd43f573d45ce80d760ca8b4849f7f6d98eb69539a06c691e179eb909914c`; all 22 HTTP/SQLite tests passed in the parent session. Exact CORS allow/deny, source mismatch rejection and direct-origin denial passed for both new lists; legacy health and original process remained intact.

Through the actual public form, one controlled reserved-domain address was submitted twice: both requests returned200/accepted:true and only one durable `clarity` record existed. The same controlled address independently joined the Discipline list. Private readback verified source, consent,365-day first-acceptance retention, exact record persistence across service restart, and absence from scoped logs. Only those controlled test rows were then deleted with each service's private CLI and read back absent. Existing iPhone consent was not copied or broadened.

Hosted evidence is outside public source at `/home/hermes/workspace/product-sites-evidence/2026-11-27/`, including `hosted-report.json`, hosted captures, and private controlled-record receipts. This verifies signup storage, not delivery to an inbox: no confirmation/launch sending is implemented or activated.

## Historical hosted evidence — previous website, not this candidate

The earlier product-tour site was published from executable source `c5fc3ec1f6afeac9a38dc9c1dc699c73cbc5bd64` via GitHub Pages deployment `43077203669`. Its recorded qualification was 48 local browser checks plus a real hosted iPhone signup/duplicate, private one-row readback and targeted QA removal. Its backend had 18 HTTP/SQLite tests. Those records establish the previous legacy integration only: they do **not** qualify this new root page or the isolated general list.

This website work does not release iOS/extensions, enable Sync, verify real inbox delivery, run campaigns or qualify Android/browser blocking.
