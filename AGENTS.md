# Repository Guidelines

## Project Structure & Module Organization

```
src/
├── api/           # HTTP request modules (one per domain)
├── assets/        # Static assets (images, fonts)
├── components/    # Shared components (e.g., commonTable, BaseDialog)
├── composables/   # Composition API hooks (reusable logic)
├── icons/         # SVG icons and icon registration
├── mixins/        # Vue 2 mixins (legacy, prefer composables)
├── plugins/       # Plugin registration (icon-compat, Element Plus, etc.)
├── router/        # Vue Router configuration and guards
├── store/         # Vuex modules
├── styles/        # SCSS variables, mixins, and global styles
├── utils/         # Utility functions
└── views/         # Page-level components (one folder per module)
```

Documentation lives in `docs/`:
- `docs/knowledge/` — development knowledge base (automatically loaded as context for AI agents)
- `docs/agents/` — agent configuration files
- `docs/tool/` — Vue 2→3 migration scripts (historical reference only)

## 知识库（自动加载）

每次会话开始时，自动读取 `docs/knowledge/` 下所有 `.md` 文件（不含 `.obsidian/` 目录）作为项目知识上下文。这些文件由人工不定期更新，以最新文件内容为准。

## Build, Test, and Development Commands

| Command | Description |
|---------|-------------|
| `npm run dev` / `npm run serve` | Start Vite dev server with HMR |
| `npm run build` | Production build (8 GB heap, chunk splitting) |
| `npm run preview` | Preview production build locally |

This project uses **Vite 6** as the build tool. No test runner is currently configured.

## Coding Style & Naming Conventions

- **Language**: JavaScript (ES6+), Vue 3 SFCs, SCSS
- **Indentation**: 2 spaces, no tabs
- **Naming**:
  - Components: `PascalCase` (`BaseDialog.vue`, `SearchInp.vue`)
  - Files and folders: `camelCase` (`commonTable/index.vue`)
  - Vuex modules: `camelCase`
  - Constants and env vars: `UPPER_SNAKE_CASE`
- **Component API**: Vue 3 Options API is the current standard (511 components). Composition API via `setup()` or `<script setup>` is preferred for new pages.
- **SCSS**: Use `@use` instead of `@import`; global variables and mixins are auto-injected.
- **Linting**: ESLint 5 + eslint-plugin-vue 5. Run via `npm run lint` (if configured).

## Testing Guidelines

No test framework is currently set up in this project. Manual testing is performed via the dev server.

## Commit & Pull Request Guidelines

- **Commits**: Use clear, concise Chinese or English summaries (e.g., `feat: `, `fix: `). Prefix with conventional commit types (`feat`, `fix`, `refactor`, `docs`, `chore`) when possible.
- **Pull Requests**: Include a description of changes, screenshots for UI changes, and reference any related issues. Keep PRs focused on a single concern.

## Security & Configuration

- **Environment**: Backend URL is set via `VITE_BACKEND_URL` in `.env` (default: `http://172.18.60.91:2889`). A `.env.example` template is committed; `.env` itself is gitignored.
- **Secrets**: Never commit `.env` or any file containing tokens, passwords, or API keys. Use `.env.example` to document required variables.
- **Proxying**: Dev server proxies `/factorygateway/*` to the backend. Adjust `VITE_BACKEND_URL` for local development.

## AI Agent Instructions

- At session start, `docs/knowledge/` files are automatically loaded as project context (excluding `.obsidian/`).
- Follow existing code patterns (especially the Options API order) when maintaining legacy components.
- Use `@` alias for `src/` imports (auto-configured in Vite).
- Directory imports (e.g., `./commonTable`) resolve to `index.vue` via a custom Vite plugin.
