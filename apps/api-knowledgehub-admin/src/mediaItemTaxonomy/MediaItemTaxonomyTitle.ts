import { MediaItemTaxonomy as TMediaItemTaxonomy } from "../api/mediaItemTaxonomy/MediaItemTaxonomy";

export const MEDIAITEMTAXONOMY_TITLE_FIELD = "id";

export const MediaItemTaxonomyTitle = (record: TMediaItemTaxonomy): string => {
  return record.id?.toString() || String(record.id);
};
