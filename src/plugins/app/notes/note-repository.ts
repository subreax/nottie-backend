import type { FastifyInstance } from "fastify";
import { type Note, type UpdateNoteReqDto } from "../../../schema/note-schema.js";
import { fastifyPlugin } from 'fastify-plugin'
import { randomUUID } from "crypto";

declare module 'fastify' {
  interface FastifyInstance {
    notesRepository: ReturnType<typeof createNotesRepository>;
  }
}

export function createNotesRepository(app: FastifyInstance) {
  const db = app.mongo.db!!;
  const notes = db.collection<Note>('notes');

  return {
    async getNote(id: string): Promise<Note> {
      const note = await notes.findOne({ id: id });
      if (note) {
        return note;
      }

      throw new Error(`Note with id '${id}' not found`);
    },

    generateId(): string {
      return randomUUID().toString();
    },

    async updateNote(id: string, updatedFields: UpdateNoteReqDto): Promise<Note> {
      const currentNote = await notes.findOne({ id: id });
      if (currentNote) {
        await notes.updateOne({ id: id }, {
          "$set": getNoteUpdatedFields(updatedFields)
        });
      }
      else {
        await notes.insertOne(toModel('update-req-dto', id, updatedFields));
      }

      return (await notes.findOne({ id: id }))!;
    },

    async getNotes(): Promise<Note[]> {
      return await notes.find()
        .sort('lastEdit', 'desc')
        .toArray();
    }
  }
}

function getNoteUpdatedFields(dto: UpdateNoteReqDto): Partial<Note> {
  const fields: Partial<Note> = {};
  if (dto.title !== undefined) {
    fields.title = dto.title;
  }
  if (dto.content !== undefined) {
    fields.content = dto.content;
  }
  if (dto.tags !== undefined) {
    fields.tags = dto.tags;
  }
  fields.lastEdit = new Date().valueOf();
  return fields;
}

function toModel(type: 'update-req-dto', id: string, dto: UpdateNoteReqDto): Note {
  return {
    id: id,
    title: dto.title ?? '',
    content: dto.title ?? '',
    tags: dto.tags ?? [],
    lastEdit: new Date().valueOf()
  }
}

export default fastifyPlugin((app: FastifyInstance) => {
  const repo = createNotesRepository(app);
  app.decorate("notesRepository", repo);
});