# Asset register

Prefer supplied files and inspect their quality. Keep originals intact; derive optimized variants locally. Record every shipped image, font, video, SVG and model in `studio/input/asset-register.json`. Avoid external hotlinks and final placeholders. The register validates documentation, not copyright ownership.

An entry looks like:

```json
{
  "id": "primary-photo",
  "path": "public/images/primary.webp",
  "origin": "licensed-external",
  "status": "approved",
  "sourceURL": "https://provider.example/actual-asset-page",
  "license": "Exact license name from the source",
  "licenseURL": "https://provider.example/actual-license",
  "permissionEvidence": "Local notes or supplied permission identifying the allowed use",
  "restrictions": "Actual restrictions, including any commercial-use limits",
  "attributionRequired": true,
  "attributionLocation": "Footer credits link",
  "placeholder": false
}
```

For `user-provided` or `original`, record the real origin and permission evidence rather than inventing a public license. Unknown rights remain pending. Check attributions in the rendered UI. If no external assets are needed, an empty register is valid; state that in the final report. The validator cannot discover unregistered assets, so compare the register to source imports and browser network requests during review.

Run `node scripts/assets.mjs`. Check dimensions, compression, aspect ratios, font fallbacks and alt text. Do not expose private sources in a public asset folder. External asset-generation services require permission before uploading local data.
