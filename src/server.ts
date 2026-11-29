import { definePlugin } from '@comobytes/agent-crew-sdk';

export default definePlugin({
  setup(ctx) {
    // GET /api/p/<id>/hello
    ctx.router.get('/hello', () => ({ message: `${ctx.settings.get().greeting ?? 'Hello'} from ${ctx.id}` }));
  },
});
