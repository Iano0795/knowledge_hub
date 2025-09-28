import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";

export type PodcastMetaUpdateInput = {
  episodeNo?: number | null;
  mediaItem?: MediaItemWhereUniqueInput | null;
  rssGuid?: string | null;
};
