import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";
import { TaxonomyWhereUniqueInput } from "../taxonomy/TaxonomyWhereUniqueInput";

export type MediaItemTaxonomyCreateInput = {
  mediaItem?: MediaItemWhereUniqueInput | null;
  taxonomy?: TaxonomyWhereUniqueInput | null;
};
