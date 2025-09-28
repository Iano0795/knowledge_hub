import { MediaItemTaxonomy } from "../mediaItemTaxonomy/MediaItemTaxonomy";

export type Taxonomy = {
  createdAt: Date;
  id: string;
  key: string | null;
  kind?: "Domain" | "BusinessStage" | "Format" | "Popularity" | null;
  label: string | null;
  mediaItemTaxonomies?: Array<MediaItemTaxonomy>;
  updatedAt: Date;
};
