import { type FastifyInstance, type FastifyPluginOptions } from "fastify";
import cors from "@fastify/cors";
import mongodb from "./plugins/external/mongodb.js"
import notesRoutes from "./routes/notes-routes.js"
import notesRepositoryPlugin from "./plugins/app/notes/note-repository.js";
import envPlugin from "./plugins/app/env.js";
import tagsRepository from "./plugins/app/tags/tags-repository.js";
import tagsRoutes from "./routes/tags-routes.js"

export default async function main(
  fastify: FastifyInstance,
  opts: FastifyPluginOptions
) {
  fastify.register(cors);
  fastify.register(envPlugin);
  fastify.register(mongodb);
  
  fastify.register(tagsRepository);
  fastify.register(tagsRoutes);
  
  fastify.register(notesRepositoryPlugin);
  fastify.register(notesRoutes);
  
  const start = async () => {
    try {
      await fastify.listen({ port: 3000 });
    } catch (err) {
      fastify.log.error(err);
      process.exit(1);
    }
  }
  start();
}
