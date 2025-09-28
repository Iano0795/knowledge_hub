import { MediaItemTaxonomyCreateNestedManyWithoutTaxonomiesInput } from "./MediaItemTaxonomyCreateNestedManyWithoutTaxonomiesInput";

export type TaxonomyCreateInput = {
  key?: string | null;
  kind?: "Domain" | "BusinessStage" | "Format" | "Popularity" | null;
  label?: string | null;
  mediaItemTaxonomies?: MediaItemTaxonomyCreateNestedManyWithoutTaxonomiesInput;
};
