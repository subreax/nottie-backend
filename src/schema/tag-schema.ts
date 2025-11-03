import Type, { type Static } from "typebox";

export const TagSchema = Type.Object({
  id: Type.String(),
  name: Type.String()
});

export type Tag = Static<typeof TagSchema>;