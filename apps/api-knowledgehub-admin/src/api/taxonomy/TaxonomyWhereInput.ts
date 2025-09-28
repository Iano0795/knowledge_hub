import { StringFilter } from "../../util/StringFilter";
import { StringNullableFilter } from "../../util/StringNullableFilter";
import { MediaItemTaxonomyListRelationFilter } from "../mediaItemTaxonomy/MediaItemTaxonomyListRelationFilter";

export type TaxonomyWhereInput = {
  id?: StringFilter;
  key?: StringNullableFilter;
  kind?: "Domain" | "BusinessStage" | "Format" | "Popularity";
  label?: StringNullableFilter;
  mediaItemTaxonomies?: MediaItemTaxonomyListRelationFilter;
};
