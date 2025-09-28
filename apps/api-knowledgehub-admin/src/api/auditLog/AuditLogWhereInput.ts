import { StringNullableFilter } from "../../util/StringNullableFilter";
import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";
import { JsonFilter } from "../../util/JsonFilter";
import { StringFilter } from "../../util/StringFilter";

export type AuditLogWhereInput = {
  action?: StringNullableFilter;
  actorId?: StringNullableFilter;
  at?: DateTimeNullableFilter;
  diff?: JsonFilter;
  entity?: StringNullableFilter;
  entityId?: StringNullableFilter;
  id?: StringFilter;
};
