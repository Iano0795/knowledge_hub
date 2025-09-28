import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";

export type PodcastMetaCreateInput = {
  episodeNo?: number | null;
  mediaItem?: MediaItemWhereUniqueInput | null;
  rssGuid?: string | null;
};
