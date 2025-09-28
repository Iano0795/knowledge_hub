import { StringNullableFilter } from "../../util/StringNullableFilter";
import { StringFilter } from "../../util/StringFilter";
import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";
import { MediaItemListRelationFilter } from "../mediaItem/MediaItemListRelationFilter";

export type AuthorWhereInput = {
  avatarUrl?: StringNullableFilter;
  email?: StringNullableFilter;
  id?: StringFilter;
  mediaItem?: MediaItemWhereUniqueInput;
  mediaItems?: MediaItemListRelationFilter;
  name?: StringNullableFilter;
  org?: StringNullableFilter;
};
