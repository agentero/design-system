# AGENTS.md

This file provides guidance to AI agents when working with code in this repository.

## Commands

- `pnpm dev` — Vite dev server for the library itself (rarely used; prefer Storybook).
- `pnpm storybook` — runs Storybook on port 6006. Primary development loop.
- `pnpm build-storybook` — builds `storybook-static/`, including the MCP manifests at `storybook-static/manifests/components.json`. **Must be run before `pnpm build` if you want the MCP server bundled into `dist/`.**
- `pnpm build` — production library build (see Build pipeline below).
- `pnpm tsc` — typecheck with TypeScript 7 (`@typescript/native`), the version the portal runs.
- `pnpm lint` — runs `oxlint src/ lib/` then `oxfmt --check src/ lib/`. Both must pass.
- `pnpm lint:format` — just the `oxfmt` check. There is no `format:write` script; run `pnpm oxfmt src/ lib/` directly to apply formatting.
- `pnpm check:manifest` — validates `storybook-static/manifests/components.json` (description, `@summary`, props and import line per entry). Needs `pnpm build-storybook` first; CI runs both in the `manifest` job.
- `pnpm test` — runs both Vitest projects declared in `vite.config.ts`: `storybook` (story files as tests, via `@storybook/addon-vitest` + Playwright/Chromium) and `unit` (plain node tests, `src/**/*.test.ts`). `pnpm test:storybook` runs only the story suite; `pnpm vitest run <file>` runs a single one.

CI (`.github/workflows/ci.yml`) runs `pnpm lint`, `pnpm tsc`, `pnpm test`, `pnpm build` and the `manifest` job (`pnpm build-storybook` + `pnpm check:manifest`) on PRs to `master` — nothing else gates merges. The `build` job is what makes the `cleanDist` guard (see Build pipeline) fail the PR instead of the publish.

## Architecture

### Package shape

`@agentero/design-system` is a React 19 / Tailwind v4 / Radix UI component library. Each component is **individually importable** via a subpath export (`@agentero/design-system/avatar`, `/lib`, `/theme`). Consumers import only what they use; `sideEffects: false` lets bundlers tree-shake aggressively.

In the repo's `package.json`, exports point directly at source files (`./src/avatar/index.ts`) so `pnpm link` works without a watcher — the consumer's bundler picks up edits via HMR. The published `package.json` is **different** and is generated at build time (see Build pipeline).

### Component layout

Each component lives in its own directory under `src/<component>/`:

```
src/avatar/
  index.ts              # public re-export only
  avatar.tsx            # implementation
  avatar.stories.tsx    # Storybook stories (also the test suite)
```

New components must follow this pattern — `vite.config.ts` globs `src/*/index.{ts,tsx}` and `@storybook/mcp` expects this structure to generate manifests. Creating a file at a different path will not register it as a build entry.

### Component authoring conventions

Study `src/avatar/avatar.tsx` before adding new components — it's the canonical example. Key patterns:

- **`'use client'`** only when the file itself needs it: it calls a hook or creates a context, defines an event handler inline and passes it down, or touches `window`/`document`. Wrapping a Radix primitive is **not** a reason — those packages ship their own directive and expose each part as its own named export, so a Server Component can render them. The exception is a dependency that hangs its parts off a single export the way `cmdk` does (`Command.Item`): that one export arrives as a single client reference and its parts are `undefined`, so the wrapper has to keep the directive. See `src/command/command.tsx`. A file without the directive works from both sides and ships no client JavaScript of its own, so don't add it by default.
- **`tailwind-variants` (`tv`) recipes** exported from the file (e.g. `avatarRecipe`). Use `slots` + `variants` + `defaultVariants`. Consumers can re-use the recipe.
- **Compound internal components** (e.g. `AvatarRoot`, `AvatarImage`, `AvatarFallback`) sharing a `React.createContext` that carries the computed slot styles. The public export is a **single wrapper** (`Avatar`) that composes them — the internal primitives are not exported.
- **Multi-part components** (`Tabs.Root`, `Modal.Content`, ...): export each part as its own named export from the `'use client'` file. Assemble the `Tabs` object in the directive-free `index.ts` from those named imports. Do not export the object from the client file, and do not use `export * as Tabs` in the barrel. React turns each named export of a client module into one client reference, so an object built in `index.ts` holds one reference per part and `Tabs.Content` renders in a Server Component. An object exported from the client file crosses the boundary as one opaque reference and `Tabs.Content` is `undefined` (React error #130). rolldown lowers `export * as` to that same broken shape. See `src/tabs/` for the pattern; `src/client-boundary.test.ts` fails if a client module exports a namespace object.
- **`cn(...)` from `lib`** — always merge incoming `props.className` last: `cn(styles.root(), props.className)`. Never concatenate with template strings.
- **Radix primitives** for behavior; Tailwind for styling. Prefer `ComponentPropsWithRef<typeof Primitive>` over hand-rolled prop types.
- **Native attributes are inherited, not listed.** A props type that extends `ComponentPropsWithRef<'input'>` redeclares a native attribute only when its type differs here (`size` as an enum, behind an `Omit`). The baseline is the HTML element, also for a control built on a library: a prop the native element lacks or types differently is redeclared, so Checkbox keeps Radix's `checked` (with `'indeterminate'`), `defaultChecked` and `onCheckedChange`, redeclares `readOnly` because a native checkbox ignores it and here it stops the toggle, and inherits `disabled`, `required`, `name`, `value` and `aria-invalid`. What the design system does with an attribute goes in the component JSDoc, which also states once that every native attribute is forwarded; docgen does not read the JSDoc above a type alias. See `src/input/input.tsx` and `src/checkbox/checkbox.tsx`.
- **Anchored surfaces share one elevation scale.** Every surface that opens from a trigger and is positioned against it draws `border border-border-default-base-primary` on `bg-bg-default-base-primary`, and takes its shadow and radius from what it is:

  | Surface | Shadow | Radius |
  | -- | -- | -- |
  | Tooltip | `shadow-sm` | `rounded-sm` |
  | Popover (`Popover.Content`) | `shadow-lg` | `rounded-md` |
  | `HoverCard` | `shadow-xl` | `rounded-lg` |
  | `DropdownMenu` content and sub-content | `shadow-xl` | `rounded-lg` |
  | Options list (`Combobox`/`Autocomplete` list, `Select` list, `Command.Root`) | `shadow-xl` | `rounded-md` |

  `Popover` and `DropdownMenu` hand their border, background, padding and shadow to a `Command` they wrap, so a `Command` inside either one shows only its own `Command.Root` row. A new anchored surface takes the row of the one it resembles instead of picking its own values. `src/elevation.test.ts` checks each row against its recipe: change the table and the test together. Toast and Modal are not on this scale: neither hangs from a trigger, and Modal sits on its own overlay without a border, so their recipes keep their own values.
- **Anchored surfaces share one motion.** The same surfaces open by fading in from `scale(0.95)` on `--ease-out-quint`, from the origin their library reports for the trigger (`origin-(--radix-…-transform-origin)`, or `--transform-origin` for Base UI), in 150ms, and close in 100ms; `motion-reduce:` turns it off. A Radix surface uses the `animate-dropdown-slide-*` keyframes keyed on `data-state` and `data-side`. A surface that is routinely reversed mid-way uses a transition instead, because a transition turns around where it is and a keyframe restarts: `HoverCard` (`starting:` and `data-[state=closed]:`) and the Combobox list, which typing opens and closes (`data-starting-style:` and `data-ending-style:`). Tooltip animates only `delayed-open`: once one is open, Radix opens the next as `instant-open` and it shows at once. A chevron that flips while its surface is open (`Select`, `Combobox`, `Accordion`, the `Table` expand button) turns clockwise with `rotate-180` in 200ms on `--ease-out-quint`, with `motion-reduce:transition-none`. The `Switch` thumb slides in 150ms on the same curve. `src/motion.test.ts` checks each surface, the Select and Combobox chevrons and the Switch thumb.

JSDoc and stories are load-bearing here — Storybook's docgen (`react-component-meta`, which Storybook 11 runs on the server) feeds both the Storybook docs page and the MCP manifests consumers rely on. Use the `/document-component <path>` skill for JSDoc and `/story-component <path>` for `.stories.tsx`; those skills encode the MCP-facing conventions (`@summary` tags, required stories, arg controls). Don't hand-roll either.

### Icons

`lucide-react` is a runtime **dependency** of this package, not a peer: the design system owns the icon dependency so consumers never declare or version it. They reach it through the `@agentero/design-system/icons` subpath (`src/icons/index.ts`: a flat `export * from 'lucide-react'` plus a named re-export of the custom icons below). Always import the `*Icon` form: the flat export also carries lucide's bare names (`Tag`, `Table`, `Command`, `Badge`…) that collide with components here, and an auto-import on the bare name lands on the icon. Inside this repo, import from `lucide-react` directly — component modules must not pull the barrel, or a consumer importing one component drags all ~6300 icon symbols into its module graph. Keep its range's floor at the version in the lockfile (`^1.94.0` with 1.94): a consumer only moves its copy when the floor rises, so a lower floor leaves it on older drawings than the ones Storybook shows.

Glyphs the Figma library draws and lucide doesn't ship (Portal UI library → "SVGs Custom") live in `src/icons/custom.ts`, built with `createLucideIcon` so they take lucide's props, carry the `lucide` class and reach consumers through the same subpath. Copy the paths from the Figma export, swap the hardcoded color for `currentColor`, and give every filled path `stroke: 'none'` (the root's stroke would otherwise outline it). Name them `*Icon`, with `Filled` for a solid version of a lucide glyph (`InfoFilledIcon`), never a name lucide already exports (`src/icons/index.test.ts` fails on one). Add each to the named re-export in `index.ts` — a named export wins over the star, so a lucide release that ships the same name can't silently drop ours — and mark the `createLucideIcon` call `/*#__PURE__*/` with `fill`/`stroke` written inline (an object spread counts as a side effect and keeps the call), or a consumer importing one component bundles every custom icon. Components import them from `../icons/custom`, never the barrel.

There is no wrapper component and no size scale. A lucide icon is a plain SVG that takes `className`: `size-*` for size, a `text-*` token for color, `shrink-0` next to text in a flex row.

**Sizes come from the Figma library, per component** (Portal UI library → Icons page, the instance sheet next to the icon masters). The recipes encode them; don't derive a size from the old Material glyph:

| Component | Icon size |
|---|---|
| Button with label | `lg`/`md` 20 · `sm`/`xs` 16 |
| Button icon-only | `lg` 28 · `md` 20 · `sm` 16 · `xs` 12 |
| Tag (lead/trail) | `md`/`sm` 14 · `xs` 12 — icon-only `md` 16 · `sm` 14 · `xs` 12 |
| Avatar fallback | `lg` 28 · `md` 20 · `sm` 16 · `xs` 14 (larger sizes keep `1.5em`) |
| Alert | 16; dismiss = icon-only Button `sm` (16) |
| Toast | 20; dismiss = icon-only Button `sm` (16) |
| DropdownMenu item | leading 20 · submenu chevron 20 |
| Field label tooltip, Combobox, Command | 20 |
| Pagination arrows | 20 · ellipsis 16 (not drawn in Figma; kept from master) |
| Tabs | 16 |
| Modal close | 20, overridden on its icon-only Button `sm` (which would draw 16) |
| Sheet close | 16, the icon-only Button `sm` default (kept from the producerflow-ui sheet it replaces) |
| InputPassword toggle | `sm` 16 · `md`/`lg` 20 |
| InputGroup addon | 20, at `-mx-0.5` (the 16px footprint the 24px glyph had at `-mx-1`, so the text does not move) |
| Combobox / InputSearch clear and chevron | 20 inside the 24px icon button |
| DataTable sort | 16 (Data table / Header cell) |
| Accordion chevron | 16 (the Accordion page is empty; kept from master) |

Components Figma doesn't cover (Checkbox, CheckList, Table) keep the size tuned at the lucide migration, and FileDrop keeps the sizes of the `@agentero/ui` one it was ported from (zone icon 28, preview placeholder 64). The Checkbox check and minus (and the Combobox row check that mirrors them) are not Material: they are cut from the library's Base Checkbox, so they stay as local SVGs in `checkbox/icons.tsx` and `combobox/icons.tsx`. When a Button or Item sizes its icon through `[&_svg]:size-*`, override it on that element with the same variant, never with a `size-*` on the icon — the recipe's compound selector outranks it.

**Stroke is 1.5, set once in `themes/base.css`** (`svg.lucide { stroke-width: 1.5 }` in the base layer): the Figma library draws every lucide icon at 1.5 and lucide ships 2. It reaches consumers through the theme they already import, with no `LucideProvider`. Don't pass `strokeWidth` to an icon — the CSS rule beats the attribute it writes, so the prop does nothing; put a `stroke-*` utility on the icon instead, which beats the base layer.

**Color comes from `text-*`, never `fill-*`.** Lucide paints with `stroke="currentColor"` on a root that carries `fill="none"`, so a `fill-*` rule either does nothing to it or — with `fill-current` — turns its open paths into solid blobs (the Alert warning triangle became a filled wedge that way). A recipe whose icon token differs from its text token scopes a `text-<token>` to the icon: `[&_svg]:text-*` on the DropdownMenu item, `[&>svg]:text-*` on the Tabs trigger, `*:[svg]:text-*` on the InputGroup addon, and on the element itself for the Field label tooltip trigger, which wraps nothing but the icon. Button and Tag set none: every `icon-button-*` and `icon-tag-*` token equals its `text-button-*` / `text-tag-*` twin, so the icon inherits the element's color and a consumer's `text-*` on a Button or Tag reaches the icon too. Consumers still pass filled `@agentero/icons` SVGs, and those need painting, so each such recipe (Button, Tag, Tabs, DropdownMenu, Pagination, Alert, Toast, Field, InputGroup addon) carries two compatibility rules in its base, taken from `src/icons/legacy-fill.ts` (`legacyIconFill`; it lives under `src/` because that is the only directory the consumers' Tailwind scans, so the class text cannot move to `lib/`):

```
[&_:where(svg:not([fill=none]))]:fill-current   [&_:where(svg_path[fill]:not([fill=none]))]:fill-current
```

The first paints a legacy icon whose root has no `fill="none"` (a bare `<path>` otherwise renders black — SVG's default — and `text-*` cannot reach it); lucide's root is excluded by the `:not()`. The second repaints a `<path>` that carries its own hardcoded `fill`, which is what `@agentero/icons` ships (root `fill="none"`, path `fill="#434856"`) — CSS inheritance does not beat a presentation attribute on the element itself. Its `:not([fill=none])` skips the transparent mask path some Material glyphs put in front of the drawing, which would otherwise paint as a solid square. Both sit in `:where()` so they keep the class's (0,1,0) specificity and a consumer's own `[&_path]:fill-*` on the icon or on the row still wins: they are a fallback, not a rule. Avatar carries only the first (`legacyIconRootFill`) — a fallback is often a logo whose paths bring their own brand fills. Alert is the one place where the slot class lands on the icon's own `<svg>`, so there the same two rules target the element itself: `[&:where(:not([fill=none]))]:fill-current [&_:where(path[fill]:not([fill=none]))]:fill-current` (`legacyIconSelfFill`) — a `[&_svg…]` variant on the svg matches nothing. `Button/LegacyFilledIcon` renders lucide, bare-path, hardcoded-fill and masked side by side across the variants, `Alert/LegacyFilledIcon` covers the `&` form and `InputGroup/LegacyFilledIcon` the addon; they are the regression fixtures for the rules, so keep them until the consumers finish migrating and the module can go.

Not supported: an SVG whose root carries `fill="none"` and whose `<path>` has neither `fill` nor `stroke`. It paints nothing on its own, no `@agentero/icons` glyph has that shape (the ten with such a root are stroke-drawn pictograms, which a fill rule would wreck), and the only icon that did was the design system's own deleted lightbulb. The recipes do not paint it.

`Foundations/*` stories document a convention rather than a component: they declare no `meta.component` and carry `!manifest`, so they stay out of the manifest (the component catalogue) instead of landing in it as an error entry, which `scripts/check-manifest.mjs` now flags.

### Theme / tokens

`themes/base.css` is the single source of truth for design tokens, declared as CSS custom properties inside a Tailwind v4 `@theme { ... }` block. Consumers include it via:

```css
@import 'tailwindcss';
@source "@agentero/design-system/theme";
```

Components reference tokens either through Tailwind utility classes Tailwind generates from `@theme` (e.g. `bg-bg-default-base-primary`) or directly via `var(--...)`. **Do not hardcode hex colors** in component recipes except for palettes that are deliberately not themeable (see `COLORIZE_PALETTE` in `avatar.tsx` for precedent — document the exception).

### Build pipeline (`vite.config.ts`)

`pnpm build` runs Vite in library mode with four custom plugins, in order:

1. **`vite-plugin-dts`** emits `.d.ts` files alongside each entry, excluding `*.stories.*` and `*.test.*`.
2. **`generatePackageJson`** writes a *different* `package.json` into `dist/`. The shipped exports map points at compiled `.js` + `.d.ts`, not the source TS. It also adds `exports['./theme.css']`, an `./mcp` entry, and a `bin` for `design-system-mcp`.
3. **`bundleMcpServer`** uses esbuild to bundle `mcp/server.ts` → `dist/mcp/server.mjs` and copies `storybook-static/manifests/` and `storybook-static/services/` into `dist/mcp/`: since Storybook 11, each manifest entry points with a `$ref` to its docgen and stories under `services/core/`, and the server resolves those paths next to itself. **Silently skipped** if the manifests don't exist — always run `pnpm build-storybook` before `pnpm build` when preparing a release, or the published package will be missing the MCP server.
4. **`cleanDist`** removes the `dist/_virtual` directory Rollup sometimes leaves behind with `preserveModules: true`, and **fails the build** if `dist/node_modules` exists, naming the packages in it (see below).

Rollup externals include all peer deps and all runtime deps, along with their subpaths (`react/jsx-runtime`, `@base-ui/react/combobox`). Anything else gets bundled under `dist/node_modules`, which npm never publishes, so the import would break in the app; `cleanDist` fails the build when that happens. `preserveModules: true` keeps the output file structure aligned with source paths, so subpath imports resolve correctly.

### MCP server (`mcp/server.ts`)

Uses `@storybook/mcp` to expose three tools — `docs-list`, `docs-show`, `docs-show-story` — backed by the manifests Storybook emits. The runtime server reads manifests from a directory sibling to the bundled `server.mjs`; **do not** hardcode paths relative to CWD. The `manifestProvider` reaches the tools only through `transport.listen(context)`: the stdio transport sets the custom context on every message, so assigning `server.ctx.custom` is overwritten and every tool falls back to the HTTP provider and fails. When adding new MCP tools, follow the existing `tmcp` + Valibot adapter pattern.

### Publishing

- `publish.yml` auto-publishes to npm on push to `master`, and can also be run by hand on `master` from the Actions tab (the `npm` environment only deploys from `master`). It releases everything since the latest `v*` tag: a minor bump when that range adds a `src/*/index.ts`, a patch otherwise. A run that fails leaves no tag, so the next run picks up its commits too.
- A major release is a manual run of `publish.yml` with `bump: major`; use the `/publish-major` slash command, which dispatches it and reports back the run URL.
- `publish.yml` publishes through npm trusted publishing (OIDC), so there is no npm token. The trusted publisher in the package settings on npmjs.com is tied to the `publish.yml` filename and the `npm` environment and allowed to run `npm publish`. Renaming the workflow file or the environment, or publishing from another workflow, breaks publishing until a publisher on npmjs.com matches.

## Commits and pull requests

**Commits**: `<type>(<scope>): <description>`, as the PR title below, with a body only when a reviewer needs the why. No attribution: `.claude/settings.json` turns off the `Co-Authored-By: Claude` trailer.

**Title**: the conventional commit subject, `<type>(<scope>): <description>`, imperative and starting lowercase (component names keep their PascalCase), with the Linear id at the end when there is a ticket: `feat(file-drop): add FileDrop (ENG-1787)`, or the ids comma-separated when the PR closes more than one: `feat(select): add Select (ENG-1782, ENG-1991)`. The scope is the component directory (`file-drop`), or the directories comma-separated with no space when the change touches more than one component (`fix(table,modal)`). A change to something other than a component takes the area's name: `theme`, `icons`, `build`, `storybook`, `agents`, `deps`. Leave the scope out for a repo-wide change.

**Description**: free-form and short enough to read in a few seconds. No template and no headers (`## Summary`, `## Changes`, `## Rationale`, `Why?`/`How?`).

- `Related to <Linear issue URL>` on the first line when there is a ticket, one line per issue when there are several, then a blank line.
- What the change does, in a sentence or a short paragraph: a fact about the resulting code, not the story of how you got there and not the ticket restated.
- Implementation details only when a reviewer cannot see them in the diff and needs them: a deliberate tradeoff, a behaviour change that is not visible, something left out on purpose. A change to the public API or the manifest a consumer would notice goes here.
- For a stacked PR, its place ("2 of 2, on top of #123").
- For a defect, the steps that reproduce it and confirm the fix, as a short checklist.
- Code formatting for identifiers. A GitHub alert (`> [!WARNING]`) only for what a reviewer must not miss, such as a breaking change or a manual step after merge.
- Never a "Testing" section listing the tests you wrote, and no attribution: `.claude/settings.json` turns off the `Generated with Claude Code` line, and no session link.

Write it in plain language.

## Tooling notes

- **Formatter is `oxfmt`, not Prettier.** Config lives in `.oxfmtrc.json`. Tabs (width 2), single quotes, `bracketSameLine: true`, `trailingComma: none`, `arrowParens: 'avoid'`, and a custom import-sort order: `server-only` → `react` → `builtin` → `external` → `@agentero/*` → `lib/*`/`modules/*` → relative → style → unknown. Respect this — sorting or quoting the Prettier way will produce a diff CI rejects.
- **Linter is `oxlint`, not ESLint.** Config in `.oxlintrc.json`. Plugin set is `typescript` / `react` / `vitest` / `jsx-a11y`. The `correctness` category (which includes `react/exhaustive-deps` and the `jsx-a11y` checks) is enforced as errors, plus `react/rules-of-hooks` (off in `*.stories.tsx`, whose `render` functions call hooks). `correctness` also includes the React Compiler checks: `react/refs` (no ref read or written during render) and `react/set-state-in-effect` (no synchronous `setState` in an effect). When the pattern is deliberate, disable that one line with `// oxlint-disable-next-line <plugin>/<rule> -- <why>`, or `{/* oxlint-disable-next-line <plugin>/<rule> -- <why> */}` among JSX children, where a `//` line is rendered as text. Always write the `<why>`: nothing checks it, but `pnpm lint` fails on a disable that no longer suppresses anything. A `role="status"` live region is one such case: `jsx-a11y/prefer-tag-over-role` would turn it into an `<output>`, a form control.
- **Two TypeScripts.** `tsc` is TypeScript 7, installed as `@typescript/native` (`npm:typescript@7.x`). The `typescript` package stays an alias of TypeScript 6 (`npm:@typescript/typescript6`), because Storybook's docgen and `vite-plugin-dts` need the compiler API that TypeScript 7.0 lacks: without the alias, pnpm hands them TypeScript 7 and `build-storybook` fails.
- **pnpm 12**, pinned in `packageManager` (`brew install pnpm` once; it switches to the pinned version). Lockfile is `pnpm-lock.yaml`, `--frozen-lockfile` in CI. Node 26.
- Every pnpm setting lives in `pnpm-workspace.yaml` (this repo is not a workspace): `minimumReleaseAge`, the `allowBuilds` list of dependencies that may run install scripts, and the security `overrides`. Do not add `resolutions` to `package.json`; pnpm ignores it.
- The layout is strict: an import works only if `package.json` declares the package. Something that arrives only through another dependency fails in the build and in `tsc`, so declare it.
- pnpm rejects versions published less than a day ago (`minimumReleaseAge: 1440`), also with `--frozen-lockfile`. Wait a day or pin the previous version; do not lower the setting.
