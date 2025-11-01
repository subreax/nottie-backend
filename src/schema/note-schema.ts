import { Type, type Static } from "typebox"

export const TagSchema = Type.Object({
  id: Type.String(),
  name: Type.String()
});

export const NoteSchema = Type.Object({
  id: Type.String(),
  title: Type.String(),
  content: Type.String(),
  tags: Type.Array({
    items: TagSchema
  }),
  lastEdit: Type.Number()
});

export const UpdateNoteReqDtoSchema = Type.Partial(
  Type.Object({
    title: Type.String(),
    content: Type.String(),
    tags: Type.Array({
      items: TagSchema
    })
  }
))

export type Tag = Static<typeof TagSchema>
export type Note = Static<typeof NoteSchema>
export type UpdateNoteReqDto = Static<typeof UpdateNoteReqDtoSchema>