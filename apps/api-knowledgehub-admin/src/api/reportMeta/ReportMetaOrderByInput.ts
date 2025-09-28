import { SortOrder } from "../../util/SortOrder";

export type ReportMetaOrderByInput = {
  createdAt?: SortOrder;
  fileSizeMb?: SortOrder;
  id?: SortOrder;
  mediaItemId?: SortOrder;
  pages?: SortOrder;
  updatedAt?: SortOrder;
};
