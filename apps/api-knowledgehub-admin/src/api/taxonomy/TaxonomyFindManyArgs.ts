import { TaxonomyWhereInput } from "./TaxonomyWhereInput";
import { TaxonomyOrderByInput } from "./TaxonomyOrderByInput";

export type TaxonomyFindManyArgs = {
  where?: TaxonomyWhereInput;
  orderBy?: Array<TaxonomyOrderByInput>;
  skip?: number;
  take?: number;
};
