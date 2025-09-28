import { StringNullableFilter } from "../../util/StringNullableFilter";
import { StringFilter } from "../../util/StringFilter";
import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";

export type CommentWhereInput = {
  body?: StringNullableFilter;
  id?: StringFilter;
  mediaItem?: MediaItemWhereUniqueInput;
  parentId?: StringNullableFilter;
  status?: "Visible" | "Hidden" | "Flagged";
  userId?: StringNullableFilter;
};
