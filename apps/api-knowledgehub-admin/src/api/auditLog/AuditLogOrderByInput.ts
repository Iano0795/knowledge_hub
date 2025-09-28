import { SortOrder } from "../../util/SortOrder";

export type AuditLogOrderByInput = {
  action?: SortOrder;
  actorId?: SortOrder;
  at?: SortOrder;
  createdAt?: SortOrder;
  diff?: SortOrder;
  entity?: SortOrder;
  entityId?: SortOrder;
  id?: SortOrder;
  updatedAt?: SortOrder;
};
