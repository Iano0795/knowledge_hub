import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";
import { TaxonomyWhereUniqueInput } from "../taxonomy/TaxonomyWhereUniqueInput";

export type MediaItemTaxonomyUpdateInput = {
  mediaItem?: MediaItemWhereUniqueInput | null;
  taxonomy?: TaxonomyWhereUniqueInput | null;
};
