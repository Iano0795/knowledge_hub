import { SortOrder } from "../../util/SortOrder";

export type CommentOrderByInput = {
  body?: SortOrder;
  createdAt?: SortOrder;
  id?: SortOrder;
  mediaItemId?: SortOrder;
  parentId?: SortOrder;
  status?: SortOrder;
  updatedAt?: SortOrder;
  userId?: SortOrder;
};
