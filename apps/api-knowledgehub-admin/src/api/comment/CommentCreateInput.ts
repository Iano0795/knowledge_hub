import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";

export type CommentCreateInput = {
  body?: string | null;
  mediaItem?: MediaItemWhereUniqueInput | null;
  parentId?: string | null;
  status?: "Visible" | "Hidden" | "Flagged" | null;
  userId?: string | null;
};
