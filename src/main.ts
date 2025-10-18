import Fastify from "fastify";
import cors from "@fastify/cors";
import mongodb from "./plugins/external/mongodb.js"
import notesRoutes from "./routes/notes-routes.js"
import notesRepositoryPlugin from "./plugins/app/notes/note-repository.js";
import envPlugin from "./plugins/app/env.js";

const fastify = Fastify({
  logger: {
      level: 'info',
      transport: {
        target: 'pino-pretty'
      }
    }
});

fastify.register(cors);
fastify.register(envPlugin);
fastify.register(mongodb);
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