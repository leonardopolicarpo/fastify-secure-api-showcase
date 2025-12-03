import { readdirSync } from 'node:fs';
import type { FastifyInstance } from 'fastify';

export const setupRoutes = async (app: FastifyInstance): Promise<void> => {
  const routesPath = `${__dirname}/../http/routes`;
  const files = readdirSync(routesPath).filter(file => file.endsWith('.ts'));

  for (const file of files) {
    // biome-ignore lint/nursery/noAwaitInLoop: <few files>
    const routeModule = await import(`${routesPath}/${file}`);
    
    const route = routeModule.default || routeModule[Object.keys(routeModule)[0]];

    if (typeof route === 'function') {
      app.register(route);
    } else {
      // biome-ignore lint/suspicious/noConsole: <debug>
      console.warn(`[Routes] Skipping file ${file}: Export is not a Fastify Plugin.`);
    }
  }
};