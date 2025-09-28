import { PodcastMeta as TPodcastMeta } from "../api/podcastMeta/PodcastMeta";

export const PODCASTMETA_TITLE_FIELD = "rssGuid";

export const PodcastMetaTitle = (record: TPodcastMeta): string => {
  return record.rssGuid?.toString() || String(record.id);
};
