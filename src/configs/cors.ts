import fastifyCors from '@fastify/cors';
import type { FastifyInstance } from 'fastify';
import { env } from './env.ts';

export const setupCors = (app: FastifyInstance) => {
  app.register(fastifyCors, {
    origin: env.CORS_ORIGIN || 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'HEAD'],
  });
};