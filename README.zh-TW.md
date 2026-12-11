<!-- 翻譯自 README.md(2026-12-11 版)。只翻 "For AI agents" 以上的章節，英文版更新時一起改。 -->

<div align="center">

<h1>plump</h1>

<p><strong>plump.zyx.tw：打開一張 SVG，變成有厚度、有打光的 3D 模型。</strong></p>

[![CI](https://img.shields.io/github/actions/workflow/status/zyx-tw/plump/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/zyx-tw/plump/actions)
[![Live](https://img.shields.io/badge/live-plump.zyx.tw-000000?style=flat-square)](https://plump.zyx.tw)
[![License](https://img.shields.io/github/license/zyx-tw/plump?style=flat-square)](LICENSE)

[English](README.md) | **繁體中文** | [简体中文](README.zh-CN.md)

</div>

給它一張扁平的 SVG logo 或圖示，它會把形狀鼓成 3D 物件。調好材質、光線與舞台，再匯出場景。

## 功能

- **打開 SVG**：編輯器把路徑轉成 3D 網格。
- **調整外觀**：用滑桿與預設值改 Material、Environment、Staging 面板。
- **匯出場景**：存成 `scene.json`，之後可以再打開。
- **保留進度**：瀏覽器記住上一個場景，重新整理也不會不見。

## 快速開始

打開 [plump.zyx.tw](https://plump.zyx.tw)。

在本機執行：

```sh
bun install
cp .env.example .env.local
bun run dev
```

頁面開在 `http://localhost:3000`。

## 設定

| 參數 | 作用 | 預設 |
|------|------|------|
| `PLUMP_BIND` | web 容器綁定的位址與 port | `127.0.0.1:3000` |
| `PLUMP_VERSION` | `compose.yaml` 執行的映像 tag | `latest` |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | traces 與 logs 的 OTLP 端點，留空就不送 | 空 |

## 運作方式

```mermaid
flowchart LR
  A[SVG or scene.json] --> B[lib/3d] --> C[three.js preview] --> D[scene.json export]
```

`lib/3d` 讀 SVG、建網格，在瀏覽器用 three.js 繪製。場景存在 localStorage。伺服器不存狀態，也沒有機密。

## 其他

給 AI agent 的結構化資訊與開發說明在[英文版](README.md#for-ai-agents)。

## 授權

[MIT](LICENSE)
