import { StringNullableFilter } from "../../util/StringNullableFilter";
import { StringFilter } from "../../util/StringFilter";
import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";
import { MediaItemListRelationFilter } from "../mediaItem/MediaItemListRelationFilter";
import { SubmissionWhereUniqueInput } from "../submission/SubmissionWhereUniqueInput";
import { BooleanNullableFilter } from "../../util/BooleanNullableFilter";

export type ProviderWhereInput = {
  contactEmail?: StringNullableFilter;
  id?: StringFilter;
  mediaItem?: MediaItemWhereUniqueInput;
  mediaItems?: MediaItemListRelationFilter;
  name?: StringNullableFilter;
  submission?: SubmissionWhereUniqueInput;
  verified?: BooleanNullableFilter;
};
