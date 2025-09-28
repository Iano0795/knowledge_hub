import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";

export type ReactionUpdateInput = {
  kind?: "Like" | "Save" | "Bookmark" | null;
  mediaItem?: MediaItemWhereUniqueInput | null;
  userId?: string | null;
};
