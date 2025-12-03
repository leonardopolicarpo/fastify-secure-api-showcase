import { z } from 'zod';

const envSchema = z.object({
  PORT: z.coerce.number().default(3333),
  DATABASE_URL: z.string().url().startsWith('postgresql://'),
  CORS_ORIGIN: z.string().url().startsWith('http')
});

export const env = envSchema.parse(process.env);