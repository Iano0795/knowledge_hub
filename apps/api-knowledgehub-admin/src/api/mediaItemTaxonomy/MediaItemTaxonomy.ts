import { MediaItem } from "../mediaItem/MediaItem";
import { Taxonomy } from "../taxonomy/Taxonomy";

export type MediaItemTaxonomy = {
  createdAt: Date;
  id: string;
  mediaItem?: MediaItem | null;
  taxonomy?: Taxonomy | null;
  updatedAt: Date;
};
