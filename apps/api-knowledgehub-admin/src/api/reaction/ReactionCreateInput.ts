import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";

export type ReactionCreateInput = {
  kind?: "Like" | "Save" | "Bookmark" | null;
  mediaItem?: MediaItemWhereUniqueInput | null;
  userId?: string | null;
};
