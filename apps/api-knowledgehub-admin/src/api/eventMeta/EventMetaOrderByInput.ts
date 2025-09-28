import { SortOrder } from "../../util/SortOrder";

export type EventMetaOrderByInput = {
  createdAt?: SortOrder;
  endAt?: SortOrder;
  id?: SortOrder;
  mediaItemId?: SortOrder;
  regUrl?: SortOrder;
  startAt?: SortOrder;
  updatedAt?: SortOrder;
  venue?: SortOrder;
};
