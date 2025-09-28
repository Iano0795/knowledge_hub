import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";
import { StringFilter } from "../../util/StringFilter";
import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";
import { StringNullableFilter } from "../../util/StringNullableFilter";

export type EventMetaWhereInput = {
  endAt?: DateTimeNullableFilter;
  id?: StringFilter;
  mediaItem?: MediaItemWhereUniqueInput;
  regUrl?: StringNullableFilter;
  startAt?: DateTimeNullableFilter;
  venue?: StringNullableFilter;
};
