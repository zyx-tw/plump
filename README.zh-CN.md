<!-- 翻译自 README.md(2026-12-11 版)。只翻 "For AI agents" 以上的章节，英文版更新时一起改。 -->

<div align="center">

<h1>plump</h1>

<p><strong>plump.zyx.tw：打开一张 SVG，变成有厚度、有打光的 3D 模型。</strong></p>

[![CI](https://img.shields.io/github/actions/workflow/status/zyx-tw/plump/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/zyx-tw/plump/actions)
[![Live](https://img.shields.io/badge/live-plump.zyx.tw-000000?style=flat-square)](https://plump.zyx.tw)
[![License](https://img.shields.io/github/license/zyx-tw/plump?style=flat-square)](LICENSE)

[English](README.md) | [繁體中文](README.zh-TW.md) | **简体中文**

</div>

给它一张扁平的 SVG logo 或图标，它会把形状鼓成 3D 对象。调好材质、光线与舞台，再导出场景。

## 功能

- **打开 SVG**：编辑器把路径转成 3D 网格。
- **调整外观**：用滑杆与默认值改 Material、Environment、Staging 面板。
- **导出场景**：存成 `scene.json`，之后可以再打开。
- **保留进度**：浏览器记住上一个场景，刷新也不会不见。

## 快速开始

打开 [plump.zyx.tw](https://plump.zyx.tw)。

在本机运行：

```sh
bun install
cp .env.example .env.local
bun run dev
```

页面开在 `http://localhost:3000`。

## 设置

| 参数 | 作用 | 预设 |
|------|------|------|
| `PLUMP_BIND` | web 容器绑定的地址与 port | `127.0.0.1:3000` |
| `PLUMP_VERSION` | `compose.yaml` 运行的映像 tag | `latest` |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | traces 与 logs 的 OTLP 端点，留空就不送 | 空 |

## 运作方式

```mermaid
flowchart LR
  A[SVG or scene.json] --> B[lib/3d] --> C[three.js preview] --> D[scene.json export]
```

`lib/3d` 读 SVG、建网格，在浏览器用 three.js 绘制。场景存在 localStorage。服务器不存状态，也没有机密。

## 其他

给 AI agent 的结构化信息与开发说明在[英文版](README.md#for-ai-agents)。

## 授权

[MIT](LICENSE)
