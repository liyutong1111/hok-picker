# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

王者荣耀英雄选择助手 — 纯前端单文件网页应用，无需构建工具。提供 Counter-Pick 推荐、胜率预测、出装推荐三大功能。

## 启动方式

```bash
node server.js          # 启动本地 HTTP 服务器
# 浏览器打开 http://localhost:8080
```

也可以直接用浏览器打开 `index.html`（CDN 脚本需联网加载）。

## 架构

**核心文件只有一个：`index.html`**（约 900 行），自包含 CSS + JS + HTML。其余 `src/` 下的 `.tsx`/`.ts` 文件是早期遗留的开发源码，不被实际使用，修改它们不会影响运行。

`index.html` 内部结构分为 5 层：

1. **CSS 层**（`<style>` 标签内）：手写的工具类 CSS（模拟 Tailwind），霓虹黑赛博朋克配色
2. **数据层**：`ITEMS`（34 件装备）和 `HEROES`（35 个英雄）两个静态数组，英雄数据包含 `strongAgainst` / `weakAgainst` / `goodWith` / `builds` 字段
3. **算法层**：三个纯函数 — `getCounterPicks()` / `predictWinRate()` / `getRecommendedBuild()`
4. **组件层**：9 个函数组件，用 `React.createElement`（别名 `h`）手写，无 JSX
5. **应用层**：`App` 组件，管理 `blueTeam` / `redTeam` / `currentSlot` / `userHeroId` 四个状态

## 外部依赖

通过 CDN 加载（`index.html` 第 216-218 行）：
- React 18 UMD — `unpkg.com/react@18/umd/react.production.min.js`
- ReactDOM 18 UMD — `unpkg.com/react-dom@18/umd/react-dom.production.min.js`
- Babel Standalone — `unpkg.com/@babel/standalone/babel.min.js`（浏览器端编译 JSX）

## 配色主题

霓虹黑赛博朋克风格 — 纯黑背景 `#000` + 六色霓虹高亮：
- 黄 `#f0f000`（主题色，替代传统金色）
- 蓝 `#0000f0`（我方/蓝方）
- 红 `#f00000`（敌方/红方）
- 绿 `#00f000` / 洋红 `#f000f0` / 青 `#00f0f0`（职业标识）

## 修改英雄/装备数据

直接编辑 `index.html` 中的 `HEROES` 或 `ITEMS` 数组。英雄克制关系通过 ID 引用（如 `strongAgainst: ['diaochan', 'ake']`），添加新英雄时需确保 ID 在已有英雄的 `strongAgainst`/`weakAgainst` 中也有对应的反向关系。

## 已知限制

- 不兼容 IE，需现代浏览器
- Babel Standalone 首次加载有延迟（~2秒编译 JSX）
- `src/` 目录下的 TypeScript 文件是死代码，不会影响运行
