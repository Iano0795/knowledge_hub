import { EventMeta as TEventMeta } from "../api/eventMeta/EventMeta";

export const EVENTMETA_TITLE_FIELD = "regUrl";

export const EventMetaTitle = (record: TEventMeta): string => {
  return record.regUrl?.toString() || String(record.id);
};
