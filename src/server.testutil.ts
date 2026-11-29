import type { PluginContext, PluginDefinition, PluginHandler } from '@comobytes/agent-crew-sdk';

type Settings = Record<string, string | number | boolean | undefined>;

/** Runs a plugin's `setup` against a recording context. Add the parts of `ctx` your plugin starts using. */
export function setupPlugin(def: PluginDefinition, settings: Settings = {}) {
  const routes: Record<string, PluginHandler> = {};
  const add = (method: string) => (path: string, handler: PluginHandler) => { routes[`${method} ${path}`] = handler; return router; };
  const router = { get: add('GET'), post: add('POST'), put: add('PUT'), delete: add('DELETE') };
  const ctx = { id: 'test', router, settings: { get: () => settings } } as unknown as PluginContext;
  def.setup(ctx);
  const call = (route: string) => routes[route]({ params: {}, query: new URLSearchParams(), body: {} });
  return { call };
}
