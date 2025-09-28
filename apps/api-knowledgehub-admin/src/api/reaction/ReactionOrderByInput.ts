import { SortOrder } from "../../util/SortOrder";

export type ReactionOrderByInput = {
  createdAt?: SortOrder;
  id?: SortOrder;
  kind?: SortOrder;
  mediaItemId?: SortOrder;
  updatedAt?: SortOrder;
  userId?: SortOrder;
};
