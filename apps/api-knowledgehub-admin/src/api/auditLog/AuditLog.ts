import { JsonValue } from "type-fest";

export type AuditLog = {
  action: string | null;
  actorId: string | null;
  at: Date | null;
  createdAt: Date;
  diff: JsonValue;
  entity: string | null;
  entityId: string | null;
  id: string;
  updatedAt: Date;
};
