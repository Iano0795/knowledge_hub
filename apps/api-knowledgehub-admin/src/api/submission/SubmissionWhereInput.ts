import { StringFilter } from "../../util/StringFilter";
import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";
import { StringNullableFilter } from "../../util/StringNullableFilter";
import { ProviderListRelationFilter } from "../provider/ProviderListRelationFilter";

export type SubmissionWhereInput = {
  id?: StringFilter;
  mediaItem?: MediaItemWhereUniqueInput;
  notes?: StringNullableFilter;
  providers?: ProviderListRelationFilter;
  reviewerId?: StringNullableFilter;
  state?: "Draft" | "Submitted" | "Approved" | "Rejected";
};
