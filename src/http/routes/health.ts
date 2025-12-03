import type { FastifyPluginCallbackZod } from 'fastify-type-provider-zod';

export const createQuestionRoute: FastifyPluginCallbackZod = app => {
  app.get('/health', () => {
    return 'OK';
  });
}