import { SortOrder } from "../../util/SortOrder";

export type PodcastMetaOrderByInput = {
  createdAt?: SortOrder;
  episodeNo?: SortOrder;
  id?: SortOrder;
  mediaItemId?: SortOrder;
  rssGuid?: SortOrder;
  updatedAt?: SortOrder;
};
