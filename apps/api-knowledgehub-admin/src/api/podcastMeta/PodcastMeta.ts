import { MediaItem } from "../mediaItem/MediaItem";

export type PodcastMeta = {
  createdAt: Date;
  episodeNo: number | null;
  id: string;
  mediaItem?: MediaItem | null;
  rssGuid: string | null;
  updatedAt: Date;
};
