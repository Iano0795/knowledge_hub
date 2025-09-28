import { Taxonomy as TTaxonomy } from "../api/taxonomy/Taxonomy";

export const TAXONOMY_TITLE_FIELD = "key";

export const TaxonomyTitle = (record: TTaxonomy): string => {
  return record.key?.toString() || String(record.id);
};
