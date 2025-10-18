import type { FastifyInstance, FastifyPluginOptions } from "fastify";
import { type Note, NoteSchema } from "../schema/note-schema.js";


export async function notesRoutes(app: FastifyInstance, options: FastifyPluginOptions) {
  const { notesRepository } = app;

  app.get<{Reply: Note}>('/note', async (request, reply) => {
    return await notesRepository.getNote();
  })

  app.post<{Body: Note, Reply: Note}>(
    '/note',
    {
      schema: {
        body: NoteSchema,
        response: {
          200: NoteSchema
        }
      }
    },
    async (request, reply) => {
      reply.status(200).send(
        await notesRepository.updateNote(request.body)
      );
    }
  )
}

export default notesRoutes