import { readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { FastifyInstance } from 'fastify';

export const setupRoutes = async (app: FastifyInstance): Promise<void> => {
  const __filename = fileURLToPath(import.meta.url);
  const currentDir = dirname(__filename);

  const routesPath = join(currentDir, '..', 'http', 'routes');

  const files = readdirSync(routesPath).filter(file => file.endsWith('.ts'));

  for (const file of files) {
    const filePath = join(routesPath, file);
    // biome-ignore lint/nursery/noAwaitInLoop: <few files>
    const routeModule = await import(`file://${filePath}`);
    
    const route = routeModule.default || routeModule[Object.keys(routeModule)[0]];

    if (typeof route === 'function') {
      app.register(route);
    } else {
      // biome-ignore lint/suspicious/noConsole: <debug>
      console.warn(`[Routes] Skipping file ${file}: Export is not a Fastify Plugin.`);
    }
  }
};