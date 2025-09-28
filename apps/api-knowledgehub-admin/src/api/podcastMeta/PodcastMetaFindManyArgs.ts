import { PodcastMetaWhereInput } from "./PodcastMetaWhereInput";
import { PodcastMetaOrderByInput } from "./PodcastMetaOrderByInput";

export type PodcastMetaFindManyArgs = {
  where?: PodcastMetaWhereInput;
  orderBy?: Array<PodcastMetaOrderByInput>;
  skip?: number;
  take?: number;
};
