# W3DTS extension template

Public starter for authoring a **viewer-editor extension** (ESM + `extension.json`) that loads via the Extensions panel **User ESM URL**.

Contract: [EDITOR_EXTENSIONS.md](https://github.com/naanouff/w3dts/blob/develop/documentation/domains/editor/EDITOR_EXTENSIONS.md) · Publishing: [PUBLISHING.md](https://github.com/naanouff/w3dts/blob/develop/packages/extension-platform/PUBLISHING.md) · Sprint: [EDITOR_EXTENSIONS_TEMPLATE.md](https://github.com/naanouff/w3dts/blob/develop/documentation/domains/editor/EDITOR_EXTENSIONS_TEMPLATE.md)

## Quick start

1. Click **Use this template** (or fork).
2. `pnpm install`
3. `pnpm build` → `dist/index.js` + `dist/extension.json`
4. Serve `dist/` over HTTP(S), e.g. `npx serve dist -p 4177 --cors`
5. Open the W3DTS viewer-editor → **Extensions** → paste `http://localhost:4177/index.js` → reload
6. **Tools → Open extension starter panel** · Script Graph → category **Extensions** → **Starter Hello Ping**

## Peers (do not bundle)

`react`, `react-dom`, `@naanouff/w3dts-editor-ui`, and `@naanouff/w3dts-viewer-extensions` are **externals**. The host injects an **import map** so the extension shares one React instance.

Ambient TypeScript stubs live in `src/shims-w3dts.d.ts` so `pnpm build` works before peers are on npm. When published, you can add:

```bash
pnpm add -D @naanouff/w3dts-editor-ui @naanouff/w3dts-viewer-extensions
```

Or link a local monorepo checkout of those packages.

## Layout

| Path | Role |
|------|------|
| `src/index.tsx` | `activate(ctx)` — panel + menu + script node |
| `extension.json` | Package manifest (copied to `dist/`) |
| `examples/minimal-vanilla/` | No React — loader stub + Tools menu |

## License

MIT
