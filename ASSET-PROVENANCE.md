# Owned assets and design provenance

## Inherited identity and page composition

Clarity’s real Android resources and the extension’s locked visual system are authoritative: paper `#F4F7FB`, navy `#0A172A`, white surfaces, system sans, 10px controls and the existing moon icon. This is an app-matched promotional page, not a new catalog theme. The exact hex colours and system fonts intentionally override generic palette/font-pairing preferences.

The current root uses a copy-and-planner diptych, two screenshot-led benefit modules, a useful ungated planning example, two availability/signup answers and a quiet invitation back to the single form. No fake device/browser frames, invented proof, stock assets, decorative web gradients or animation reveals are added. Existing historical files/assets remain intact.

## Genuine Android UI previews

The three displayed previews are **Robolectric native Android View renders**, not physical-device/emulator screenshots or proof of installed-device blocking. Producer: `com.thom.clarity.MarketingCaptureTest.realMarketingSurfacesRenderWithSafeDemoData`, native graphics, API 36, original content viewport **824 × 1100**, captured **4 November 2026**. Real production activities/layouts render fictional demo scheduling.

Each WebP is losslessly optimized with Pillow at the original dimensions. Decoded RGB equality against the original was verified; no UI pixel was edited, cropped, redrawn or retouched. The original planner/target PNGs remain in the repository. Source/output hashes, byte sizes and individual limitations are maintained in [`assets/previews/provenance.json`](assets/previews/provenance.json).

| Displayed derivative | Original SHA-256 |
| --- | --- |
| `assets/previews/weekly-planner.webp` | `7b557c2257a41e6d4cbc19fc9a08c252184d11c52d3f33a6489632ace1401d76` |
| `assets/previews/session-targets.webp` | `21f3e8e27010cd10ae53828bf33eef4b6ba59ffa53acceb3b3c7be5efb4a409b` |
| `assets/previews/active-block.webp` | `bd271d5804101a72c845a5a1bad199eb8deacd2fd604295f3930993263a79580` |

These are **earlier UI previews**, not the latest release. The planner’s partial next day is a genuine horizontally scrolled viewport. Its toolbar says QUICK; current active-session actions differ. The target editor is an inactive editable session scrolled below the Apps heading. The blocking screen’s navy gradient, moon, message and Back control are actual app pixels; no countdown/session-name proof is invented. Captions disclose Android UI previews and possible design changes. No onboarding or Unblock-price fixture is displayed.

See [`RESEARCH.md`](RESEARCH.md) for the reviewed marketing rationale, feature/source mapping and screenshot limitations. Screenshots demonstrate the interface, not efficacy, user adoption or researcher endorsement.

## Other retained assets

- `assets/icon.png` is the unchanged owned Clarity store icon, SHA-256 `fd4003965f0d413647fcd9dd47eecd119c711e2f16912fb317edac3f16d2abf7`.
- `assets/og.png` remains the original static composition of that icon and plain type, rendered using locally installed DejaVu Sans. No font files are redistributed; runtime typography is system-native.
- Inline monochrome Android, Apple/iOS, Chrome, Firefox, Safari and Edge marks are Font Awesome Free brands, with the original attribution/license comments retained. They describe **planned** availability, not current download links or store endorsements.
- The original Android privacy link and public support address remain on the existing secondary pages.

## Verification boundary

Page captures, test results and local fixture data stay outside public source. No private inputs, subscriber records, backend source, credentials or logs are published here. Historical hosted qualification in `VERIFICATION.md` belongs to its named previous website revision, not this unpublished promotional revision.
