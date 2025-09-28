import { SortOrder } from "../../util/SortOrder";

export type AuthorOrderByInput = {
  avatarUrl?: SortOrder;
  createdAt?: SortOrder;
  email?: SortOrder;
  id?: SortOrder;
  mediaItemId?: SortOrder;
  name?: SortOrder;
  org?: SortOrder;
  updatedAt?: SortOrder;
};
