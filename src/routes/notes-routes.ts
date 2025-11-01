import { NoteSchema, UpdateNoteReqDtoSchema } from "../schema/note-schema.js";
import { Type } from "typebox";
import type { FastifyPluginAsyncTypebox } from "@fastify/type-provider-typebox";


const plugin: FastifyPluginAsyncTypebox = async (app) => {
  const { notesRepository } = app;

  app.get(
    '/notes',
    {
      schema: {
        response: {
          200: Type.Array(NoteSchema),
        }
      }
    },
    async (request, reply) => {
      reply.status(200).send(
        await notesRepository.getNotes()
      );
    }
  )

  app.get('/notes/generate-id',
    {
      schema: {
        response: {
          200: Type.Object({
            id: Type.String()
          })
        }
      }
    },
    async function (request, reply) {
      reply.status(200).send({
        id: notesRepository.generateId()
      });
    }
  )

  app.get('/notes/:id',
    {
      schema: {
        params: Type.Object({
          id: Type.String(),
        }),
        response: {
          200: NoteSchema,
          404: Type.Object({ message: Type.String() })
        }
      }
    },
    async function (request, reply) {
      const { id } = request.params;
      reply.status(200).send(
        await notesRepository.getNote(id)
      )
    }
  )

  app.post(
    '/notes/:id',
    {
      schema: {
        params: Type.Object({
          id: Type.String()
        }),
        body: UpdateNoteReqDtoSchema,
        response: {
          200: NoteSchema
        }
      }
    },
    async (request, reply) => {
      const { id } = request.params;
      reply.status(200).send(
        await notesRepository.updateNote(id, request.body)
      );
    }
  )
}

export default plugin