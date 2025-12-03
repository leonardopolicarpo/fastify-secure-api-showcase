import { fastify } from 'fastify';
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from 'fastify-type-provider-zod';

import { setupCookie } from './cookie.ts';
import { setupCors } from './cors.ts';
import { setupHelmet } from './helmet.ts';
import { setupJwt } from './jwt.ts';
import { setupRateLimit } from './rate-limit.ts';
import { setupRoutes } from './routes.ts';

const app = fastify().withTypeProvider<ZodTypeProvider>();

app.setSerializerCompiler(serializerCompiler);
app.setValidatorCompiler(validatorCompiler);

setupCookie(app);
setupJwt(app);
setupHelmet(app);
setupRateLimit(app);
setupCors(app);
await setupRoutes(app);

export { app };