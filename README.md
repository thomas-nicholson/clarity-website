# Clarity website

Static launch-waitlist website at **https://teejay.dev/clarity-website/**. No production framework, tracking, cookies, browser storage, external fonts or payments. The Android app and original Android privacy site are separate.

## Public routes

- `/clarity-website/`: promotional homepage with genuine Android UI previews, concrete scheduled-blocking benefits and one **Notify me at launch** form; adjacent launch-email consent, planned Android/iOS/browser icons, Privacy and Support.
- `/clarity-website/iphone/`: preserved iPhone-only launch signup with its existing required consent checkbox.
- `/clarity-website/privacy/` and `/clarity-website/support/`: information and removal contact for either list; original Android policy preserved.
- `404.html`: nested missing-page recovery with project-prefixed assets.

The homepage leads with the weekly planner, explains per-session block lists and deliberate breaks, offers an ungated focus-plan example, and answers two launch/signup questions. The closing invitation returns to the one maintained form. There are no root downloads, platform pickers, duplicate forms, pricing fixtures, fabricated testimonials/scarcity or tracking. Planned platform marks are not distribution links or feature-parity promises. The app’s paper `#F4F7FB`, navy `#0A172A`, white surfaces, system font and 10px controls remain authoritative. No files were deleted.

[`RESEARCH.md`](RESEARCH.md) records five reviewed marketing sources, the implementation hypotheses, feature/source mappings and image limitations. This is research-informed design, not a measured conversion uplift.

## Separate waitlists

`assets/config.js` contains public URLs only:

| Form | Config base | POST endpoint | Source |
| --- | --- | --- | --- |
| Main launch list | `launchWaitlistApiBase` = `https://clarity-api.tjagent.cc/launch` | `/launch/v1/waitlist` | `clarity` |
| Legacy iPhone list | `waitlistApiBase` = `https://clarity-api.tjagent.cc` | `/v1/waitlist` | `iphone` |

Both deliberately submit exactly four JSON fields:

```json
{"email":"you@example.com","source":"clarity","consent":true,"website":""}
```

The root’s intentional submit accepts its adjacent **“By joining, you agree to launch emails. Privacy.”** statement. The legacy iPhone form still requires its checkbox and uses `source: "iphone"`. Joining either list must not subscribe to the other. Keep the existing legacy endpoint and subscriber database unchanged when deploying the isolated launch backend. Never put private backend source, subscriber records, credentials, logs or database files here.

Only exact HTTP 200 with `accepted: true` confirms acceptance. The client omits credentials, rejects redirects, bounds headers and body to 12 seconds (also when abort is ignored), locks duplicate submits and the submitted address/legacy consent, and restores fields after failure. No browser-storage signup and no scripted automatic retry. A browser may internally replay a reset transport: backend deduplication remains necessary. Intentional retry uses the same form and does not claim that an uncertain request failed to arrive.

Both native submit buttons start disabled and remain unusable without JavaScript. Missing/invalid config never dispatches or claims acceptance. Static CSP permits the API connection on the two form pages only; other pages permit no fetch connections. There is no inline JS/CSS or external asset dependency.

## Local preview and tests

From the parent directory:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080/clarity-website/`. Production API CORS intentionally does not allow arbitrary localhost origins; do not use production submissions as local tests.

The browser suite serves the actual checkout and a task-owned scripted HTTP API. Only that fixture server substitutes loopback config/CSP. It exercises root and legacy forms, payload/endpoint isolation, meaningful failures, duplicate locks, intentional retry, no-JS, keyboard, reduced motion, 320/375/414/768/1440px and enlarged text. Fixture results are not live-backend proof.

```sh
npm ci
# Reuse an installed Chrome; do not download browsers unnecessarily.
CHROMIUM_EXECUTABLE=/usr/bin/google-chrome \
  EVIDENCE_DIR=../clarity-website-evidence/2026-11-27-promotional/final npm test
```

Optional `PLAYWRIGHT_MODULE` can point to an existing Playwright package. This task reused `/home/hermes/workspace/clarity-extension/node_modules/playwright`, so no install or browser download was needed. Firefox runs only if an executable is available; absence is reported, not passed. Evidence stays outside this public repository.

## Assets and deployment

The unchanged app icon is `assets/icon.png`. Inline monochrome platform marks come from Font Awesome Free brands (CC BY 4.0); upstream attribution/license comments are preserved. The three `assets/previews/*.webp` images are losslessly optimized earlier Android UI previews, rendered by real production layouts with Robolectric native graphics on 4 November 2026. They are not device captures or the latest release. Original pixels and aspect ratios are preserved; visible captions disclose their preview status. See [`ASSET-PROVENANCE.md`](ASSET-PROVENANCE.md) and [`assets/previews/provenance.json`](assets/previews/provenance.json).

See [DEPLOYMENT.md](DEPLOYMENT.md) for publication/backend gates and domain migration, and [VERIFICATION.md](VERIFICATION.md) for dated local and current hosted evidence. Promotional executable commit `eb04d9ecdecf38aaae637fa1ef3964b5ea5f8201` is published with exact public-byte and controlled durable-signup readback. This does not release apps/extensions, enable Sync, operate email campaigns, alter the API or change domains.
