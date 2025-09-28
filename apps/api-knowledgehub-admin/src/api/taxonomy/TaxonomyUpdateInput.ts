import { MediaItemTaxonomyUpdateManyWithoutTaxonomiesInput } from "./MediaItemTaxonomyUpdateManyWithoutTaxonomiesInput";

export type TaxonomyUpdateInput = {
  key?: string | null;
  kind?: "Domain" | "BusinessStage" | "Format" | "Popularity" | null;
  label?: string | null;
  mediaItemTaxonomies?: MediaItemTaxonomyUpdateManyWithoutTaxonomiesInput;
};
