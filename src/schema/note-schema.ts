import { Type, type Static } from "typebox"
import { TagSchema } from "./tag-schema.js";

export const NoteSchema = Type.Object({
  id: Type.String(),
  title: Type.String(),
  content: Type.String(),
  tags: Type.Array(TagSchema),
  lastEdit: Type.Number()
});

export const UpdateNoteReqDtoSchema = Type.Partial(
  Type.Object({
    title: Type.String(),
    content: Type.String(),
    tags: Type.Array(TagSchema)
  }
))

export type Note = Static<typeof NoteSchema>
export type UpdateNoteReqDto = Static<typeof UpdateNoteReqDtoSchema>