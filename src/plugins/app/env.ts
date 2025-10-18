import type { FastifyInstance } from "fastify";
import fastifyPlugin from "fastify-plugin";
import { env } from "process";

declare module 'fastify' {
  export interface FastifyInstance {
    config: {
      MONGODB_URL: string
    }
  }
}

export default fastifyPlugin((app: FastifyInstance) => {
  const config = {
    MONGODB_URL: env.MONGODB_URL!!
  }

  app.decorate("config", config);
});
