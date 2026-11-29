import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);

// node_modules/@comobytes/agent-crew-sdk/dist/index.js
var definePlugin = (definition) => definition;

// src/server.ts
var server_default = definePlugin({
  setup(ctx) {
    ctx.router.get("/hello", () => ({ message: `${ctx.settings.get().greeting ?? "Hello"} from ${ctx.id}` }));
  }
});
export {
  server_default as default
};
