import fastifyPlugin from "fastify-plugin";
import fastifyMongo from "@fastify/mongodb";
import type { FastifyInstance } from "fastify";

async function connectToMongoDb(app: FastifyInstance) {
  return app.register(fastifyMongo, {
    url: app.config.MONGODB_URL
  });
}

export default fastifyPlugin(connectToMongoDb)
