import { SortOrder } from "../../util/SortOrder";

export type SubmissionOrderByInput = {
  createdAt?: SortOrder;
  id?: SortOrder;
  mediaItemId?: SortOrder;
  notes?: SortOrder;
  reviewerId?: SortOrder;
  state?: SortOrder;
  updatedAt?: SortOrder;
};
