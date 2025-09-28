import { IntNullableFilter } from "../../util/IntNullableFilter";
import { StringNullableFilter } from "../../util/StringNullableFilter";
import { StringFilter } from "../../util/StringFilter";
import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";
import { JsonFilter } from "../../util/JsonFilter";

export type MediaAssetWhereInput = {
  bytes?: IntNullableFilter;
  checksum?: StringNullableFilter;
  durationSec?: IntNullableFilter;
  height?: IntNullableFilter;
  id?: StringFilter;
  kind?: "Image" | "Video" | "Audio" | "Pdf";
  mediaItem?: MediaItemWhereUniqueInput;
  mime?: StringNullableFilter;
  storageKey?: StringNullableFilter;
  url?: StringNullableFilter;
  variants?: JsonFilter;
  width?: IntNullableFilter;
};
