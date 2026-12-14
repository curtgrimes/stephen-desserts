## Converting models

### Capture with Polycam

1. Scan with the "photo" mode in Polycam
1. Use settings Detail = full and Use Object Masking = on
1. Use the crop tool to crop out the table/floor under the dessert
1. Export as gltf — it really exports as .glb — and get it to the computer (e.g. AirDrop)

Polycam's export quality setting barely matters for final site size: it changes source texture resolution and mesh density, but `optimize` recompresses everything to ≤2048² webp + draco regardless. Observed in Dec 2026: one high-quality export carried 8192² JPEGs ×4 maps (21 MB raw); three default-setting exports carried 4096² JPEGs ×3 maps (~3–4 MB raw). Default is fine — smaller and faster to export. One difference to know: the default exported baseColor/normal/occlusion only (no metallicRoughness map), so those materials fall back to flat metallic/roughness factors — if a cookie looks oddly shiny or matte in the viewer, that's why.

### Conversion

The CLI now ships as `@gltf-transform/cli` (the old `gltf-transform` package no longer exists on npm). No install needed — run from a scratch directory with npx:

1. Center first: `npx -y @gltf-transform/cli center input.glb centered.glb --pivot below`
1. Then optimize: `npx -y @gltf-transform/cli optimize centered.glb <slug>.gltf --compress draco --texture-compress webp`

Order matters: optimizing first means `center` has to decode the Draco compression (the CLI warns about it), leaving an uncompressed final file plus stray `.bin`/`.optimized.bin` leftovers.

`optimize` caps textures at 2048×2048 by default, which matches every past year's models regardless of what resolution Polycam exported — override with `--texture-size <px>` only if you deliberately want smaller or larger.

The result is a split glTF — `<slug>.gltf` + `<slug>.bin` + `*_1.webp` textures. Put all of them in `public/static/models/<year>/<slug>/`. Name the outputs `<slug>.gltf`/`<slug>.bin` from the start; if you rename afterwards, also update the buffer `uri` inside the `.gltf` JSON to match the renamed `.bin`. Textures keep their original names (`baseColor_1.webp` etc.) — that's the existing convention.

### Verify

`npx -y @gltf-transform/cli inspect <slug>.gltf` should show:

- bboxMin.y = 0 (pivot below) and x/z centered on 0
- renderVertexCount close to the original scan's
- total size per dessert in the same ballpark as past years (~100–950 KB; the 2026 batch so far runs 233–607 KB); multi-MB means compression didn't apply

### Scale calibration for data entries

Polycam exports at arbitrary scale, and the viewer renders `bbox × scale` from a fixed camera. Past years' desserts end up roughly 4–9 world units wide (median ~7.7). Take the **world-space bbox from `inspect`'s SCENES section** — don't parse POSITION accessors directly, they're in local coordinates before node transforms and can mislead you about origin and extents. Pick a `scale` landing near 7–8 effective width and set `cameraYPosition` starting around half the effective height — then fine-tune by eye in the viewer. Observed tuning from the 2026 batch: flat cookies ended up with `cameraYPosition` 0–1, and tall/chunky models may look better at a smaller effective width than the median (Dessert 1 was tuned down from ~7.7 to ~5).

Never copy `scale` from a previous year's entry: raw export scale varies wildly between Polycam exports (2025 scans were ~10× larger in export units than 2026's defaults), so compute it per scan.

If the scan has no bottom (cookies scanned sitting on a plate), add `allowedUserRotation: "horizontal-only"` so vertical rotation can't expose the open underside.

### Notes

- Files under `public/` are served statically: new models need only a browser refresh, no dev-server restart.
- Changes to `data/desserts/*.ts` need recompilation; if edits were made outside the devcontainer (e.g. by an agent on the host), restart the dev server so Turbopack picks them up.
- The agent can run this whole pipeline on request — hand it the raw `.glb`/zip and the year. There is deliberately no committed script. It converts, verifies, places files, and suggests data entries with calibrated scale; renaming a placeholder later touches slug + folder + `model.path` together.
