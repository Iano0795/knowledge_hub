import { SortOrder } from "../../util/SortOrder";

export type ProviderOrderByInput = {
  contactEmail?: SortOrder;
  createdAt?: SortOrder;
  id?: SortOrder;
  mediaItemId?: SortOrder;
  name?: SortOrder;
  submissionId?: SortOrder;
  updatedAt?: SortOrder;
  verified?: SortOrder;
};
