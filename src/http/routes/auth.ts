import type { FastifyPluginCallbackZod } from 'fastify-type-provider-zod';
import { env } from '../../configs/env.ts';

const MOCK_USER = {
  id: 1,
  username: 'leo_secure',
  roles: ['admin', 'user'],
};

export const authRoutes: FastifyPluginCallbackZod = (app) => {
  app.post('/login', async (_, reply) => {
    const token = await reply.jwtSign(
      {
        id: MOCK_USER.id,
        roles: MOCK_USER.roles
      },
      {
        expiresIn: '15m'
      }
    );

    reply
      .setCookie('accessToken', token, {
        path: '/',
        secure: env.NODE_ENV === 'production',
        httpOnly: true,
        sameSite: 'strict',
      })
      .send({ message: 'Autenticação bem-sucedida. Token enviado via HttpOnly Cookie.' });
  });

  app.get('/protected', { preHandler: app.authenticate }, (request) => {
    const userId = request.user.id; 
    const roles = request.user.roles;

    return {
      message: `ID do usuário: ${userId}`,
      roles
    };
})
};
