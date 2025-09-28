import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";
import { MediaItemUpdateManyWithoutAuthorsInput } from "./MediaItemUpdateManyWithoutAuthorsInput";

export type AuthorUpdateInput = {
  avatarUrl?: string | null;
  email?: string | null;
  mediaItem?: MediaItemWhereUniqueInput | null;
  mediaItems?: MediaItemUpdateManyWithoutAuthorsInput;
  name?: string | null;
  org?: string | null;
};
