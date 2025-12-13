import type { FastifyRequest } from 'fastify';
import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { z } from 'zod';
import { env } from '../../configs/env.ts';

const MOCK_USER = {
  id: 1,
  username: 'leo_secure',
  email: 'admin@secure.com',
  password: 'password123',
  roles: ['admin', 'user'],
};

const BodyModel = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

export type LoginBody = z.infer<typeof BodyModel>;

export const authRoutes: FastifyPluginAsyncZod = 
  // biome-ignore lint/suspicious/useAwait: <>
  async app => {
    app.post(
      '/login',
      {
        schema: {
          body: BodyModel
        },
      },
      async (
        request: FastifyRequest<{ Body: LoginBody }>,
        reply
      ) => {
        const { email, password } = request.body;

        if (email !== MOCK_USER.email || password !== MOCK_USER.password) {
          return reply.status(401).send({ message: 'Credenciais inválidas' });
        }

        const token = await reply.jwtSign(
          {
            id: MOCK_USER.id,
            roles: MOCK_USER.roles,
          },
          {
            expiresIn: '15m',
          }
        );

        return reply
          .setCookie('accessToken', token, {
            path: '/',
            secure: env.NODE_ENV === 'production',
            httpOnly: true,
            sameSite: 'strict',
          })
          .send({ message: 'Autenticação bem-sucedida.' });
      }
    )

    app.get('/protected', { preHandler: app.authenticate }, (request, reply) => {
      const userId = request.user.id;
      const roles = request.user.roles;

      return reply.send({
        message: `ID do usuário: ${userId}`,
        roles
      });
    })
  };
