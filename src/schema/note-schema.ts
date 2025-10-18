import { Type, type Static } from "@sinclair/typebox"

export const NoteSchema = Type.Object({
  id: Type.String(),
  title: Type.String(),
  content: Type.String()
})

export type Note = Static<typeof NoteSchema>