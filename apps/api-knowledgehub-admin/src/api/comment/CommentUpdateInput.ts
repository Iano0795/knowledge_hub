import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";

export type CommentUpdateInput = {
  body?: string | null;
  mediaItem?: MediaItemWhereUniqueInput | null;
  parentId?: string | null;
  status?: "Visible" | "Hidden" | "Flagged" | null;
  userId?: string | null;
};
