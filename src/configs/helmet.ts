import { fastifyHelmet } from '@fastify/helmet';
import type { FastifyInstance } from 'fastify';

export const setupHelmet = (app: FastifyInstance) => {
  app.register(fastifyHelmet);
};