import fastifyPlugin from "fastify-plugin";
import type { Collection } from "mongodb";
import type { Tag } from "../../../schema/tag-schema.js";
import { randomUUID } from "crypto";

declare module 'fastify' {
  interface FastifyInstance {
    tagsRepository: TagsRepository
  }
}

class TagsRepository {
  private tagsCollection: Collection<Tag>;

  constructor(tagsCollection: Collection<Tag>) {
    this.tagsCollection = tagsCollection;
  }

  async getTags(): Promise<Tag[]> {
    return await this.tagsCollection.find().toArray();
  }

  async getTag(id: string): Promise<Tag | null> {
    return await this.tagsCollection.findOne({
      id: id
    });
  }

  async createTag(name: string): Promise<Tag> {
    const result = await this.tagsCollection.insertOne({
      id: randomUUID(),
      name: name
    });

    return (await this.tagsCollection.findOne({ _id: result.insertedId }))!;
  }
}

export default fastifyPlugin(async (app) => {
  const collection = await app.mongo.db?.createCollection<Tag>("tags")!;
  app.decorate('tagsRepository', new TagsRepository(collection));
});
