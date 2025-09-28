import { SortOrder } from "../../util/SortOrder";

export type MediaAssetOrderByInput = {
  bytes?: SortOrder;
  checksum?: SortOrder;
  createdAt?: SortOrder;
  durationSec?: SortOrder;
  height?: SortOrder;
  id?: SortOrder;
  kind?: SortOrder;
  mediaItemId?: SortOrder;
  mime?: SortOrder;
  storageKey?: SortOrder;
  updatedAt?: SortOrder;
  url?: SortOrder;
  variants?: SortOrder;
  width?: SortOrder;
};
