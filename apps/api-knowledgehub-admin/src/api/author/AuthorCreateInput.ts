import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";
import { MediaItemCreateNestedManyWithoutAuthorsInput } from "./MediaItemCreateNestedManyWithoutAuthorsInput";

export type AuthorCreateInput = {
  avatarUrl?: string | null;
  email?: string | null;
  mediaItem?: MediaItemWhereUniqueInput | null;
  mediaItems?: MediaItemCreateNestedManyWithoutAuthorsInput;
  name?: string | null;
  org?: string | null;
};
