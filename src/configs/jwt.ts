import fastifyJwt from '@fastify/jwt';
import type { FastifyInstance } from 'fastify';
import { env } from './env.ts';

export const setupJwt = (app: FastifyInstance) => {
  app.register(fastifyJwt, {
    secret: env.JWT_SECRET,
    cookie: {
      cookieName: 'accessToken',
      signed: false,
    },
  });

  app.decorate('authenticate', async (request, reply) => {
    try {
      await request.jwtVerify(); 
    } catch {
      return reply.status(401).send({ 
        message: 'Não autorizado: Token inválido ou não fornecido.',
        code: 'UNAUTHORIZED' 
      });
    }
  });
};