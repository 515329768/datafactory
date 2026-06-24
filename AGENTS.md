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

<!-- gitnexus:start -->
# GitNexus — Code Intelligence

This project is indexed by GitNexus as **datafactory** (13361 symbols, 31649 relationships, 300 execution flows). Use the GitNexus MCP tools to understand code, assess impact, and navigate safely.

> Index stale? Run `node .gitnexus/run.cjs analyze` from the project root — it auto-selects an available runner. No `.gitnexus/run.cjs` yet? `npx gitnexus analyze` (npm 11 crash → `npm i -g gitnexus`; #1939).

## Always Do

- **MUST run impact analysis before editing any symbol.** Before modifying a function, class, or method, run `impact({target: "symbolName", direction: "upstream"})` and report the blast radius (direct callers, affected processes, risk level) to the user.
- **MUST run `detect_changes()` before committing** to verify your changes only affect expected symbols and execution flows. For regression review, compare against the default branch: `detect_changes({scope: "compare", base_ref: "master"})`.
- **MUST warn the user** if impact analysis returns HIGH or CRITICAL risk before proceeding with edits.
- When exploring unfamiliar code, use `query({search_query: "concept"})` to find execution flows instead of grepping. It returns process-grouped results ranked by relevance.
- When you need full context on a specific symbol — callers, callees, which execution flows it participates in — use `context({name: "symbolName"})`.
- For security review, `explain({target: "fileOrSymbol"})` lists taint findings (source→sink flows; needs `analyze --pdg`).

## Never Do

- NEVER edit a function, class, or method without first running `impact` on it.
- NEVER ignore HIGH or CRITICAL risk warnings from impact analysis.
- NEVER rename symbols with find-and-replace — use `rename` which understands the call graph.
- NEVER commit changes without running `detect_changes()` to check affected scope.

## Resources

| Resource | Use for |
|----------|---------|
| `gitnexus://repo/datafactory/context` | Codebase overview, check index freshness |
| `gitnexus://repo/datafactory/clusters` | All functional areas |
| `gitnexus://repo/datafactory/processes` | All execution flows |
| `gitnexus://repo/datafactory/process/{name}` | Step-by-step execution trace |

## CLI

| Task | Read this skill file |
|------|---------------------|
| Understand architecture / "How does X work?" | `.claude/skills/gitnexus/gitnexus-exploring/SKILL.md` |
| Blast radius / "What breaks if I change X?" | `.claude/skills/gitnexus/gitnexus-impact-analysis/SKILL.md` |
| Trace bugs / "Why is X failing?" | `.claude/skills/gitnexus/gitnexus-debugging/SKILL.md` |
| Rename / extract / split / refactor | `.claude/skills/gitnexus/gitnexus-refactoring/SKILL.md` |
| Tools, resources, schema reference | `.claude/skills/gitnexus/gitnexus-guide/SKILL.md` |
| Index, status, clean, wiki CLI commands | `.claude/skills/gitnexus/gitnexus-cli/SKILL.md` |

<!-- gitnexus:end -->
