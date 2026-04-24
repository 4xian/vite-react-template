# Vite React Template

一个基于 `Vite 8 + React 19 + TypeScript 6` 的现代前端模板，目标不是最小可运行示例，而是提供一个可以直接继续扩展的工程化基础盘。

当前模板已经集成了路由、状态管理、数据请求、国际化、主题切换、UI 组件、测试、Lint、格式化、提交流程和基础构建优化，适合作为中后台或业务系统的起点。

## 项目定位

这个模板当前适合用来做：

- 通用 React Web 项目基础模板
- 中后台项目起始仓库
- 需要国际化、主题切换、表单、请求封装的业务系统
- 团队内部统一前端工程基线

这个模板当前还不是完整的企业级后台脚手架。

还没有内置：

- 真实登录鉴权闭环
- RBAC 权限模型
- 后台菜单壳层和多级导航
- 标准化数据表格方案
- 监控、埋点、功能开关

这些能力已经在后续计划中，但目前没有直接实现。

## 技术栈

### 核心框架

- `Vite 8`
- `React 19`
- `TypeScript 6`

### UI 与样式

- `Tailwind CSS v4`
- `shadcn/ui`
- `Radix UI primitives`
- `Lucide React`
- `class-variance-authority`
- `tailwind-merge`

### 路由与状态

- `React Router 7`
- `TanStack Query 5`
- `Zustand`
- `ahooks`

### 请求与表单

- `Axios`
- `React Hook Form`
- `Zod`
- `@hookform/resolvers`

### 国际化

- `i18next`
- `react-i18next`
- `i18next-browser-languagedetector`
- `i18next-http-backend`

### 工程化与质量

- `Vitest`
- `Testing Library`
- `ESLint`
- `Prettier`
- `Husky`
- `lint-staged`
- `Commitlint`
- `GitHub Actions`

## 当前已具备的功能

### 基础应用能力

- 基于 `React Router` 的页面路由
- 首页与登录页懒加载
- 受保护的用户列表示例页
- 404 页面
- 根布局 `RootLayout`
- 全局 `QueryClientProvider`
- 开发环境 `React Query Devtools`

### UI 与交互示例

- `shadcn/ui` 基础组件示例
- `Sonner` 通知提示
- 主题切换 `light / dark / system`
- 语言切换 `zh / en`
- 页面标题通过 `ahooks/useTitle` 管理

### 状态与数据层能力

- `Zustand` 全局 UI store
- `persist + devtools` 中间件示例
- `Axios` 实例封装
- `401` 响应统一处理占位
- `TanStack Query` 基础客户端配置
- `MSW` 开发环境接口 mock 示例
- `TanStack Table` 列表渲染示例

### 表单能力

- 登录表单示例
- `React Hook Form + Zod` 表单校验
- 表单提交状态处理

### 测试与质量能力

- `Vitest + jsdom` 测试环境
- `Testing Library` 组件测试
- `ESLint + Prettier` 静态检查与格式化
- `pre-commit` 自动执行 `lint-staged`
- `commit-msg` 执行 `commitlint`
- GitHub Actions 自动执行类型检查、Lint、测试、构建

## 快速开始

### 运行环境

- `Node.js`：建议使用较新的 LTS 版本
- `Bun`：项目默认包管理器和脚本运行时

### 安装依赖

```bash
bun install
```

### 配置环境变量

复制 `.env.example`，并按需创建本地环境文件，例如 `.env.local`。

当前环境变量：

```env
VITE_API_BASE_URL=http://localhost:8080
VITE_APP_NAME=Vite React Template
```

类型定义位于：

- [src/types/env.d.ts](/F:/note/frontend/react/vite-react-template/src/types/env.d.ts)

### 启动开发环境

```bash
bun run dev
```

默认开发端口：

- `3000`

默认代理配置：

- `/api -> http://localhost:8080`

配置位置：

- [vite.config.ts](/F:/note/frontend/react/vite-react-template/vite.config.ts)

## 常用命令

```bash
bun run dev
bun run build
bun run preview
bun run type-check
bun run lint
bun run lint:fix
bun run format
bun run format:check
bun run test
bun run test:run
bun run test:coverage
bun run test:e2e
bun run playwright:install
bun run shadcn:add button
```

### 命令说明

- `bun run dev`：启动本地开发服务
- `bun run build`：先执行 TypeScript 项目构建检查，再执行 Vite 生产构建
- `bun run preview`：本地预览生产构建产物
- `bun run type-check`：执行 TypeScript 类型检查
- `bun run lint`：执行 ESLint 检查
- `bun run lint:fix`：自动修复部分 ESLint 问题
- `bun run format`：格式化整个项目
- `bun run format:check`：校验格式是否符合 Prettier 规范
- `bun run test`：启动 Vitest 监听模式
- `bun run test:run`：执行一次完整测试
- `bun run test:coverage`：生成测试覆盖率报告
- `bun run playwright:install`：安装 Playwright Chromium 浏览器
- `bun run test:e2e`：执行 Playwright 端到端测试
- `bun run shadcn:add <component>`：安装 shadcn/ui 组件

## 目录结构

```text
.
├─ public/
│  ├─ favicon.svg
│  ├─ icons.svg
│  └─ locales/
├─ src/
│  ├─ assets/                # 静态资源
│  ├─ components/
│  │  ├─ common/             # 通用业务组件
│  │  ├─ layout/             # 布局组件
│  │  └─ ui/                 # shadcn/ui 组件
│  ├─ hooks/                 # 预留 hooks 目录
│  ├─ lib/                   # 基础库封装
│  ├─ mocks/                 # MSW mock 接口
│  ├─ pages/                 # 页面级组件
│  │  ├─ auth/               # 登录页及其共置组件
│  │  └─ users/              # 用户列表示例页
│  ├─ router/                # 路由定义与守卫
│  │  └─ guards/             # 路由守卫示例
│  ├─ services/              # 接口服务封装
│  ├─ store/                 # Zustand store
│  ├─ styles/                # 全局样式入口
│  ├─ types/                 # 全局类型与环境变量类型
│  ├─ App.tsx                # 应用根组件
│  └─ main.tsx               # 应用入口
├─ tests/                    # Vitest 测试初始化
├─ e2e/                      # Playwright 端到端测试
├─ components.json           # shadcn/ui 配置
├─ eslint.config.js          # ESLint 配置
├─ tsconfig.app.json         # 应用 TypeScript 配置
├─ tsconfig.node.json        # Node/Vite/Vitest TypeScript 配置
├─ vite.config.ts            # Vite 配置
└─ vitest.config.ts          # Vitest 配置
```

## 核心目录说明

### `src/components/ui`

这里存放 `shadcn/ui` 组件。项目中导入路径使用别名：

```ts
import { Button } from '@/components/ui/button'
```

注意：

- 导入路径是 `@/components/ui/*`
- 物理文件路径仍然是 `src/components/ui/*`

这是别名映射，不是两套目录。

### `src/pages`

页面级组件统一放在 `src/pages`。

当前页面包括：

- `HomePage`
- `LoginPage`
- `UsersPage`
- `NotFoundPage`

页面私有组件建议与页面共置，例如：

- `src/pages/auth/components/LoginForm.tsx`

这也是当前模板已经采用的方式。

### `src/lib`

放基础能力封装，不放页面级逻辑。

当前包括：

- `axios.ts`：请求实例封装
- `i18n.ts`：国际化初始化
- `query-client.ts`：TanStack Query 客户端配置
- `utils.ts`：通用工具函数

### `src/store`

当前放 `Zustand` store。

目前已有：

- `uiStore.ts`：主题与 UI 状态示例

## 路由说明

路由定义位于：

- [src/router/index.tsx](/F:/note/frontend/react/vite-react-template/src/router/index.tsx)

当前路由结构：

- `/`：首页
- `/login`：登录页
- `/users`：用户列表示例页，当前受 `AuthGuard` 保护
- `*`：404 页面

当前使用方式：

- `createBrowserRouter`
- `lazy + Suspense` 页面懒加载
- `RootLayout` 作为根布局

已预留：

- [src/router/guards/AuthGuard.tsx](/F:/note/frontend/react/vite-react-template/src/router/guards/AuthGuard.tsx)

目前它还是基础守卫组件示例：读取 `localStorage.token` 判断是否登录，未接入真实会话刷新和权限模型。

## 状态管理说明

### Zustand

全局状态通过 `Zustand` 管理。

当前 `uiStore` 示例包含：

- 当前主题 `theme`
- 侧边栏开关状态 `sidebarOpen`
- `persist` 本地持久化
- `devtools` 开发调试支持

### TanStack Query

`TanStack Query` 已初始化，可直接用于服务端状态管理。

当前默认配置：

- 查询 `staleTime` 为 5 分钟
- 查询失败默认重试 1 次
- 关闭窗口聚焦自动重新请求
- 变更请求默认不重试

配置位置：

- [src/lib/query-client.ts](/F:/note/frontend/react/vite-react-template/src/lib/query-client.ts)

## 国际化说明

国际化使用 `i18next + react-i18next`。

当前特性：

- 默认语言：`zh`
- 支持语言：`zh`、`en`
- 使用 `localStorage` 和记住语言设置
- 文案文件通过 HTTP backend 从 `public/locales` 加载

配置位置：

- [src/lib/i18n.ts](/F:/note/frontend/react/vite-react-template/src/lib/i18n.ts)
- [public/locales/zh/common.json](/F:/note/frontend/react/vite-react-template/public/locales/zh/common.json)
- [public/locales/en/common.json](/F:/note/frontend/react/vite-react-template/public/locales/en/common.json)

## 主题系统说明

主题切换通过 `ThemeProvider + uiStore` 完成。

当前支持：

- `light`
- `dark`
- `system`

相关文件：

- [src/components/common/ThemeProvider.tsx](/F:/note/frontend/react/vite-react-template/src/components/common/ThemeProvider.tsx)
- [src/components/common/ThemeToggle.tsx](/F:/note/frontend/react/vite-react-template/src/components/common/ThemeToggle.tsx)

## 表单与请求说明

### Axios

项目已封装基础请求实例：

- 自动读取本地 `token`
- 自动注入 `Authorization`
- `401` 时移除 `token` 并跳转登录页

文件位置：

- [src/lib/axios.ts](/F:/note/frontend/react/vite-react-template/src/lib/axios.ts)

当前这是一个基础实现，后续若进入真实业务阶段，建议补充：

- 错误码约定
- refresh token 流程
- 请求取消
- 统一业务错误提示

### React Hook Form + Zod

登录页示例使用了：

- `React Hook Form`
- `Zod`
- `zodResolver`

参考文件：

- [src/pages/auth/components/LoginForm.tsx](/F:/note/frontend/react/vite-react-template/src/pages/auth/components/LoginForm.tsx)

### MSW mock

开发环境会在应用启动前自动启用 `MSW`，当前 mock 了用户列表接口：

- [src/mocks/handlers.ts](/F:/note/frontend/react/vite-react-template/src/mocks/handlers.ts)
- [src/pages/users/UsersPage.tsx](/F:/note/frontend/react/vite-react-template/src/pages/users/UsersPage.tsx)

`MSW` 只在 `import.meta.env.DEV` 下启用，生产构建不会注册 mock worker。

## Shadcn/ui 说明

配置文件位于：

- [components.json](/F:/note/frontend/react/vite-react-template/components.json)

当前配置特点：

- 风格：`new-york`
- 使用 TypeScript 组件
- CSS 入口：`src/styles/globals.css`
- 别名开启 `resolveAliases`
- 图标库：`lucide`

新增组件命令示例：

```bash
bun run shadcn:add dialog
```

注意：

- 当前模板使用的是 `@radix-ui/*` primitives 作为 shadcn/ui 底层依赖
- 如果未来升级到 shadcn 新版 unified `radix-ui` 包，可以单独做一次迁移，不建议在没有需求时强行切换

## TypeScript 说明

项目使用项目引用模式：

- `tsconfig.json` 作为入口引用
- `tsconfig.app.json` 用于应用代码
- `tsconfig.node.json` 用于 Vite/Vitest 等 Node 侧配置文件

当前 TypeScript 规则特点：

- 开启 `strict`
- `moduleResolution: Bundler`
- `jsx: react-jsx`
- 配置 `@/* -> src/*` 别名

配置文件：

- [tsconfig.app.json](/F:/note/frontend/react/vite-react-template/tsconfig.app.json)
- [tsconfig.node.json](/F:/note/frontend/react/vite-react-template/tsconfig.node.json)

## ESLint 与 Prettier

ESLint 配置文件：

- [eslint.config.js](/F:/note/frontend/react/vite-react-template/eslint.config.js)

当前规则基础：

- JavaScript 推荐规则
- TypeScript 推荐规则
- React Hooks 规则
- Vite React Refresh 规则
- Prettier 冲突规则关闭

特殊处理：

- `src/router/**/*` 关闭 `react-refresh/only-export-components`
- `src/components/ui/**/*` 关闭 `react-refresh/only-export-components`

这是为了兼容当前路由定义和 shadcn/ui 组件导出方式。

Prettier 当前用于整个仓库统一格式。

## 测试说明

测试配置文件：

- [vitest.config.ts](/F:/note/frontend/react/vite-react-template/vitest.config.ts)
- [tests/setup.ts](/F:/note/frontend/react/vite-react-template/tests/setup.ts)

当前配置：

- 运行环境：`jsdom`
- 开启 `globals`
- 引入 `@testing-library/jest-dom`
- 覆盖率提供者：`v8`

当前仓库已经有基础测试示例：

- 工具函数测试
- 登录页渲染测试
- 用户列表页数据渲染测试
- 路由配置测试

### 端到端测试

Playwright 配置文件：

- [playwright.config.ts](/F:/note/frontend/react/vite-react-template/playwright.config.ts)

当前 E2E 覆盖：

- 首页加载
- 主题切换
- 语言切换
- 登录页导航
- 用户列表示例页

首次运行前如本机没有浏览器依赖，先执行：

```bash
bun run playwright:install
```

## 构建与打包说明

Vite 配置文件：

- [vite.config.ts](/F:/note/frontend/react/vite-react-template/vite.config.ts)

当前构建策略：

- 保留 Vite 8 默认 tree-shaking
- `cssCodeSplit: true`
- `sourcemap: false`
- `assetsInlineLimit: 0`
- 资源按目录分类输出
- 对第三方依赖做稳定大类拆包

### 打包产物分类

默认输出目录：

- `dist/`

资源目录分类：

- `dist/assets/js`
- `dist/assets/css`
- `dist/assets/img`
- `dist/assets/fonts`

### 稳定 chunk 分组

当前第三方依赖按以下大类进行手工分包：

- `react-core`
- `router`
- `query`
- `i18n`
- `ui-radix`
- `form`
- `vendor`

这个策略偏向长期维护和缓存稳定性，而不是极端细粒度拆包。

## CI 与提交流程

### Git Hooks

当前已启用 Husky：

- `pre-commit`：执行 `bunx lint-staged`
- `commit-msg`：执行 `bunx commitlint --edit $1`

相关文件：

- [.husky/pre-commit](/F:/note/frontend/react/vite-react-template/.husky/pre-commit)
- [.husky/commit-msg](/F:/note/frontend/react/vite-react-template/.husky/commit-msg)
- [lint-staged.config.js](/F:/note/frontend/react/vite-react-template/lint-staged.config.js)

### GitHub Actions

CI 配置文件：

- [.github/workflows/ci.yml](/F:/note/frontend/react/vite-react-template/.github/workflows/ci.yml)

当前 CI 流程：

1. 安装依赖
2. 类型检查
3. Lint
4. 测试
5. 安装 Playwright Chromium
6. 端到端测试
7. 构建

## 开发建议

### 页面开发

- 页面组件放在 `src/pages`
- 页面私有组件尽量与页面共置
- 通用业务组件放在 `src/components/common`
- 通用 UI 组件优先走 `src/components/ui`

### 状态管理

- 服务端状态优先用 `TanStack Query`
- 本地 UI 状态优先用 `Zustand`
- 页面短期临时状态直接用组件自身状态

### 请求封装

- 接口调用优先基于 `src/lib/axios.ts` 扩展
- 建议后续按业务模块拆 API 文件，而不是把所有请求堆在一个目录里

### 样式

- 全局样式入口在 `src/styles/globals.css`
- Tailwind 原子类优先
- 可复用的 UI 优先通过 shadcn/ui 或已有组件扩展

## 当前限制与后续计划

当前模板已经适合作为业务项目基础盘，但如果目标是企业级管理后台，后续仍建议按下面顺序继续完善：

1. 后台 `AppShell` 与路由元信息体系
2. 认证、会话管理与 RBAC 权限模型
3. 列表页、表单页、状态页的统一范式
4. 用户管理、角色权限、系统设置等真实后台示例
5. 监控、埋点、功能开关、环境分层与联调策略

## 验证命令

提交前建议至少执行：

```bash
bun run lint
bun run type-check
bun run test:run
bun run test:e2e
bun run build
```

如果这四个命令都通过，说明模板当前主流程是完整的。
