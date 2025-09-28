import { IntNullableFilter } from "../../util/IntNullableFilter";
import { StringFilter } from "../../util/StringFilter";
import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";
import { StringNullableFilter } from "../../util/StringNullableFilter";

export type PodcastMetaWhereInput = {
  episodeNo?: IntNullableFilter;
  id?: StringFilter;
  mediaItem?: MediaItemWhereUniqueInput;
  rssGuid?: StringNullableFilter;
};
