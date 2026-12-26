# Sculta MCP

Use the connected server's tool schemas for the installed version. Paths are relative to the server's export root, which may differ from the project directory.

1. Call `inspect` first. The scene persists across calls. Work in an isolated scene for a new model. Before experimenting, use `tx` with `action: "checkpoint"` and a unique tag. After a disposable trial, use `action: "rollback"` with that tag. Never reset someone else's scene.
2. Send Sculta-Pipe source to `eval`. Keep strict mode on so a failed operation rolls back. Sculta uses Z up and defaults to meters. Set units explicitly for a new scene. Prefix construction geometry with `_` to keep it out of the export.
3. Run `inspect` with `lint: true`. Check bounds and contacts against the design. A clean lint report alone cannot establish fit. Use `inspect` with `topic: "scene"` for pivots, groups and instances.
4. Call `export` with `part` for one piece or `scene: true` for a complete assembly in an isolated scene. The default exports only the last modified part. Use fresh paths, inspect the preview and verify the actual exported file. Repeat after editing.

## Example with two parts

In an empty scene, send this source as `code` to `eval`.

```text
units("mm")
base = box(72,44,6,z0=0) | bevel(vertical,3,segs=4) | mat("graphite",color=(0.09,0.12,0.15))
dial = cyl(12,8,segs=48,at=(15,0,10)) | mat("brass",color=(0.82,0.54,0.18),metallic=0.7)
```

The dial should touch the base at 6 mm and the assembly should stand 14 mm tall. Export both pieces together with these arguments.

```json
{
  "paths": ["control.glb", "control.png"],
  "scene": true,
  "view": "iso"
}
```

Check that the GLB contains both `base` and `dial`. In a Y-up viewer using meters, the expected height is 0.014.
