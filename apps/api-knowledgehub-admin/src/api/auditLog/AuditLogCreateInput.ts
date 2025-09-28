import { InputJsonValue } from "../../types";

export type AuditLogCreateInput = {
  action?: string | null;
  actorId?: string | null;
  at?: Date | null;
  diff?: InputJsonValue;
  entity?: string | null;
  entityId?: string | null;
};
