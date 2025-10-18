import type { FastifyInstance } from "fastify";
import { type Note } from "../../../schema/note-schema.js";
import { fastifyPlugin } from 'fastify-plugin'

declare module 'fastify' {
  interface FastifyInstance {
    notesRepository: ReturnType<typeof createNotesRepository>;
  }
}

export function createNotesRepository(app: FastifyInstance) {
  const db = app.mongo.db!!;
  const notes = db.collection<Note>('notes');

  const noteId = "xxx";

  return {
    async getNote(): Promise<Note> {
      const note = await notes.findOne({ id: noteId });
      if (note) {
        return note;
      }

      const newNote = await notes.insertOne({
        id: noteId,
        title: "",
        content: ""
      });

      return (await notes.findOne({ _id: newNote.insertedId }))!!;
    },

    async updateNote(newNote: Note): Promise<Note> {
      return (await notes.findOneAndUpdate({ id: noteId }, 
        {
          "$set": {
            title: newNote.title,
            content: newNote.content
          }
        }
      ))!!;
    }
  }
}

export default fastifyPlugin((app: FastifyInstance) => {
  const repo = createNotesRepository(app);
  app.decorate("notesRepository", repo);
});