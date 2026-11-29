# Agent Crew plugin template

A starting point for an Agent Crew plugin: TypeScript, Agent Crew's shared components, Ant Design, styled-components with typed theme tokens, ESLint, `node:test` and CI.

## Start a new plugin

1. On GitHub, click **Use this template** and name the repository `agent-crew-plugin-<id>`.
2. Clone it into a folder Agent Crew looks for plugins in (by default `~/.agent-crew/plugins/<id>`; the folder name must equal the id).
3. Run:

```bash
npm install                      # also installs the lint tools
npm run setup -- <id> "<Name>"   # once; the name is optional
npm run watch
```

4. Start Agent Crew with `AGENT_CREW_PLUGIN_DEV=1`, then turn the plugin on in Settings → Plugins.

Then replace this section with what your plugin does.

## Commands

| Command | What it does |
| --- | --- |
| `npm run build` / `watch` | Bundles `src/` into `server.mjs` and `web.js` |
| `npm run lint` / `lint:fix` | ESLint, with a copy of the app's rules |
| `npm run typecheck` | `tsc` |
| `npm test` | Tests in `src/**/*.test.ts` |
| `npm run check` | All of the above checks and a build; CI runs this |

**Commit `server.mjs` and `web.js`.** Install from Git needs them, so rebuild after every source change. CI fails if they are out of date.

## Layout

```
plugin.json            id, name, tab, settings
src/server.ts          backend routes
src/web.tsx            browser entry
src/HelloTab.tsx       example tab
src/styled.d.ts        types `theme.token` in styled components
src/server.testutil.ts fake plugin context for tests
tools/lint/            ESLint, separate because typescript-eslint needs TypeScript 6
```

## Components and styling

Use the shared components of [`@comobytes/agent-crew-ui`](https://www.npmjs.com/package/@comobytes/agent-crew-ui) first. It is already installed, and its README on npm lists them. Import by subpath:

```tsx
import { PageHeader } from '@comobytes/agent-crew-ui/PageHeader';
```

Do not add `UIProvider`: Agent Crew themes the tab, so the components follow the user's theme. Check both dark and light. If a component you need is missing and other plugins could use it too, consider adding it to the library instead of this plugin.

Use Ant Design directly for what the library does not cover, and styled-components for layout, with values from `theme.token`. Inline `style` is a lint error. The app provides `react`, `antd` and `styled-components` when the plugin runs, so they are not bundled into `web.js`; the library components you import are.

See the [SDK](https://www.npmjs.com/package/@comobytes/agent-crew-sdk) for the manifest, sign-in, agent tools and starting tasks. Lint rules in `tools/lint/` do not update by themselves.
