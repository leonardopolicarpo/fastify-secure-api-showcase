import { fastify } from 'fastify';
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from 'fastify-type-provider-zod';

import { setupCors } from './cors.ts';
import { setupHelmet } from './helmet.ts';
import { setupRateLimit } from './rate-limit.ts';
import { setupRoutes } from './routes.ts';

const app = fastify().withTypeProvider<ZodTypeProvider>();

app.setSerializerCompiler(serializerCompiler);
app.setValidatorCompiler(validatorCompiler);

setupHelmet(app);
setupRateLimit(app);
setupCors(app);
await setupRoutes(app);

export { app };