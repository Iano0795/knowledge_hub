import { FloatNullableFilter } from "../../util/FloatNullableFilter";
import { StringFilter } from "../../util/StringFilter";
import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";
import { IntNullableFilter } from "../../util/IntNullableFilter";

export type ReportMetaWhereInput = {
  fileSizeMb?: FloatNullableFilter;
  id?: StringFilter;
  mediaItem?: MediaItemWhereUniqueInput;
  pages?: IntNullableFilter;
};
