import { StringFilter } from "../../util/StringFilter";
import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";
import { TaxonomyWhereUniqueInput } from "../taxonomy/TaxonomyWhereUniqueInput";

export type MediaItemTaxonomyWhereInput = {
  id?: StringFilter;
  mediaItem?: MediaItemWhereUniqueInput;
  taxonomy?: TaxonomyWhereUniqueInput;
};
