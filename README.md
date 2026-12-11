<div align="center">

<h1>plump</h1>

<p><strong>Plump at plump.zyx.tw: open an SVG and get it shaped and lit in 3D.</strong></p>

[![CI](https://img.shields.io/github/actions/workflow/status/zyx-tw/plump/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/zyx-tw/plump/actions)
[![Live](https://img.shields.io/badge/live-plump.zyx.tw-000000?style=flat-square)](https://plump.zyx.tw)
[![License](https://img.shields.io/github/license/zyx-tw/plump?style=flat-square)](LICENSE)

**English** | [繁體中文](README.zh-TW.md) | [简体中文](README.zh-CN.md)

</div>

Give it a flat logo or icon as SVG, and it inflates the shape into a 3D object. Set the material, the light and the stage, then export the scene.

## Features

- **Open an SVG**: the editor turns its paths into a 3D mesh.
- **Set the look**: change the Material, Environment and Staging panels with sliders and presets.
- **Export the scene**: save a `scene.json` and open it again later.
- **Keep the work**: the browser stores the last scene, so a reload keeps it.

## Quick start

Open [plump.zyx.tw](https://plump.zyx.tw).

To run it locally:

```sh
bun install
cp .env.example .env.local
bun run dev
```

The page opens at `http://localhost:3000`.

## Configuration

| Key | Sets | Default |
|-----|------|---------|
| `PLUMP_BIND` | Address and port that the web container binds to | `127.0.0.1:3000` |
| `PLUMP_VERSION` | Image tag that `compose.yaml` runs | `latest` |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | OTLP endpoint for traces and logs. Empty sends nothing | empty |

## How it works

```mermaid
flowchart LR
  A[SVG or scene.json] --> B[lib/3d] --> C[three.js preview] --> D[scene.json export]
```

`lib/3d` reads the SVG, builds the mesh and renders it with three.js in the browser. The scene lives in localStorage. There is no server state and no secret.

## For AI agents

Facts for coding agents and LLM tools. The rules for changing the code are in [AGENTS.md](AGENTS.md).

- **Summary**: Next.js editor that turns an SVG into a lit 3D scene and exports it as `scene.json`.
- **Type**: web
- **Interfaces**: HTTP `https://plump.zyx.tw`
- **Install**: `bun install`
- **Run**: `bun run dev`
- **Verify**: `curl -s -o /dev/null -w '%{http_code}\n' http://localhost:3000/` prints `200`
- **Config**: `PLUMP_BIND`, `PLUMP_VERSION`, `OTEL_EXPORTER_OTLP_ENDPOINT`, `OTEL_EXPORTER_OTLP_HEADERS`, `OTEL_SERVICE_NAME`
- **Secrets**: the OTLP headers, in `.env` on the host
- **Limits**: the page needs WebGL. The first shader compile takes seconds.

## Development

```sh
git clone https://github.com/zyx-tw/plump && cd plump
bun install
bun run typecheck && bun run lint && bun run format:check
```

CI runs the typecheck, lint and Prettier, builds the image and smoke-tests it. A merge to main deploys the image.

## License

[MIT](LICENSE)
