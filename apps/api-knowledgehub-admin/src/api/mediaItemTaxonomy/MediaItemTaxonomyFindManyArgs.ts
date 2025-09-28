import { MediaItemTaxonomyWhereInput } from "./MediaItemTaxonomyWhereInput";
import { MediaItemTaxonomyOrderByInput } from "./MediaItemTaxonomyOrderByInput";

export type MediaItemTaxonomyFindManyArgs = {
  where?: MediaItemTaxonomyWhereInput;
  orderBy?: Array<MediaItemTaxonomyOrderByInput>;
  skip?: number;
  take?: number;
};
