import { app } from './configs/app.ts';
import { env } from './configs/env.ts';

app.listen({ port: env.PORT });