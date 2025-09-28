import { SortOrder } from "../../util/SortOrder";

export type MediaItemOrderByInput = {
  authorId?: SortOrder;
  body?: SortOrder;
  createdAt?: SortOrder;
  id?: SortOrder;
  language?: SortOrder;
  providerId?: SortOrder;
  publishedAt?: SortOrder;
  slug?: SortOrder;
  status?: SortOrder;
  summary?: SortOrder;
  title?: SortOrder;
  typeField?: SortOrder;
  updatedAt?: SortOrder;
  visibility?: SortOrder;
};
