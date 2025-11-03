import { Type, type FastifyPluginAsyncTypebox } from "@fastify/type-provider-typebox";
import { TagSchema } from "../schema/tag-schema.js";

const plugin: FastifyPluginAsyncTypebox = async (app) => {
  app.get(
    '/tags', 
    {
      schema: {
        response: {
          200: Type.Array(TagSchema)
        }
      }
    },
    async (request, reply) => {
      reply.status(200).send(await app.tagsRepository.getTags());
    }
  )

  app.get(
    '/tags/:id',
    {
      schema: {
        params: Type.Object({
          id: Type.String()
        }),
        response: {
          200: TagSchema,
          404: Type.Object({
            message: Type.String()
          })
        }
      }
    },
    async (request, reply) => {
      const { id } = request.params;
      const tag = await app.tagsRepository.getTag(id);
      if (tag !== null) {
        reply.status(200).send(tag);
      } else {
        reply.status(404).send({ message: 'Not found' })
      }
    }
  )

  app.post(
    '/tags',
    {
      schema: {
        body: Type.Object({
          name: Type.String()
        }),
        response: {
          200: TagSchema
        }
      }
    },
    async (request, reply) => {
      const name = request.body.name;
      reply.status(200).send(await app.tagsRepository.createTag(name));
    }
  )
}

export default plugin