import { StringFilter } from "../../util/StringFilter";
import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";
import { StringNullableFilter } from "../../util/StringNullableFilter";

export type ReactionWhereInput = {
  id?: StringFilter;
  kind?: "Like" | "Save" | "Bookmark";
  mediaItem?: MediaItemWhereUniqueInput;
  userId?: StringNullableFilter;
};
